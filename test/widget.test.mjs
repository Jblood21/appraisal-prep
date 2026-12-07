// Loads the built widget in a simulated Lofty page with the real mailer code behind it. No network: every request is answered here.
import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import worker from "../mailer/worker.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = path.join(root, ".testbuild");
const MAILER = "https://mailer.test/", FILES = "https://files.test";
execFileSync(process.execPath, ["build.mjs"], { cwd: root, env: { ...process.env, APT_MAILER: MAILER, APT_HOST: FILES, APT_OUT: ".testbuild" } });
const info = JSON.parse(fs.readFileSync(path.join(out, "build.json"), "utf8"));
const file = f => fs.readFileSync(path.join(out, f), "utf8");

const roster = {
  "jane-doe": { name: "Jane Testagent", brokerage: "LRG Collective", email: "jane@example.com", phone: "801-555-0111", active: true },
  "john-roe": { name: "John Sampleagent", brokerage: "LRG Collective", email: "john@example.com", phone: "801-555-0222", active: true },
  "old-agent": { name: "Olive Revoked", brokerage: "LRG Collective", email: "olive@example.com", phone: "801-555-0333", active: false }
};
const env = { RESEND_API_KEY: "re_test", ALLOWED_ORIGINS: "https://*.lrgdemo.test", FROM_ADDRESS: "noreply@example.com", FINANCE_TO: "officer@example.com", AGENTS: JSON.stringify(roster), SUMMIT: "{}" };
const sent = [];
globalThis.fetch = async (url, init) => { sent.push(JSON.parse(init.body)); return new Response("{}"); };

let pass = 0, fail = 0;
const t = (name, ok) => { ok ? pass++ : fail++; console.log((ok ? "ok   " : "FAIL ") + name); };

const browser = await chromium.launch({ channel: process.env.APT_BROWSER || "chrome" });

async function open(site, { config = {}, query = "", build = "test", edit = null, locked = true } = {}) {
  const context = await browser.newContext();
  const page = await context.newPage(), requests = [];
  await context.route("**/*", async route => {
    const req = route.request(), url = new URL(req.url());
    requests.push(req.url());
    if (url.origin + "/" === MAILER) {
      const r = await worker.fetch(new Request(MAILER, { method: req.method(), headers: await req.allHeaders(), body: req.method() === "POST" ? req.postData() : undefined }), env);
      return route.fulfill({ status: r.status, headers: Object.fromEntries(r.headers), body: await r.text() });
    }
    if (url.origin === FILES) {
      let body = file((url.pathname.includes("jspdf") ? "host" : build) + url.pathname);
      if (edit && !url.pathname.includes("jspdf")) body = edit(body);
      return route.fulfill({ body, contentType: "text/javascript", headers: { "Access-Control-Allow-Origin": "*" } });
    }
    if (url.origin === site) {
      const integrity = locked && build === "host" ? ` integrity="${info.integrity}" crossorigin="anonymous"` : "";
      return route.fulfill({ contentType: "text/html", body: `<!doctype html><meta charset="utf-8"><title>Lofty page</title><h1>Agent site</h1><div id="apt-root"></div><script>window.APPRAISAL_PREP_CONFIG=${JSON.stringify(config)}</script><script src="${FILES}/${info.file}"${integrity}></script>` });
    }
    return route.abort();
  });
  await page.goto(site + "/appraisal" + query);
  await page.waitForFunction(() => { const r = document.getElementById("apt-root"); return r.textContent && r.textContent !== "Loading"; }, null, { timeout: 8000 }).catch(() => {});
  return { page, requests, text: () => page.locator("#apt-root").innerText(), close: () => context.close() };
}

async function pdfs(page) {
  return page.evaluate(async () => {
    const T = window.__APT_TEST, S = T.S;
    await T.ensurePdf();
    S.seller = T.newSeller();
    Object.assign(S.seller.prop, { addr: "123 Sample Street", city: "Sample City", zip: "84000", type: "sfr", year: "1994", beds: "4", fullBaths: "2" });
    const a = T.newHome("1 First Street"), b = T.newHome("2 Second Street");
    S.buyer.homes = [a, b]; S.ui.bHome = a.id;
    const enc = m => T.pdfFromModel(m).output("datauristring").split(",")[1];
    const r = {};
    r["1-Seller-Packet"] = enc(T.MODELS.packet());
    S.seller.prop.hoaAny = "y"; S.seller.prop.hoaName = "Sample HOA";
    r["1b-Seller-Packet-HOA"] = enc(T.MODELS.packet());
    r["2-Prep-Sheet"] = enc(T.MODELS.review());
    r["3-Walkthrough-Checklist"] = enc(T.MODELS.blank());
    r["4-Walkthrough-Summary"] = enc(T.MODELS.buyer());
    r["5-Home-Comparison"] = enc(T.MODELS.compare());
    r["6-Financing-Request"] = enc(T.finModel({ goal: "", time: "" }, { firstName: "Sam", lastName: "Client", phone: "801-555-0100", email: "sam@example.com" }));
    return r;
  });
}

// Two agents, two ways of being identified. Each must see only their own details.
const financing = {};
for (const [key, site, config] of [["jane-doe", "https://janedoe.lrgdemo.test", {}], ["john-roe", "https://shared.lrgdemo.test", { agentKey: "john-roe" }]]) {
  const me = roster[key], other = roster[key === "jane-doe" ? "john-roe" : "jane-doe"];
  const w = await open(site, { config: { chrome: "full", ...config } });
  const screen = await w.text();
  t(`${key}: site shows own name and email`, screen.includes(me.name) && screen.includes(me.email));
  t(`${key}: site does not show the other agent`, !screen.includes(other.name));
  const dir = path.join(out, "pdf", key);
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, b64] of Object.entries(await pdfs(w.page))) {
    const p = path.join(dir, name + ".pdf");
    fs.writeFileSync(p, Buffer.from(b64, "base64"));
    const text = execFileSync("pdftotext", ["-layout", "-enc", "UTF-8", p, "-"]).toString();
    if (name === "6-Financing-Request") {
      financing[key] = text;
      t(`${key}: ${name} has the Summit block and no other agent`, /1790749/.test(text) && /103895/.test(text) && /1337516/.test(text) && !text.includes(other.name));
    } else t(`${key}: ${name} shows own agent only`, text.includes(me.name) && !text.includes(other.name));
  }
  await w.close();
}
t("financing PDF is identical for both agents", financing["jane-doe"] === financing["john-roe"]);

// Release build in the locked snippet.
let w = await open("https://janedoe.lrgdemo.test", { build: "host" });
t("release build runs with the integrity hash", /selling/i.test(await w.text()));
await w.page.screenshot({ path: path.join(out, "screen.png") });
t("release build exposes no internals", await w.page.evaluate(() => !window.APT && !window.__APT_TEST));
t("PDF engine is not loaded before it is needed", !w.requests.some(u => u.includes("jspdf")));
await w.close();

// The page and the link cannot change who the agent is.
w = await open("https://janedoe.lrgdemo.test", { config: { chrome: "full", agentName: "Mallory", email: "mallory@evil.test", mailEndpoint: "https://evil.test/", agentKey: "john-roe" }, query: "?agent=john-roe&email=mallory@evil.test&an=Mallory&setup=1" });
let s = await w.text();
t("typed details and link details are ignored", s.includes("Jane Testagent") && !/Mallory|mallory|John Sample|For agents/.test(s));
t("nothing is requested from the injected address", !w.requests.some(u => u.startsWith("https://evil.test")));
await w.close();

// Standalone page with ?agent=key
w = await open("https://appraisal.lrgdemo.test", { config: { chrome: "full" }, query: "?agent=john-roe" });
t("standalone ?agent=key shows that agent", (await w.text()).includes("John Sampleagent"));
await w.close();

// Lofty merge field, if it ever works, wins. An unfilled one is ignored.
w = await open("https://janedoe.lrgdemo.test", { config: { chrome: "full", agentEmail: "john@example.com" } });
t("merge field email picks the agent", (await w.text()).includes("John Sampleagent"));
await w.close();
w = await open("https://janedoe.lrgdemo.test", { config: { chrome: "full", agentEmail: "#agent_email#" } });
t("unfilled merge field falls back to the site address", (await w.text()).includes("Jane Testagent"));
await w.close();

// Refusals
for (const [name, site, opts] of [
  ["revoked key", "https://shared.lrgdemo.test", { config: { agentKey: "old-agent" } }],
  ["revoked agent's own site, even with a good key", "https://oldagent.lrgdemo.test", { config: { agentKey: "jane-doe" } }],
  ["unknown key", "https://shared.lrgdemo.test", { config: { agentKey: "nobody" } }],
  ["no key and unlisted site", "https://shared.lrgdemo.test", {}],
  ["wrong origin", "https://janedoe.evil.test", { config: { agentKey: "jane-doe" } }]
]) {
  w = await open(site, { build: "host", ...opts });
  s = await w.text();
  t(`${name}: shows "not available"`, s.trim() === "This tool is not available.");
  await w.close();
}

// A site listed in the roster is approved with no other setting.
roster["jane-doe"].sites = ["www.janes-own-site.test"];
env.AGENTS = JSON.stringify(roster);
w = await open("https://www.janes-own-site.test", { build: "host" });
t("agent's listed site works without editing allowed origins", /selling/i.test(await w.text()));
await w.close();

// Edited copies
w = await open("https://janedoe.lrgdemo.test", { build: "host", edit: b => b + "\n;window.__edited=1" });
t("edited file fails the integrity hash and never runs", await w.page.evaluate(() => !window.__edited && document.getElementById("apt-root").textContent === ""));
await w.close();

const send = (origin, agentKey) => worker.fetch(new Request(MAILER, { method: "POST", headers: { Origin: origin }, body: JSON.stringify({ type: "appraisal", clientName: "Pat", clientEmail: `pat${Math.random().toString(36).slice(2)}@example.com`, agentKey, consent: { contact: true }, pdf: Buffer.from("%PDF-1.3\n").toString("base64"), to: ["evil@evil.test"] }) }), env);
const before = sent.length;
t("edited copy on another site cannot send", (await send("https://evil.test", "jane-doe")).status === 403);
t("edited copy with a revoked key cannot send", (await send("https://shared.lrgdemo.test", "old-agent")).status === 403);
t("edited copy with a made-up key cannot send", (await send("https://shared.lrgdemo.test", "__proto__")).status === 403);
t("nothing was emailed by any refused request", sent.length === before);
await send("https://janedoe.lrgdemo.test", "jane-doe");
const m = sent.at(-1);
t("email carries the agent's name and copies the agent", m.from.startsWith("Jane Testagent") && m.cc.join() === "jane@example.com" && !JSON.stringify(m).includes("evil@evil.test"));

await browser.close();
console.log(pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
