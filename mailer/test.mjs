// Run: node test.mjs   Checks the Worker with a stubbed Resend. No network.
import worker from "./worker.js";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const toml = fs.readFileSync(new URL("./wrangler.toml", import.meta.url), "utf8");
const v = k => { const m = toml.match(new RegExp("^" + k + " = (?:'''([\\s\\S]*?)'''|\"(.*?)\")", "m")); return m[1] ?? m[2]; };
const env = { RESEND_API_KEY: "re_test", ALLOWED_ORIGINS: "https://lrgcollective.com", FROM_ADDRESS: v("FROM_ADDRESS"), FINANCE_TO: v("FINANCE_TO"), FINANCE_REPLY_TO: v("FINANCE_REPLY_TO"), PACKET_BCC: v("PACKET_BCC"), PRIVACY_URL: "https://lrgcollective.com/privacy", SUMMIT: v("SUMMIT"), AGENTS: v("AGENTS") };
const pdf = Buffer.from("%PDF-1.3\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF").toString("base64");
let sent = [];
globalThis.fetch = async (url, init) => { sent.push({ url, init, body: JSON.parse(init.body) }); return new Response("{}", { status: 200 }); };
let ipn = 0;
const call = (body, origin = "https://lrgcollective.com") => worker.fetch(new Request("https://m.example/", { method: "POST", headers: { Origin: origin, "CF-Connecting-IP": "10.0.0." + (++ipn % 250) }, body: JSON.stringify(body) }), env);
let pass = 0, fail = 0; const t = (name, ok) => { ok ? pass++ : (fail++, console.log("FAIL", name)); };
const base = { consent: { contact: true }, pdf, filename: "x.pdf" };

let r = await call({ ...base, type: "financing", firstName: "Sam", lastName: "Lee", email: "sam@example.com", phone: "801-555-0100", goalLabel: "Buy my next home", timeLabel: "1 to 3 months", agentKey: "dao-ly", requestId: "abc" });
let m = sent.at(-1).body;
t("finance ok", r.status === 200);
t("finance to client", m.to.join() === "sam@example.com");
t("finance cc both officers", m.cc.join() === "alanblood@summithomeloans.com,dillan@summithomeloans.com");
t("finance reply-to officers", m.reply_to.length === 2);
t("finance from Summit", m.from === "Summit Home Loans <noreply@mail.touradoor.com>");
t("finance no agent branding", !/Dao Ly|LRG/.test(m.html));
t("finance has both NMLS", /1337516/.test(m.html) && /103895/.test(m.html) && /1790749/.test(m.html));
t("finance attachment", m.attachments[0].filename === "x.pdf");
t("idempotency", sent.at(-1).init.headers["Idempotency-Key"] === "abc");
t("auth header", sent.at(-1).init.headers.Authorization === "Bearer re_test");

r = await call({ ...base, type: "financing", firstName: "Sam", phone: "801-555-0100", agentKey: "dao-ly" });
m = sent.at(-1).body;
t("finance phone only goes to officers", m.to.length === 2 && !m.cc);

r = await call({ ...base, type: "appraisal", clientName: "Pat", clientEmail: "pat@example.com", agentKey: "dao-ly", to: ["evil@x.com"], cc: ["evil@x.com"], bcc: ["evil@x.com"] });
m = sent.at(-1).body;
t("appraisal ok", r.status === 200);
t("appraisal from Dao", m.from === "Dao Ly | LRG Collective <noreply@mail.touradoor.com>");
t("appraisal to client", m.to.join() === "pat@example.com");
t("appraisal cc agent", m.cc.join() === "dao@lrgcollective.com");
t("appraisal bcc Alan", m.bcc.join() === "alanblood@summithomeloans.com");
t("appraisal reply-to Dao", m.reply_to.join() === "dao@lrgcollective.com");
t("request cannot add recipients", !JSON.stringify(m).includes("evil@x.com"));
t("appraisal no Summit branding in body", !/NMLS|Equal Housing/.test(m.html));
t("appraisal footer wording", /The attached PDF reports information you entered/.test(m.html) && /should be independently verified/.test(m.html));

const n = sent.length;
t("bad origin", (await call({ ...base, type: "appraisal", clientName: "P", clientEmail: "p@e.com" }, "https://evil.com")).status === 403);
t("no consent", (await call({ ...base, consent: {}, type: "appraisal", clientName: "P", clientEmail: "p@e.com" })).status === 400);
t("not a pdf", (await call({ ...base, pdf: Buffer.from("hello world, not a pdf").toString("base64"), type: "appraisal", clientName: "P", clientEmail: "p@e.com" })).status === 400);
t("bad email", (await call({ ...base, type: "appraisal", clientName: "P", clientEmail: "a@b.com,c@d.com" })).status === 400);
t("header injection email", (await call({ ...base, type: "appraisal", clientName: "P", clientEmail: "a@b.com\nbcc:x@y.com" })).status === 400);
t("html escaped", (await call({ ...base, type: "appraisal", clientName: "<img src=x onerror=1>", clientEmail: "esc@e.com", agentKey: "dao-ly" }), !sent.at(-1).body.html.includes("<img src=x")));
t("oversize pdf", (await call({ ...base, pdf: "A".repeat(4_200_000), type: "appraisal", clientName: "P", clientEmail: "p@e.com" })).status === 400);
t("nothing sent on rejects", sent.length === n + 1);

// Bot checks and send limits
const k0 = sent.length;
t("hidden field is dropped quietly", (await call({ ...base, type: "appraisal", clientName: "Bot", clientEmail: "bot1@e.com", agentKey: "dao-ly", hp: "http://spam" })).status === 200 && sent.length === k0);
t("form sent too fast is dropped", (await call({ ...base, type: "appraisal", clientName: "Bot", clientEmail: "bot2@e.com", agentKey: "dao-ly", elapsed: 800 })).status === 200 && sent.length === k0);
const one = e => call({ ...base, type: "appraisal", clientName: "Lim", clientEmail: e, agentKey: "dao-ly", elapsed: 9000 });
const codes = []; for (let i = 0; i < 4; i++) codes.push((await one("same@e.com")).status);
t("4th send to one recipient is stopped", codes.join() === "200,200,200,429");

console.log(pass + " passed, " + fail + " failed");
fs.writeFileSync(path.join(os.tmpdir(), "sample_appraisal.html"), sent.find(s => s.body.tags?.[0].value === "appraisal").body.html);
fs.writeFileSync(path.join(os.tmpdir(), "sample_financing.html"), sent[0].body.html);
process.exit(fail ? 1 : 0);
