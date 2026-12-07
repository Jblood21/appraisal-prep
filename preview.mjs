// npm run preview  ->  the real widget on this computer, with the real mailer code. No email leaves the machine.
import http from "node:http";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import worker from "./mailer/worker.js";

const PORT = 8787, HOME = `http://localhost:${PORT}`;
const root = fileURLToPath(new URL("./", import.meta.url));
execFileSync(process.execPath, ["build.mjs"], { cwd: root, env: { ...process.env, APT_MAILER: HOME + "/mailer", APT_HOST: HOME, APT_OUT: ".preview" } });
const info = JSON.parse(fs.readFileSync(root + ".preview/build.json", "utf8"));
const env = { ALLOWED_ORIGINS: HOME, AGENTS: fs.readFileSync(root + "roster/agents.json", "utf8"), FINANCE_TO: "preview@example.com", FROM_ADDRESS: "preview@example.com", SUMMIT: "{}" };
globalThis.fetch = async () => new Response("{}"); // stands in for the email service

const types = { js: "text/javascript", html: "text/html; charset=utf-8" };
http.createServer(async (req, res) => {
  const url = new URL(req.url, HOME);
  if (url.pathname === "/mailer" && req.method === "POST") {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const r = await worker.fetch(new Request(HOME + "/mailer", { method: "POST", headers: { Origin: req.headers.origin || "" }, body: Buffer.concat(chunks) }), env);
    res.writeHead(r.status, Object.fromEntries(r.headers));
    return res.end(await r.text());
  }
  const name = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
  if (![info.file, "jspdf.min.js", "index.html"].includes(name)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[name.split(".").pop()] });
  res.end(fs.readFileSync(root + ".preview/host/" + name));
}).listen(PORT, "127.0.0.1", () => console.log(`Open ${HOME}/?agent=dao-ly&demo=1`));
