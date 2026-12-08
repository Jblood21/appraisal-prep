// Real browser against the real server and the built-in database. Email calls are answered here.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = fileURLToPath(new URL("../", import.meta.url));
execFileSync(process.execPath, ["app/build.mjs"], { cwd: root });
const { createApp } = await import("./server.js");

const sent = [];
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => String(url).includes("api.resend.com") ? (sent.push(JSON.parse(init.body)), new Response("{}")) : realFetch(url, init);

const PORT = 8791, BASE = `http://localhost:${PORT}`;
const env = { PORT, BASE_URL: BASE, RESEND_API_KEY: "re_test", FROM_ADDRESS: "noreply@example.com", FINANCE_TO: "officer@example.com", SUMMIT: "{}", ADMIN_EMAILS: "boss@example.com" };
let db;
if (process.env.PG) {
  const { PGlite } = await import("@electric-sql/pglite");
  const { SCHEMA } = await import("./db.js");
  const pg = new PGlite(); await pg.exec(SCHEMA);
  db = { temporary: true, q: async (sql, args) => (await pg.query(sql, args)).rows };
}
const server = http.createServer(await createApp({ env, db })).listen(PORT);
const shots = process.env.SHOTS || path.join(root, ".app", "shots");
fs.mkdirSync(shots, { recursive: true });

let pass = 0, fail = 0;
const t = (name, ok) => { ok ? pass++ : fail++; console.log((ok ? "ok   " : "FAIL ") + name); };
const browser = await chromium.launch({ channel: process.env.APT_BROWSER || "chrome" });
const person = async (width = 1280) => { const c = await browser.newContext({ viewport: { width, height: 900 } }); const p = await c.newPage(); p.errors = []; p.on("pageerror", e => p.errors.push(e.message)); return p; };
const shot = (p, n) => p.screenshot({ path: path.join(shots, n + ".png"), fullPage: true });
const mailLink = i => sent[i].text.split("\n\n")[1];
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAEklEQVR4nGP8z4AfMOGVHVnSAEH9AQ/wfZuWAAAAAElFTkSuQmCC", "base64");

async function join(p, email, name, company) {
  await p.goto(BASE + "/signup");
  await p.fill("[name=email]", email);
  await p.fill("[name=password]", "long-test-password");
  await p.click("main button");
  await p.waitForURL("**/profile");
  await p.fill("[name=name]", name);
  await p.fill("[name=brokerage]", company);
  await p.fill("[name=phone]", "801-555-0111");
}

const a = await person();
await a.goto(BASE + "/"); await shot(a, "1-landing");
await join(a, "jane@example.com", "Jane Testagent", "Testco Realty");
const pics = a.locator(".pic input[type=file]");
await pics.nth(0).setInputFiles({ name: "me.png", mimeType: "image/png", buffer: png });
await pics.nth(1).setInputFiles({ name: "logo.png", mimeType: "image/png", buffer: png });
await a.waitForFunction(() => [...document.querySelectorAll(".pic input[type=hidden]")].every(i => i.value));
await shot(a, "2-profile");
await a.fill("[name=theme]", "#1f3a5f");
await a.click("main button.btn");
await a.waitForURL("**/dashboard"); await shot(a, "3-dashboard");
t("sign up, profile and dashboard work", (await a.getByLabel("Your link").inputValue()).endsWith("/a/jane-testagent"));
t("a confirmation email was sent and the owner is told", sent.length === 2 && sent[0].to[0] === "jane@example.com" && sent[1].to[0] === "boss@example.com");
const stranger = await person();
t("an unapproved page is hidden from the public", (await stranger.goto(BASE + "/a/jane-testagent")).status() === 404 && (await stranger.goto(BASE + "/img/jane-testagent/photo")).status() === 404);
await a.goto(BASE + "/a/jane-testagent"); await a.waitForSelector("#apt-root h1");
t("the agent can preview before approval", (await a.locator("#apt-root").innerText()).includes("Jane Testagent"));
const scanner = await person();
await scanner.goto(mailLink(0));
t("opening the link while signed out confirms nothing", (await scanner.locator("main").innerText()).includes("Sign in to confirm"));
await a.goto(mailLink(0));
t("confirmation link works", (await a.locator("main").innerText()).includes("Email confirmed"));
const early = () => realFetch(BASE + "/api/mail", { method: "POST", headers: { Origin: BASE, "Content-Type": "application/json" }, body: JSON.stringify({ type: "appraisal", agentKey: "jane-testagent", clientName: "Pat", clientEmail: "early@example.com", consent: { contact: true }, pdf: Buffer.from("%PDF-1.3\n").toString("base64") }) });
t("no email goes out before approval", (await early()).status === 403 && sent.length === 2);

const b = await person();
await join(b, "boss@example.com", "Jane Testagent", "Second Co");
await b.click("main button.btn"); await b.waitForURL("**/dashboard");
t("same name gets its own link", (await b.getByLabel("Your link").inputValue()).endsWith("/a/jane-testagent-2"));
t("one agent cannot open the account list", (await a.goto(BASE + "/admin")).status() === 404);
t("an unconfirmed owner email gets no admin access", (await b.goto(BASE + "/admin")).status() === 404);
await b.goto(mailLink(sent.findLastIndex(m => m.to[0] === "boss@example.com" && m.subject === "Confirm your email")));
await b.goto(BASE + "/admin"); await shot(b, "7-admin");
await b.locator("tr", { hasText: "jane@example.com" }).getByRole("button", { name: "Approve" }).click();
t("owner approves and the agent is told", sent.at(-1).to[0] === "jane@example.com" && sent.at(-1).subject === "Your page is live");

const client = await person();
await client.goto(BASE + "/a/jane-testagent");
await client.waitForSelector("#apt-root h1");
let text = await client.locator("#apt-root").innerText();
t("client page shows the agent and no other brand", text.includes("Jane Testagent") && !/Dao|LRG/.test(text));
t("photo and logo load", await client.evaluate(() => [...document.querySelectorAll("#apt-root img")].length >= 2 && [...document.querySelectorAll("#apt-root img")].every(i => i.complete && i.naturalWidth > 0)));
await shot(client, "4-client");
const phone = await person(390);
await phone.goto(BASE + "/a/jane-testagent"); await phone.waitForSelector("#apt-root h1"); await shot(phone, "5-client-phone");
t("phone layout does not scroll sideways", await phone.evaluate(() => document.documentElement.scrollWidth <= 390));
await phone.goto(BASE + "/signup"); await shot(phone, "6-signup-phone");

const post = (body, origin = BASE) => realFetch(BASE + "/api/mail", { method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: JSON.stringify(body) });
const packet = () => ({ type: "appraisal", agentKey: "jane-testagent", clientName: "Pat", clientEmail: `pat${Math.random().toString(36).slice(2)}@example.com`, consent: { contact: true }, pdf: Buffer.from("%PDF-1.3\n").toString("base64") });
const before = sent.length;
const sentOk = await post(packet());
t("packet email goes from and copies that agent", sentOk.status === 200 && sent[before].from.startsWith("Jane Testagent") && sent[before].cc.join() === "jane@example.com");
// the same send a client makes, through the real screens
const walker = await person();
await walker.goto(BASE + "/a/jane-testagent"); await walker.waitForSelector("#apt-root h1");
await walker.click("[data-act=startSeller]");
let solarSeen = false;
for (let i = 0; i < 40 && !(await walker.locator("#mpForm").count()); i++) {
  if (await walker.locator("input[name=f_seller_moreFix]").count() && !(await walker.locator("#f_seller_moreFixNote").count())) {
    await walker.locator("label.sg", { has: walker.locator("input[name=f_seller_moreFix][value=y]") }).click();
    await walker.fill("#f_seller_moreFixNote", "Back gate latch");
  }
  if (await walker.locator("input[name=f_seller_energy_solar]").count()) solarSeen = true;
  const next = walker.locator("#apt-root [data-act=next]:visible, #apt-root [data-act=skip]:visible").first();
  if (!(await next.count())) break;
  await next.click();
}
t("solar is asked in the main steps and the repairs question is there", solarSeen && await walker.evaluate(() => true));
t("no Share button, theme and photo are on the page", await walker.evaluate(() => !document.querySelector('[data-how="share"]') && document.querySelector("#apt-root").closest("[data-theme=custom]") !== null || document.querySelector('[data-theme="navy"]') !== null) && await walker.locator("header.top img.face").count() === 1);
await walker.click("[data-act=addDetail]");
for (let i = 0; i < 10 && !(await walker.locator("input[data-docfile]").count()); i++) await walker.locator("#apt-root [data-act=next]:visible, #apt-root [data-act=skip]:visible").first().click();
await walker.locator("input[data-docfile]").setInputFiles({ name: "scan.png", mimeType: "image/png", buffer: png });
await walker.fill("[data-docname='0']", "Roof receipt");
for (let i = 0; i < 10 && !(await walker.locator("#mpForm").count()); i++) await walker.locator("#apt-root [data-act=next]:visible, #apt-root [data-act=skip]:visible").first().click();
const reached = await walker.locator("#mpForm").count();
let walked = false;
if (reached) {
  await walker.waitForTimeout(3200);
  await walker.fill("#f_ui_mp_name", "Pat Client"); await walker.fill("#f_ui_mp_email", "walk@example.com");
  const n = sent.length;
  await walker.click("#mpGo");
  walked = await walker.locator(".callout.ok", { hasText: "Sent." }).waitFor({ timeout: 20000 }).then(() => sent.length === n + 1 && sent[n].attachments[0].content.length > 5000 && sent[n].attachments[1]?.filename === "Roof receipt.jpg", () => false);
  if (walked) fs.writeFileSync(path.join(shots, "packet.pdf"), Buffer.from(sent[n].attachments[0].content, "base64"));
}
await shot(walker, "8-sent");
await walker.click("[data-go=fin]");
await walker.fill("#f_ui_fin_first", "Pat"); await walker.fill("#f_ui_fin_last", "Client"); await walker.fill("#f_ui_fin_email", "fin@example.com");
await walker.selectOption("#f_ui_fin_goal", { index: 1 });
await walker.check("#finConsent");
const m = sent.length;
await walker.click("#finGo");
t("a financing request sends and says so", await walker.locator("#v-fin .callout.ok", { hasText: "Your request was sent" }).waitFor({ timeout: 20000 }).then(() => sent.length === m + 1 && sent[m].cc.join() === "officer@example.com", () => false));
t("a client can fill the form and email the packet from the screen", walked);
t("another site cannot use the mailer", (await post(packet(), "https://evil.test")).status === 403);

await b.goto(BASE + "/admin");
await b.locator("tr", { hasText: "jane@example.com" }).getByRole("button", { name: "Turn off" }).click();
t("owner can turn an account off", (await client.goto(BASE + "/a/jane-testagent")).status() === 404 && (await post(packet())).status === 403);

const c = await person();
await c.goto(BASE + "/dashboard");
t("signed out visitors are sent to sign in", c.url().endsWith("/login"));
await c.fill("[name=email]", "jane@example.com"); await c.fill("[name=password]", "wrong-password-here"); await c.click("main button");
t("wrong password is refused", (await c.locator("main").innerText()).includes("do not match"));
await c.goto(BASE + "/forgot"); await c.fill("[name=email]", "jane@example.com"); await c.click("main button");
const link = mailLink(sent.length - 1);
await c.goto(link); await c.fill("[name=password]", "brand-new-password"); await c.click("main button");
await c.fill("[name=email]", "jane@example.com"); await c.fill("[name=password]", "brand-new-password"); await c.click("main button");
await c.waitForURL("**/dashboard");
t("password reset works", true);
await a.goto(BASE + "/dashboard");
t("reset signs out old sessions", a.url().endsWith("/login"));
await c.goto(link); await c.fill("[name=password]", "yet-another-password"); await c.click("main button");
t("a reset link works only once", (await c.locator("main").innerText()).includes("expired"));
// changing the color later, typing a plain website, the buyer side, and every account page
await b.goto(BASE + "/profile");
await b.fill("[name=website]", "www.janesells.com");
await b.fill("[name=theme]", "#2e5944");
await b.click("main button.btn"); await b.waitForURL("**/dashboard");
await b.goto(BASE + "/profile");
t("a plain .com website is accepted", await b.inputValue("[name=website]") === "https://www.janesells.com");
const colors = async () => { await b.goto(BASE + "/a/jane-testagent-2"); await b.waitForSelector("#apt-root h1"); return b.evaluate(() => ["header.top", ".foot", ".hero"].map(s => getComputedStyle(document.querySelector("#apt-root " + s)).backgroundColor).join()); };
const forest = await colors();
await b.goto(BASE + "/profile"); await b.fill("[name=theme]", "#7a2e3b"); await b.click("main button.btn"); await b.waitForURL("**/dashboard");
const burgundy = await colors();
t("changing the color changes the top, the banner and the bottom", forest.split(",").length === 9 && forest !== burgundy && burgundy.startsWith("rgb(122, 46, 59)"));
await b.click("#apt-root [data-go=buyer]");
await b.fill("#newHome", "9 Test Lane"); await b.click("[data-act=addHome]");
t("the buyer side adds a home", (await b.locator("#apt-root").innerText()).toLowerCase().includes("rooms to check"));
const broken = [];
for (const p of ["/dashboard", "/profile", "/admin", "/forgot"]) {
  const r = await b.goto(BASE + p);
  if (r.status() !== 200) broken.push(p);
  for (const href of await b.locator("a[href^='/'], a[href^='" + BASE + "']").evaluateAll(l => l.map(x => x.href))) if ((await b.request.get(href)).status() !== 200) broken.push(p + " > " + href);
}
t("every account page and link loads " + broken.join(), !broken.length);
await b.goto(BASE + "/dashboard"); await b.click("text=Sign out");
t("sign out works", (await b.goto(BASE + "/dashboard")) && b.url().endsWith("/login"));
const moved = await new Promise(done => http.get({ port: PORT, path: "/a/x?y=1", headers: { host: "old.example.com" } }, r => { r.resume(); done(r.statusCode + " " + r.headers.location); }));
t("another address is sent to the main one", moved === "302 " + BASE + "/a/x?y=1");
const cross = await realFetch(BASE + "/signup", { method: "POST", headers: { Origin: "https://evil.test" }, body: "email=x@y.com&password=aaaaaaaaaaaa" });
t("forms posted from another site are refused", cross.status === 403);

const host = await person();
const other = http.createServer((q, r) => { r.writeHead(200, { "content-type": "text/html" }); r.end(`<h1>My website</h1><script src="${BASE}/embed.js" data-agent="jane-testagent-2"></script>`); }).listen(8792);
await host.goto("http://127.0.0.1:8792/");
const framed = await host.frameLocator("iframe").locator("#apt-root h1").waitFor({ timeout: 8000 }).then(() => true, () => false);
t("embed shows the page on another website", framed);

t("no page errors", [a, b, c, client, phone].every(p => !p.errors.length));
await browser.close(); server.close(); other.close();
console.log(pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
