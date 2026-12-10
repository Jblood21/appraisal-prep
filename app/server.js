// Appraisal Prep with agent accounts. One service: sign up, profile, each agent's client page, and the mailer.
// Logging rule: never log request bodies, names, emails, passwords or PDFs.
import http from "node:http";
import crypto from "node:crypto";
import fs from "node:fs";
import { promisify } from "node:util";
import { fileURLToPath, pathToFileURL } from "node:url";
import worker from "../mailer/worker.js";
import { openDb } from "./db.js";
import * as P from "./pages.js";

const scrypt = promisify(crypto.scrypt);
const here = f => fileURLToPath(new URL(f, import.meta.url));
const sha = s => crypto.createHash("sha256").update(s).digest("hex");
const token = () => crypto.randomBytes(32).toString("base64url");
const okEmail = s => /^[^@\s,;<>"]+@[^@\s,;<>"]+\.[^@\s,;<>"]+$/.test(s) && s.length <= 120;
const SESSION_DAYS = 30;

export async function hashPass(pass, salt = crypto.randomBytes(16).toString("hex")) {
  return salt + ":" + (await scrypt(pass, salt, 64)).toString("hex");
}
async function checkPass(pass, stored) {
  const a = Buffer.from(await hashPass(pass, stored.split(":")[0])), b = Buffer.from(stored);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const DUMMY = await hashPass("no-such-account"); // keeps a missing account as slow as a wrong password

const hits = new Map();
function tooMany(key, max, span = 3_600_000) {
  const now = Date.now(), arr = (hits.get(key) || []).filter(t => now - t < span);
  if (arr.length >= max) return true;
  arr.push(now); hits.set(key, arr);
  if (hits.size > 10000) for (const [k, v] of hits) if (now - v[v.length - 1] > 3_600_000 && !k.startsWith("sends:")) hits.delete(k);
  return false;
}

// A picture arrives as a data URL made by form.js. Only real PNG or JPEG of a sensible size is kept.
function picture(v, types) {
  const m = /^data:image\/(png|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(v || "");
  if (!m || !types.includes(m[1]) || m[2].length > 800_000) return null;
  const head = Buffer.from(m[2].slice(0, 16), "base64").toString("hex");
  return head.startsWith(m[1] === "png" ? "89504e470d0a1a0a" : "ffd8ff") ? v : null;
}

// "yourname.com", "www.yourname.com" or "http://..." all become a secure address.
const webAddress = v => v ? "https://" + v.replace(/^\s*(https?:)?\/*/i, "") : "";

export async function createApp({ env = process.env, db, assets = here("../.app/host/") } = {}) {
  db = db || await openDb(env.DATABASE_URL);
  console.log(db.temporary ? "accounts: memory only, erased on restart" : "accounts: saved in Postgres");
  const q = db.q;
  const base = (env.BASE_URL || env.RENDER_EXTERNAL_URL || "http://localhost:" + (env.PORT || 3000)).replace(/\/+$/, "");
  const admins = String(env.ADMIN_EMAILS || "").toLowerCase().split(",").map(x => x.trim()).filter(Boolean);
  // Hidden admin site: only exists when ADMIN_PATH and ADMIN_PASSWORD_HASH are set. One shared password, two allowed emails.
  const hqPath = /^\/[\w-]{16,}$/.test(env.ADMIN_PATH || "") && env.ADMIN_PASSWORD_HASH ? env.ADMIN_PATH : "";
  const hqEmails = String(env.ADMIN_LOGIN_EMAILS || "").toLowerCase().split(",").map(x => x.trim()).filter(Boolean);
  const hqSign = exp => exp + "." + crypto.createHmac("sha256", env.ADMIN_PASSWORD_HASH).update("hq" + exp).digest("hex");
  const hqWho = req => {
    const m = /(?:^|;\s*)hq=(\d+)\.([0-9a-f]{64})\.([\w.@-]+)/.exec(req.headers.cookie || "");
    if (!m || +m[1] < Date.now()) return "";
    const good = hqSign(m[1]).split(".")[1];
    return crypto.timingSafeEqual(Buffer.from(good), Buffer.from(m[2])) && hqEmails.includes(m[3]) ? m[3] : "";
  };
  const files = fs.readdirSync(assets);
  const script = files.find(f => /^appraisal-prep\..*\.min\.js$/.test(f));
  const canEmail = !!(env.RESEND_API_KEY && env.FROM_ADDRESS);
  const scriptVer = sha(fs.readFileSync(assets + script, "utf8")).slice(0, 8); // a new build is never served from an old browser copy

  async function sendMail(to, subject, line, url) {
    if (!canEmail) return false;
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ from: `Appraisal Prep <${env.FROM_ADDRESS}>`, to: [to], subject, text: line + "\n\n" + url, html: `<p>${P.esc(line)}</p><p><a href="${P.esc(url)}">${P.esc(url)}</a></p>` })
      , signal: AbortSignal.timeout(10_000)
    }).catch(() => null);
    if (!r || !r.ok) console.error("email failed:", r ? r.status : "no reply");
    return !!r && r.ok;
  }
  async function linkToken(userId, kind, hours) {
    const t = token();
    await q("delete from tokens where user_id=$1 and kind=$2", [userId, kind]);
    await q("insert into tokens(hash,user_id,kind,expires) values($1,$2,$3,$4)", [sha(t), userId, kind, new Date(Date.now() + hours * 3_600_000)]);
    return t;
  }
  const useToken = async (t, kind) => (await q("delete from tokens where hash=$1 and kind=$2 and expires>now() returning user_id", [sha(String(t || "")), kind]))[0]?.user_id;
  const sendVerify = async u => sendMail(u.email, "Confirm your email", "Confirm your email for Appraisal Prep:", base + "/verify?t=" + await linkToken(u.id, "verify", 48));

  const slugBlocked = new Set(["default", new URL(base).hostname.split(".")[0].replace(/-/g, "")]);
  async function newSlug(name) {
    const root = name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 30) || "agent";
    for (let n = 1; ; n++) {
      const s = n === 1 ? root : root + "-" + n;
      if (!slugBlocked.has(s.replace(/-/g, "")) && !(await q("select 1 from users where slug=$1", [s])).length) return s;
    }
  }

  const imgUrl = (u, kind) => u[kind] ? `${base}/img/${u.slug}/${kind}?v=${sha(u[kind]).slice(0, 8)}` : "";

  // Every page is public as soon as it is set up. The owner can turn an account off.
  const isOwner = u => !!u && u.verified && admins.includes(u.email);
  const live = u => !u.disabled;
  const canSee = (u, viewer) => !!u && (live(u) || (!u.disabled && !!viewer && (viewer.id === u.id || isOwner(viewer))));
  const viewerOf = async req => {
    const sid = /(?:^|;\s*)sid=([\w-]+)/.exec(req.headers.cookie || "")?.[1];
    return sid ? (await q("select u.* from sessions s join users u on u.id=s.user_id where s.hash=$1 and s.expires>now()", [sha(sid)]))[0] : null;
  };

  const sends = new Map();
  // Packet emails that fail on our side are counted. Three in an hour emails the owners (at most once every 6 hours).
  const fails = []; let alertedAt = 0;
  const noteFailure = () => {
    const now = Date.now(); fails.push(now); while (fails.length && now - fails[0] > 86_400_000) fails.shift();
    if (fails.filter(t => now - t < 3_600_000).length >= 3 && now - alertedAt > 6 * 3_600_000) {
      alertedAt = now;
      for (const to of hqEmails) sendMail(to, "Packet emails are failing", "Three or more packet emails failed in the last hour. Check the email service and the site logs.", base + hqPath).catch(() => {});
    }
  };
  const today = () => new Date().toISOString().slice(0, 10);
  const bump = (id, secs, views) => q("insert into activity(user_id,day,seconds,views) values($1,$2,$3,$4) on conflict(user_id,day) do update set seconds=activity.seconds+$3, views=activity.views+$4", [id, today(), secs, views]).catch(() => {});

  // The mailer code is the same one the single-agent site uses. It is given a roster holding only this agent.
  async function mail(req, raw, origin) {
    let b; try { b = JSON.parse(raw); } catch { return new Response('{"ok":false}', { status: 400 }); }
    const slug = String(b.agentKey || b.linkKey || "").slice(0, 40);
    const u = (await q("select * from users where slug=$1", [slug]))[0];
    if (!canSee(u, await viewerOf(req))) return new Response('{"ok":false,"error":"not_available"}', { status: 403 });
    if (b.type !== "check" && !(u.verified && live(u))) return new Response('{"ok":false,"error":"not_available"}', { status: 403 });
    const day = Math.floor(Date.now() / 86_400_000), used = sends.get(u.id), count = used && used.day === day ? used.n : 0;
    if (b.type !== "check" && count >= 25) return new Response('{"ok":false,"error":"slow_down"}', { status: 429 });
    const agent = {
      name: u.name, title: u.title, brokerage: u.brokerage, email: u.email, phone: u.phone, license: u.license, website: u.website,
      fromName: `${u.name} | ${u.brokerage}`.replace(/[<>"@,;]/g, ""), photo: imgUrl(u, "photo"), logo: imgUrl(u, "logo"), uiLogo: imgUrl(u, "logo"), pdfLogo: u.logo, pdfPhoto: u.photo, theme: P.themeColor(u.theme), accent: P.themeColor(u.theme), active: true
    };
    const headers = { Origin: origin, "Content-Type": "application/json" };
    for (const h of ["x-forwarded-for", "cf-connecting-ip"]) if (req.headers[h]) headers[h] = req.headers[h];
    const reply = await worker.fetch(new Request(base + "/api/mail", { method: "POST", headers, body: JSON.stringify({ ...b, agentKey: slug, linkKey: "", agentEmail: "" }) }),
      { ...env, ROSTER_URL: "", AGENTS: JSON.stringify({ [slug]: agent }), ALLOWED_ORIGINS: origin, PRIVACY_URL: env.PRIVACY_URL || "" });
    if (b.type !== "check" && reply.ok) { sends.set(u.id, { day, n: count + 1 }); await q("update users set packets=packets+1, last_sent=now() where id=$1", [u.id]).catch(() => {}); await q("insert into packet_log(user_id,day) values($1,$2)", [u.id, today()]).catch(() => {}); }
    if (b.type !== "check" && reply.status >= 500) noteFailure();
    return reply;
  }

  // Weekly summary to the owners. The service can sleep, so this runs on the first request after a week has passed.
  let summaryCheck = 0;
  async function weeklySummary() {
    if (!hqPath || !canEmail || Date.now() - summaryCheck < 3_600_000) return;
    summaryCheck = Date.now();
    const last = (await q("select v from meta where k='summary'"))[0]?.v;
    if (last && Date.now() - Number(last) < 7 * 86_400_000) return;
    await q("delete from meta where k='summary'"); await q("insert into meta(k,v) values('summary',$1)", [String(Date.now())]);
    if (!last) return;
    const since = new Date(Date.now() - 7 * 86_400_000).toISOString().slice(0, 10);
    const one = async sql => Number((await q(sql, [since]))[0]?.n || 0);
    const joined = await one("select count(*) as n from users where created>=$1"), packets = await one("select count(*) as n from packet_log where day>=$1"), secs = await one("select coalesce(sum(seconds),0) as n from activity where day>=$1"), views = await one("select coalesce(sum(views),0) as n from activity where day>=$1");
    const total = await one("select count(*) as n from users where $1<>''");
    for (const to of hqEmails) await sendMail(to, "Appraisal Prep weekly summary", `This week: ${joined} new accounts, ${packets} packets sent, ${Math.round(secs / 60)} minutes on the site, ${views} client page views. ${total} accounts in all.`, base + hqPath);
  }

  let busy = 0;
  return async function handle(req, res) {
    const send = (status, body, type = "text/html; charset=utf-8", extra = {}) => {
      res.writeHead(status, { "content-type": type, "x-content-type-options": "nosniff", "referrer-policy": "same-origin", "cache-control": "no-store", ...extra });
      res.end(body);
    };
    const go = (to, extra = {}) => { res.writeHead(303, { location: to, "cache-control": "no-store", ...extra }); res.end(); };
    try {
      const url = new URL(req.url, "http://x"), path = url.pathname, method = req.method;
      const host = String(req.headers.host || "");
      const secure = base.startsWith("https:");
      // The proxy sets these. The first X-Forwarded-For entry is not used because a visitor can type it.
      const ip = String(req.headers["cf-connecting-ip"] || String(req.headers["x-forwarded-for"] || "").split(",").pop() || req.socket.remoteAddress || "").trim();
      const origin = String(req.headers.origin || "");
      const sameOrigin = !!origin && origin.replace(/^https?:\/\//, "") === host;

      // Pages opened on another address move to the main one. Sign in, preview and photos only work on one.
      if (method === "GET" && env.BASE_URL && host && host !== new URL(base).host && !/^\/(health|api\/|assets\/|img\/|embed\.js)/.test(path)) {
        res.writeHead(302, { location: base + path + url.search, "cache-control": "no-store" });
        return res.end();
      }

      if (method === "GET") {
        if (path === "/health" || path === "/api/mail/health") return send(200, "ok", "text/plain");
        if (path === "/site.css") return send(200, fs.readFileSync(here("site.css")), "text/css", { "cache-control": "max-age=300" });
        if (path === "/login.jpg") return send(200, fs.readFileSync(here("login.jpg")), "image/jpeg", { "cache-control": "max-age=86400" });
        if (path === "/signin.jpg") return send(200, fs.readFileSync(here("signin.jpg")), "image/jpeg", { "cache-control": "max-age=86400" });
        if (path === "/form.js") return send(200, fs.readFileSync(here("form.js")), "text/javascript", { "cache-control": "max-age=300" });
        // Reads the agent from the page element, so the page needs no inline script.
        if (path === "/assets/boot.js") return send(200, 'window.APPRAISAL_PREP_CONFIG={chrome:"full",agentKey:document.getElementById("apt-root").dataset.agent};', "text/javascript", { "cache-control": "max-age=300" });
        if (path === "/embed.js") return send(200, fs.readFileSync(here("embed.js")), "text/javascript", { "cache-control": "max-age=300" });
        const asset = /^\/assets\/([\w.-]+\.js)$/.exec(path)?.[1];
        if (asset && files.includes(asset)) return send(200, fs.readFileSync(assets + asset), "text/javascript", { "cache-control": "max-age=300" });
        const img = /^\/img\/([a-z0-9-]+)\/(photo|logo)$/.exec(path);
        if (img) {
          const u = (await q("select * from users where slug=$1", [img[1]]))[0];
          if (!canSee(u, await viewerOf(req))) return send(404, "Not found", "text/plain");
          const m = /^data:(image\/(?:png|jpeg));base64,(.+)$/.exec(u[img[2]] || "");
          return m ? send(200, Buffer.from(m[2], "base64"), m[1], { "cache-control": live(u) ? "max-age=86400" : "no-store" }) : send(404, "Not found", "text/plain");
        }
        const a = /^\/a\/([a-z0-9-]+)\/?$/.exec(path);
        if (a) {
          const u = (await q("select * from users where slug=$1", [a[1]]))[0];
          const viewer = await viewerOf(req);
          if (u && live(u) && viewer?.id !== u.id && !tooMany("view:" + u.id + ":" + ip, 5, 600_000)) await bump(u.id, 0, 1);
          return canSee(u, viewer) ? send(200, P.clientPage(u.name, u.slug, script + "?v=" + scriptVer)) : send(404, P.page("Not found", '<main class="narrow"><h1>This page is not available</h1><p>Check the link with the person who sent it.</p></main>', { bare: true }));
        }
      }

      let raw = "";
      if (method === "POST") {
        const chunks = []; let size = 0;
        const max = path === "/api/mail" ? 4_600_000 : path === "/profile" ? 2_000_000 : 10_000;
        const big = max > 10_000;
        if (!sameOrigin) return send(403, "Not allowed", "text/plain");
        if (path === "/profile" && !(await viewerOf(req))) return go("/login");
        if (big && busy >= 4) return send(503, "Busy. Try again in a moment.", "text/plain");
        if (big) { busy++; const stall = setTimeout(() => req.destroy(), 30_000); res.once("close", () => { busy--; clearTimeout(stall); }); }
        for await (const c of req) { size += c.length; if (size > max) return send(413, "Too large", "text/plain"); chunks.push(c); }
        raw = Buffer.concat(chunks).toString("utf8");
      }
      if (path === "/api/mail") {
        if (method !== "POST" || !sameOrigin) return send(403, "Not allowed", "text/plain");
        const r = await mail(req, raw, origin);
        return send(r.status, await r.text(), "application/json");
      }
      if (method === "POST" && !sameOrigin) return send(403, "Not allowed", "text/plain");
      if (method !== "GET" && method !== "HEAD" && method !== "POST") return send(405, "Not allowed", "text/plain");

      const form = new URLSearchParams(raw);
      const field = (k, n = 120) => String(form.get(k) || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
      const sid = /(?:^|;\s*)sid=([\w-]+)/.exec(req.headers.cookie || "")?.[1];
      const user = await viewerOf(req);
      const admin = isOwner(user);
      const view = (title, body, narrow = true, status = 200, bare = false) => send(status, P.page(title, body, { user, narrow, admin, bare }), undefined, { "content-security-policy": "default-src 'self'; img-src 'self' data: blob: " + base + "; frame-ancestors 'none'; form-action 'self'; base-uri 'none'" });
      const cookie = (v, age) => ({ "set-cookie": `sid=${v}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${secure ? "; Secure" : ""}` });
      const signIn = async (id, to) => {
        const t = token();
        await q("delete from sessions where expires<now()");
        await q("insert into sessions(hash,user_id,expires) values($1,$2,$3)", [sha(t), id, new Date(Date.now() + SESSION_DAYS * 86_400_000)]);
        return go(to, cookie(t, SESSION_DAYS * 86400));
      };

      if (hqPath && path === hqPath) {
        const hq = h => send(200, h, undefined, { "content-security-policy": "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; form-action 'self'; base-uri 'none'", "x-robots-tag": "noindex" });
        const hcookie = (v, age) => ({ "set-cookie": `hq=${v}; Path=${hqPath}; HttpOnly; SameSite=Strict; Max-Age=${age}${secure ? "; Secure" : ""}` });
        const noidx = { "x-robots-tag": "noindex" };
        if (method === "POST" && url.searchParams.get("out")) return go(hqPath, hcookie("", 0));
        if (method === "POST" && !form.get("do")) {
          const email = field("email").toLowerCase(), pass = String(form.get("password") || "").slice(0, 200);
          if (tooMany("hq:" + ip, 10) || tooMany("hq:all", 40)) return send(429, P.hqLogin({ error: "Too many tries. Wait an hour." }), undefined, noidx);
          const okPass = await checkPass(pass, env.ADMIN_PASSWORD_HASH);
          if (!okPass || !hqEmails.includes(email)) return send(401, P.hqLogin({ error: "That email and password do not match.", email }), undefined, noidx);
          const exp = Date.now() + 12 * 3600_000;
          return go(hqPath, hcookie(hqSign(exp) + "." + email, 12 * 3600));
        }
        const who = hqWho(req);
        if (!who) return method === "POST" ? go(hqPath) : hq(P.hqLogin());
        if (method === "POST") {
          const id = parseInt(field("id"), 10) || 0, t = (await q("select * from users where id=$1", [id]))[0], act = field("do", 20);
          let done = "Nothing changed.";
          if (t) {
            if (act === "toggle") { await q("update users set disabled=not disabled where id=$1", [id]); done = t.disabled ? "Account turned on." : "Account turned off."; }
            else if (act === "reset") done = (await sendMail(t.email, "Reset your password", "Use this link within 2 hours to choose a new password:", base + "/reset?t=" + await linkToken(t.id, "reset", 2))) ? "Password reset email sent." : "The email could not be sent.";
            else if (act === "verify") done = t.verified ? "Email was already confirmed." : (await sendVerify(t)) ? "Confirmation email sent." : "The email could not be sent.";
            else if (act === "note") { await q("update users set notes=$1 where id=$2", [String(form.get("note") || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ").trim().slice(0, 2000), id]); done = "Note saved."; }
          }
          return go(`${hqPath}?agent=${id}&done=${encodeURIComponent(done)}`);
        }
        const since = new Date(Date.now() - 29 * 86_400_000).toISOString().slice(0, 10);
        const rows = await q("select id,name,title,phone,license,website,email,brokerage,slug,theme,photo<>'' as photo,logo<>'' as logo,verified,disabled,packets,last_sent,notes,created from users order by created desc limit 2000");
        const tot = new Map((await q("select user_id, sum(seconds) as s, sum(views) as v, max(day) as d from activity group by user_id")).map(r => [r.user_id, r]));
        for (const r of rows) { const t = tot.get(r.id); r.secs = Number(t?.s || 0); r.views = Number(t?.v || 0); r.active = t?.d || ""; }
        const agent = url.searchParams.get("agent");
        if (agent) {
          const r = rows.find(x => String(x.id) === agent);
          if (!r) return go(hqPath);
          const act = await q("select day, seconds as s, views as v from activity where user_id=$1 and day>=$2", [r.id, since]);
          const pk = await q("select day, count(*) as n from packet_log where user_id=$1 and day>=$2 group by day", [r.id, since]);
          return hq(P.hqAgent({ who, r, since, done: url.searchParams.get("done") || "", act: act.map(x => ({ day: x.day, s: Number(x.s), v: Number(x.v) })), pk: pk.map(x => ({ day: x.day, n: Number(x.n) })) }));
        }
        const filter = url.searchParams.get("f") || "", term = (url.searchParams.get("q") || "").toLowerCase().slice(0, 60), sort = url.searchParams.get("sort") || "created", dir = url.searchParams.get("dir") === "asc" ? 1 : -1;
        const day10 = x => x ? new Date(x).toISOString().slice(0, 10) : "";
        const ago = d => Date.now() - new Date(d).getTime();
        const days = d => ago(d) / 86_400_000;
        const attention = [];
        for (const r of rows) {
          if (r.disabled) continue;
          const why = [];
          if (!r.verified && days(r.created) > 2) why.push("Email not confirmed after 2 days");
          if (r.verified && !r.slug) why.push("Confirmed but has not set up a page");
          if (r.slug && !r.packets && days(r.created) > 7) why.push("Page is set up but no packets sent yet");
          if (r.slug && days(r.active || r.created) > 14) why.push("No activity for 14 days");
          if (why.length) attention.push({ r, why });
        }
        const keep = { "": () => true, nopage: r => !r.slug, unconfirmed: r => !r.verified, nopackets: r => r.slug && !r.packets, off: r => r.disabled, attention: r => attention.some(a => a.r === r) }[filter] || (() => true);
        let list = rows.filter(r => keep(r) && (!term || [r.name, r.email, r.brokerage, r.slug].some(v => String(v || "").toLowerCase().includes(term))));
        const keys = { name: r => (r.name || r.email).toLowerCase(), email: r => r.email, brokerage: r => (r.brokerage || "").toLowerCase(), time: r => r.secs, views: r => r.views, packets: r => r.packets || 0, created: r => new Date(r.created).getTime(), active: r => r.active || "" };
        const kf = keys[sort] || keys.created;
        list = [...list].sort((x, y) => (kf(x) > kf(y) ? 1 : kf(x) < kf(y) ? -1 : 0) * dir);
        if (url.searchParams.get("csv")) {
          const cell = v => { v = String(v ?? "").replace(/[\r\n]+/g, " "); if (/^[=+\-@\t]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
          const head = ["Name", "Email", "Brokerage", "Phone", "Page", "Color", "Photo", "Logo", "Email confirmed", "Minutes on site", "Client views", "Packets sent", "Last sent", "Last active", "Joined", "Status", "Notes"];
          const body = list.map(r => [r.name, r.email, r.brokerage, r.phone, r.slug ? `${base}/a/${r.slug}` : "", r.theme || "Original", r.photo ? "Yes" : "No", r.logo ? "Yes" : "No", r.verified ? "Yes" : "No", Math.round(r.secs / 60), r.views, r.packets || 0, day10(r.last_sent), r.active, day10(r.created), r.disabled ? "Off" : "On", r.notes].map(cell).join(","));
          return send(200, "﻿" + [head.map(cell).join(","), ...body].join("\r\n"), "text/csv; charset=utf-8", { "content-disposition": `attachment; filename="agents-${today()}.csv"`, ...noidx });
        }
        const act = await q("select day, sum(seconds) as s, sum(views) as v from activity where day>=$1 group by day", [since]);
        const pk = await q("select day, count(*) as n from packet_log where day>=$1 group by day", [since]);
        return hq(P.hqHome({ who, rows, list, attention, filter, term, sort, dir: dir === 1 ? "asc" : "desc", since, hqPath, failed: fails.length, act: act.map(r => ({ day: r.day, s: Number(r.s), v: Number(r.v) })), pk: pk.map(r => ({ day: r.day, n: Number(r.n) })) }));
      }
      weeklySummary().catch(() => {});
      if (path === "/ping" && method === "POST") {
        if (user && !tooMany("ping:" + user.id, 130)) await bump(user.id, 30, 0);
        return send(204, "", "text/plain");
      }
      if (path === "/") return user ? go("/dashboard") : view("Welcome", P.landing(), false, 200, true);

      if (path === "/signup") {
        if (user) return go("/dashboard");
        if (method === "GET") return view("Create account", P.signup());
        const email = field("email").toLowerCase(), pass = String(form.get("password") || "");
        const fail = error => view("Create account", P.signup({ error, email }), true, 400);
        if (tooMany("signup:" + ip, 10) || tooMany("signup:all", 60)) return fail("Too many tries. Wait an hour and try again.");
        if (!okEmail(email)) return fail("Enter a working email address.");
        if (pass.length < 10 || pass.length > 200) return fail("Use a password with at least 10 characters.");
        const made = (await q("insert into users(email,pass) values($1,$2) on conflict(email) do nothing returning *", [email, await hashPass(pass)]))[0];
        if (!made) return fail("That email already has an account. Sign in or reset your password.");
        await sendVerify(made);
        return signIn(made.id, "/profile");
      }
      if (path === "/login") {
        if (method === "GET") return user ? go("/dashboard") : view("Sign in", P.login({ msg: url.searchParams.get("reset") ? "Password saved. Sign in with it now." : "" }), false, 200, true);
        const email = field("email").toLowerCase(), pass = String(form.get("password") || "").slice(0, 200);
        const fail = error => view("Sign in", P.login({ error, email }), false, 401, true);
        if (tooMany("login:" + ip, 30) || tooMany("login:" + email + ":" + ip, 10) || tooMany("login:" + email, 100)) return fail("Too many tries. Wait an hour and try again.");
        const u = (await q("select * from users where email=$1", [email]))[0];
        if (!(await checkPass(pass, u ? u.pass : DUMMY)) || !u) return fail("That email and password do not match.");
        return signIn(u.id, u.slug ? "/dashboard" : "/profile");
      }
      if (path === "/logout" && method === "POST") {
        if (sid) await q("delete from sessions where hash=$1", [sha(sid)]);
        return go("/", cookie("", 0));
      }
      if (path === "/forgot") {
        if (method === "GET") return view("Reset password", P.forgot());
        const email = field("email").toLowerCase();
        if (!canEmail) return view("Reset password", P.forgot({ msg: "Email is not set up on this site yet, so a link cannot be sent." }));
        if (!tooMany("forgot:" + ip, 5) && !tooMany("forgot:" + email, 3)) {
          const u = (await q("select * from users where email=$1", [email]))[0];
          if (u) await sendMail(u.email, "Reset your password", "Use this link within 2 hours to choose a new password:", base + "/reset?t=" + await linkToken(u.id, "reset", 2));
        }
        return view("Reset password", P.forgot({ msg: "If that email has an account, a link is on its way." }));
      }
      if (path === "/reset") {
        if (method === "GET") return view("New password", P.reset({ token: url.searchParams.get("t") || "" }));
        const pass = String(form.get("password") || "");
        if (pass.length < 10 || pass.length > 200) return view("New password", P.reset({ token: field("token", 100), error: "Use a password with at least 10 characters." }), true, 400);
        const id = await useToken(field("token", 100), "reset");
        if (!id) return view("New password", P.message("That link has expired", "Ask for a new one from the sign in page.", "/forgot", "Get a new link"), true, 400);
        await q("update users set pass=$1, verified=true where id=$2", [await hashPass(pass), id]);
        await q("delete from sessions where user_id=$1", [id]);
        return go("/login?reset=1");
      }
      if (path === "/verify" && method === "GET") {
        const t = String(url.searchParams.get("t") || "");
        const owner = (await q("select user_id from tokens where hash=$1 and kind=$2 and expires>now()", [sha(t), "verify"]))[0]?.user_id;
        if (owner && owner !== user?.id) return view("Email", P.message("Sign in to confirm", "Sign in to your account, then open the link in your email again.", "/login", "Sign in"), true, 401);
        const id = await useToken(t, "verify");
        if (id) await q("update users set verified=true where id=$1", [id]);
        return view("Email", P.message(id ? "Email confirmed" : "That link has expired", id ? "Your page can now email packets." : "Sign in and send a new one.", id ? "/dashboard" : "/login", id ? "Go to my page" : "Sign in"), true, id ? 200 : 400);
      }

      if (!["/dashboard", "/profile", "/admin", "/verify/send"].includes(path)) return view("Not found", P.message("Page not found", "That address does not exist."), true, 404);
      if (!user) return go("/login");

      if (path === "/verify/send" && method === "POST") {
        const sent = !tooMany("verify:" + user.id, 3) && await sendVerify(user);
        return go("/dashboard?sent=" + (sent ? 1 : 0));
      }
      if (path === "/profile") {
        if (method === "GET") return view("My details", P.profile({ u: user, first: !user.slug }));
        const u = { ...user, name: field("name", 60), title: field("title", 80), brokerage: field("brokerage", 80), phone: field("phone", 30), license: field("license", 40), website: webAddress(field("website", 200)), theme: P.themeColor(field("theme", 20)) };
        const fail = error => view("My details", P.profile({ u, error, first: !user.slug, picked: Object.fromEntries(["photo", "logo"].map(k => [k, picture(String(form.get(k) || ""), k === "logo" ? ["png"] : ["jpeg", "png"]) || ""])) }), true, 400);
        for (const [k, types] of [["photo", ["jpeg", "png"]], ["logo", ["png"]]]) {
          if (form.get("remove_" + k)) u[k] = "";
          const v = String(form.get(k) || "");
          if (v) { const ok = picture(v, types); if (!ok) return fail("That picture could not be used. Try another one."); u[k] = ok; }
        }
        if (!u.name || !u.brokerage || !u.phone) return fail("Name, brokerage and phone are needed.");
        if (u.website && !/^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+([\/?#]\S*)?$/i.test(u.website)) return fail("Enter a website such as yourname.com");
        const slug = user.slug || await newSlug(u.name);
        await q("update users set slug=$1,name=$2,title=$3,brokerage=$4,phone=$5,license=$6,website=$7,photo=$8,logo=$9,theme=$10 where id=$11",
          [slug, u.name, u.title, u.brokerage, u.phone, u.license, u.website, u.photo, u.logo, u.theme, user.id]);
        if (!user.slug) for (const to of admins) await sendMail(to, "New agent page", `${u.name} (${u.brokerage}) set up a page:`, `${base}/a/${slug}`);
        if (user.slug && ["name", "brokerage", "photo", "logo"].some(k => u[k] !== user[k]) && !tooMany("changed:" + user.id, 3))
          for (const to of admins) await sendMail(to, "An agent changed their page", `${u.name} (${u.brokerage}) changed their name, brokerage or pictures:`, `${base}/a/${slug}`);
        return go("/dashboard");
      }
      if (path === "/dashboard") {
        if (!user.slug) return go("/profile");
        const sent = url.searchParams.get("sent");
        return view("My page", P.dashboard({
          u: user, live: live(user), link: `${base}/a/${user.slug}`, canVerify: canEmail,
          snippet: `<script src="${base}/embed.js" data-agent="${user.slug}"></script>`,
          msg: sent === "1" ? "Confirmation email sent. Check your inbox." : sent === "0" ? "The email could not be sent. Try again later." : ""
        }));
      }
      // admin
      if (!admin) return view("Not found", P.message("Page not found", "That address does not exist."), true, 404);
      if (method === "POST") {
        const id = parseInt(field("id"), 10) || 0;
        await q("update users set disabled=not disabled where id=$1 and id<>$2", [id, user.id]);
        return go("/admin");
      }
      return view("Accounts", P.adminList(await q("select id,name,email,slug,verified,disabled from users order by created desc limit 500"), user.id), false);
    } catch (e) {
      console.error("request failed:", e && e.code || e && e.name);
      if (!res.headersSent) send(500, P.page("Error", P.message("Something went wrong", "Try again."), { narrow: true }));
    }
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const port = process.env.PORT || 3000;
  http.createServer(await createApp()).listen(port, () => console.log("listening on " + port));
}
