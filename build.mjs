// npm run build  ->  dist/host (files to upload), dist/snippets (what goes in Lofty), (npm test builds separately)
import fs from "node:fs";
import crypto from "node:crypto";
import * as esbuild from "esbuild";

const root = new URL("./", import.meta.url);
const read = f => fs.readFileSync(new URL(f, root), "utf8");
const put = (f, s) => { const u = new URL(f, root); fs.mkdirSync(new URL("./", u), { recursive: true }); fs.writeFileSync(u, s); };
const sri = s => "sha384-" + crypto.createHash("sha384").update(s).digest("base64");
const cfg = JSON.parse(read("build.config.json"));
const mailer = process.env.APT_MAILER || cfg.mailerUrl;
const hostUrl = (process.env.APT_HOST || cfg.hostUrl).replace(/\/+$/, "");
const version = JSON.parse(read("package.json")).version;
const jspdf = read("vendor/jspdf.min.js");

// Adds the stylesheet and loads the PDF engine from the same folder as this script, hash checked.
const prelude = `(function(){var s=document.createElement("style");s.textContent=${JSON.stringify(read("src/app.css"))};document.head.appendChild(s);
var me=document.currentScript,base=me&&me.src?me.src.replace(/[^\\/]*$/,""):"",p=null;
window.__aptLoadPdf=function(){if(window.jspdf)return Promise.resolve();return p||(p=new Promise(function(res,rej){var j=document.createElement("script");j.src=base+"jspdf.min.js";j.integrity=${JSON.stringify(sri(jspdf))};j.crossOrigin="anonymous";j.onload=res;j.onerror=function(){p=null;rej(new Error("nopdf"))};document.head.appendChild(j)}))}})();
`;

async function bundle(test) {
  const out = await esbuild.transform(prelude + read("src/app.js"), {
    minify: true, charset: "utf8", target: "es2019",
    define: { __APT_MAILER__: JSON.stringify(mailer), __APT_TEST__: String(test) }
  });
  return `/* Appraisal Prep ${version}. Property of Summit Home Loans. Use only with permission. */\n` + out.code;
}

const dist = process.env.APT_OUT || "dist"; // the widget test builds into its own folder
fs.rmSync(new URL(dist, root), { recursive: true, force: true });
const code = await bundle(false), name = `appraisal-prep.${version}.min.js`, hash = sri(code);
put(dist + "/host/" + name, code);
put(dist + "/host/jspdf.min.js", jspdf);
put(dist + "/host/agents.json", read("roster/agents.json"));
put(dist + "/host/probe.js", read("src/probe.js"));
put(dist + "/host/_headers", "/*\n  Access-Control-Allow-Origin: *\n  X-Content-Type-Options: nosniff\n");
put(dist + "/host/index.html", `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Appraisal Prep: get your home's facts ready</title><meta name="referrer" content="no-referrer">
<style>html{-webkit-text-size-adjust:100%}body{margin:0;background:#fff}</style></head>
<body><div id="apt-root"></div><script src="${name}" integrity="${hash}"></script></body></html>
`);

const tag = locked => `<div id="apt-root"></div>
<script>window.APPRAISAL_PREP_CONFIG={chrome:"compact"};</script>
<script src="${hostUrl}/${name}"${locked ? ` integrity="${hash}" crossorigin="anonymous"` : ""}></script>
`;
put(dist + "/snippets/lofty-snippet-locked.html", tag(true));
put(dist + "/snippets/lofty-snippet-no-hash.html", tag(false));
put(dist + "/snippets/website-snippet.html", tag(true).replace('chrome:"compact"', 'chrome:"full"'));
put(dist + "/snippets/lofty-probe.html", `<script src="${hostUrl}/probe.js"></script>\n`);
if (process.env.APT_OUT) put(dist + "/test/" + name, await bundle(true));
if (process.env.APT_OUT) put(dist + "/test/jspdf.min.js", jspdf);
for (const f of ["SETUP.md", "roster-editor.html"]) put(dist + "/for-dao/" + f, read("dao/" + f));
put(dist + "/build.json", JSON.stringify({ version, file: name, integrity: hash, mailer, hostUrl }, null, 2) + "\n");
if (!process.env.APT_OUT) for (const f of [name, "jspdf.min.js", "agents.json", "probe.js", "index.html"]) put("public/" + f, read("dist/host/" + f));
console.log(name, Math.round(code.length / 1024) + " KB", hash);
