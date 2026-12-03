// Logging rule: this file never logs request bodies, names, emails or PDFs. Keep it that way.
// Runs mailer/worker.js on Render (or any Node 18+ host). Same code as the Cloudflare Worker.
import http from "node:http";
import worker from "./worker.js";

const MAX = 6 * 1024 * 1024;
const env = { ...process.env };

http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && (req.url === "/health" || req.url === "/")) {
      res.writeHead(200, { "content-type": "text/plain", "x-content-type-options": "nosniff" });
      return res.end("ok");
    }
    const chunks = [];
    let size = 0;
    for await (const c of req) {
      size += c.length;
      if (size > MAX) { res.writeHead(413); return res.end(); }
      chunks.push(c);
    }
    const body = ["GET", "HEAD"].includes(req.method) ? undefined : Buffer.concat(chunks);
    const headers = {};
    for (const [k, v] of Object.entries(req.headers)) if (typeof v === "string") headers[k] = v;
    const r = await worker.fetch(new Request("https://" + (req.headers.host || "localhost") + req.url, { method: req.method, headers, body }), env);
    const out = {};
    r.headers.forEach((v, k) => { out[k] = v; });
    out["x-content-type-options"] = "nosniff";
    res.writeHead(r.status, out);
    res.end(Buffer.from(await r.arrayBuffer()));
  } catch (e) {
    res.writeHead(500, { "content-type": "application/json" });
    res.end('{"ok":false}');
  }
}).listen(process.env.PORT || 3000);
