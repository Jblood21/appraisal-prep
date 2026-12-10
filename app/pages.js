// Server-rendered pages for agents: landing, sign in, sign up, profile, dashboard, admin.
import fs from "node:fs";
import crypto from "node:crypto";

// The address changes when the file changes, so a browser never pairs a new page with an old stylesheet.
const ver = f => crypto.createHash("sha256").update(fs.readFileSync(new URL(f, import.meta.url))).digest("hex").slice(0, 8);
const CSS = "/site.css?v=" + ver("site.css"), JS = "/form.js?v=" + ver("form.js");

export const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function page(title, body, { user = null, narrow = false, admin = false, bare = false } = {}) {
  const nav = user
    ? `<a href="/dashboard">My page</a><a href="/profile">My details</a>${admin ? '<a href="/admin">Accounts</a>' : ""}<form method="post" action="/logout"><button class="link">Sign out</button></form>`
    : `<a href="/login">Sign in</a><a class="btn small" href="/signup">Create account</a>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | Appraisal Prep</title><link rel="stylesheet" href="${CSS}"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23245f60'/%3E%3Cpath d='M6 16L16 7l10 9v10H6z' fill='white'/%3E%3C/svg%3E"></head><body>
${bare ? body : `<header class="bar"><a class="mark" href="/">Appraisal Prep</a><nav>${nav}</nav></header>
<main class="${narrow ? "narrow" : ""}">${body}</main>`}<script src="${JS}"></script></body></html>`;
}

const note = (msg, bad) => msg ? `<p class="note${bad ? " bad" : ""}" role="${bad ? "alert" : "status"}">${esc(msg)}</p>` : "";
const input = (name, label, { type = "text", value = "", required = true, auto = "", hint = "", max = 120, min } = {}) =>
  `<label><span>${label}${required ? "" : ' <span class="opt">optional</span>'}</span><input name="${name}" type="${type}" value="${esc(value)}" maxlength="${max}"${min ? ` minlength="${min}"` : ""}${required ? " required" : ""}${auto ? ` autocomplete="${auto}"` : ""}>${hint ? `<small>${hint}</small>` : ""}</label>`;

const CTA = '<div class="cta-row"><a class="btn" href="/signup">Create account</a><a class="btn alt" href="/login">Sign in</a></div>';
const list = a => "<ul>" + a.map(x => `<li>${x}</li>`).join("") + "</ul>";
export const landing = () => `<div class="home">
<div class="hero"><header class="wrap top"><a class="mark" href="/">Appraisal Prep</a><nav><a href="/login">Sign in</a><a class="btn small" href="/signup">Create account</a></nav></header>
<div class="wrap copy"><div><h1>Help your clients get ready for the appraisal</h1><p>Your own page with your photo and brokerage. Sellers and buyers use it, and the documents they make carry your name.</p>${CTA}</div></div></div>
<main><ol class="wrap tiles"><li><h2>Create your account</h2><p>Sign up with your email and a password.</p></li><li><h2>Add your details</h2><p>Your photo, brokerage, phone and logo.</p></li><li><h2>Share your link</h2><p>Send it to clients or place it on your website.</p></li></ol>
<section class="wrap gets"><h2>What your clients get</h2><div><article><h3>Sellers</h3>${list(["A packet of home facts to hand to the appraiser", "A prep sheet: what to fix first and papers to find", "A step by step walk through the home"])}</article><article><h3>Buyers</h3>${list(["A checklist to use while touring homes", "A summary of each walk-through", "A side by side home comparison"])}</article></div></section>
<section class="band"><h2>Set up your page</h2>${CTA}</section></main></div>`;

export const signup = ({ error = "", email = "" } = {}) => `<h1>Create account</h1>${note(error, true)}
<form method="post" class="card">${input("email", "Email", { type: "email", value: email, auto: "username" })}
${input("password", "Password", { type: "password", auto: "new-password", min: 10, hint: "At least 10 characters." })}
<button class="btn">Create account</button></form><p class="alt-link">Already have an account? <a href="/login">Sign in</a></p>`;

export const login = ({ error = "", msg = "", email = "" } = {}) => `<main class="signin"><div class="box"><div class="side"><a class="mark" href="/">Appraisal Prep</a>
<div class="in"><div><h1>Welcome back</h1><p class="sub">Sign in to your appraisal prep page.</p></div>${note(msg)}${note(error, true)}
<form method="post">${input("email", "Email", { type: "email", value: email, auto: "username" })}
${input("password", "Password", { type: "password", auto: "current-password" })}
<p class="forgot"><a href="/forgot">Forgot password</a></p><button class="btn">Sign in</button></form>
<p class="new">New here? <a href="/signup">Create account</a></p></div></div>
<div class="shot"><div class="cap"><b>Help your clients get ready for the appraisal</b>Your photo, your brokerage and one link to share.</div></div></div></main>`;

export const forgot = ({ msg = "" } = {}) => `<h1>Reset your password</h1>${note(msg)}
<form method="post" class="card">${input("email", "Email", { type: "email", auto: "email" })}<button class="btn">Email me a link</button></form><p class="alt-link"><a href="/login">Back to sign in</a></p>`;

export const reset = ({ token = "", error = "" } = {}) => `<h1>Choose a new password</h1>${note(error, true)}
<form method="post" class="card"><input type="hidden" name="token" value="${esc(token)}">
${input("password", "New password", { type: "password", auto: "new-password", min: 10, hint: "At least 10 characters." })}<button class="btn">Save password</button></form>`;

export const TEAL = "#328081";
// Colors saved before the color wheel existed.
const NAMED = { navy: "#27496f", forest: "#2f6b4f", burgundy: "#8a3443", charcoal: "#44505a" };
// Any color can be picked. One too light for white lettering is deepened until it can be read.
export function themeColor(v) {
  const s = NAMED[v] || String(v || "").toLowerCase();
  if (!/^#[0-9a-f]{6}$/.test(s) || s === TEAL) return "";
  let c = [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const light = () => c.reduce((n, x, i) => n + [0.2126, 0.7152, 0.0722][i] * (x /= 255, x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4), 0);
  while (1.05 / (light() + 0.05) < 4.5) c = c.map(x => Math.floor(x * 0.96));
  return "#" + c.map(x => x.toString(16).padStart(2, "0")).join("");
}
const themes = current => `<fieldset class="colors" data-default="${TEAL}"><legend>Color for your page</legend>
<div class="wheel" hidden><span></span></div>
<div class="pickside"><label class="shade" hidden>Light or dark<input type="range" min="20" max="100"></label>
<label class="exact">Your color<input type="color" name="theme" value="${themeColor(current) || TEAL}"></label>
<div class="sample" hidden>Your page header</div>
<button type="button" class="link" data-reset hidden>Use the original teal</button>
<small>Very light colors are deepened so white lettering stays readable.</small></div></fieldset>`;
const picture = (name, label, current, hint, kind, picked = "") => `<fieldset class="pic" data-kind="${kind}"><legend>${label} <span class="opt">optional</span></legend>
<div class="frame ${kind}"><img alt="" ${current ? `src="${current}"` : "hidden"}></div>
<div><input type="file" accept="image/png,image/jpeg,image/webp" aria-label="${label}"><input type="hidden" name="${name}" value="${esc(picked)}">
<small>${hint}</small>${current ? `<label class="check"><input type="checkbox" name="remove_${name}" value="1">Remove</label>` : ""}</div></fieldset>`;

export const profile = ({ u, error = "", first = false, picked = {} }) => `<h1>${first ? "Set up your page" : "My details"}</h1>
<p>${first ? "Clients see these on your page, your PDFs and your emails." : "Changes show on your page right away."}</p>${note(error, true)}
<form method="post" class="card">
${picture("photo", "Your photo", u.photo, "A square head shot works best.", "photo", picked.photo)}
<div class="two">${input("name", "Full name", { value: u.name, auto: "name" })}${input("title", "Title", { value: u.title, required: false })}</div>
${input("brokerage", "Brokerage or company", { value: u.brokerage, auto: "organization" })}
<div class="two">${input("phone", "Phone", { type: "tel", value: u.phone, auto: "tel", max: 30 })}${input("license", "License number", { value: u.license, required: false, max: 40 })}</div>
${input("website", "Website", { value: u.website, required: false, hint: "For example yourname.com", max: 190 })}
${picture("logo", "Company logo", u.logo, "Use a light or white version. It sits on a dark header.", "logo", picked.logo)}
${themes(u.theme)}
<p class="hint">Packet emails from your page are copied to you at <b>${esc(u.email)}</b> and to Alan Blood at Summit Home Loans. Financing requests go to Summit Home Loans.</p>
<button class="btn">${first ? "Create my page" : "Save"}</button></form>`;

export const dashboard = ({ u, link, snippet, canVerify, live, msg = "" }) => `<h1>${u.disabled ? "Your page is off" : "Your page is ready"}</h1>${note(msg)}
${u.disabled ? note("This account is turned off, so your page is not available.", true) : ""}
${!u.verified && !u.disabled ? `<div class="note warn"><p>Emailing packets needs a confirmed email.${canVerify ? "" : " Email is not set up on this site yet."}</p>${canVerify ? '<form method="post" action="/verify/send"><button class="btn small">Send the confirmation email</button></form>' : ""}</div>` : ""}
${u.disabled ? "" : `<section class="card"><h2>Share your link</h2><div class="copy"><input readonly value="${esc(link)}" aria-label="Your link"><button type="button" class="btn small" data-copy>Copy</button></div>
<p class="actions"><a class="btn" href="${esc(link)}" target="_blank" rel="noopener">Open my page</a><a class="btn alt" href="/profile">Edit my details</a></p></section>
<section class="card"><h2>Put it on your website or Lofty</h2><p>Paste this into an embed or HTML block.</p><div class="copy"><textarea readonly rows="4" aria-label="Embed code">${esc(snippet)}</textarea><button type="button" class="btn small" data-copy>Copy</button></div></section>`}`;

export const adminList = (rows, me) => `<h1>Accounts</h1><div class="card table"><table><thead><tr><th>Name</th><th>Email</th><th>Page</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r.name || "(not set up)")}</td><td>${esc(r.email)}</td><td>${r.slug && !r.disabled ? `<a href="/a/${esc(r.slug)}">${esc(r.slug)}</a>` : ""}</td><td>${r.id === me ? "On" : r.disabled ? "Off" : r.verified ? "On" : "Email not confirmed"}</td><td>${r.id === me ? "" : `<form method="post" class="actions"><input type="hidden" name="id" value="${r.id}"><button class="link">${r.disabled ? "Turn on" : "Turn off"}</button></form>`}</td></tr>`).join("")}</tbody></table></div>`;

export const message = (title, text, href = "/", label = "Go to home page") => `<h1>${esc(title)}</h1><div class="card"><p>${esc(text)}</p><p><a class="btn" href="${href}">${label}</a></p></div>`;

export const clientPage = (name, slug, script) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Appraisal Prep with ${esc(name)}</title><meta name="referrer" content="no-referrer"><style>html{-webkit-text-size-adjust:100%}body{margin:0;background:#fff}</style></head>
<body><div id="apt-root" data-agent="${esc(slug)}"></div><script src="/assets/boot.js"></script><script src="/assets/${script}"></script></body></html>`;

const hidden = html => html.replace("<head>", '<head><meta name="robots" content="noindex,nofollow">');
export const hqLogin = ({ error = "", email = "" } = {}) => hidden(page("Admin", `<main class="narrow"><h1>Admin</h1>${note(error, true)}<form method="post" class="card">${input("email", "Email", { type: "email", value: email, auto: "username" })}${input("password", "Password", { type: "password", auto: "current-password" })}<button class="btn">Sign in</button></form></main>`, { bare: true }));
const day = d => d ? new Date(d).toISOString().slice(0, 10) : "";
const mins = s => s < 60 ? (s ? "<1 min" : "0") : s < 3600 ? Math.round(s / 60) + " min" : Math.floor(s / 3600) + " h " + Math.round((s % 3600) / 60) + " min";
const days = since => Array.from({ length: 30 }, (_, i) => new Date(Date.parse(since) + i * 86_400_000).toISOString().slice(0, 10));
const column = (title, series, unit = "") => {
  const max = Math.max(1, ...series.map(d => d.v)), w = 30 * 18, h = 110;
  const bars = series.map((d, i) => { const bh = Math.round(d.v / max * h); return `<rect x="${i * 18 + 2}" y="${h - bh}" width="14" height="${bh}" rx="2" fill="#2f7a7b"><title>${d.day}: ${d.v}${unit}</title></rect>`; }).join("");
  return `<div class="card"><h2>${title}</h2><svg viewBox="0 0 ${w} ${h + 18}" role="img" aria-label="${esc(title)}, last 30 days" style="width:100%;height:auto"><line x1="0" x2="${w}" y1="${h}" y2="${h}" stroke="#d3e0e0"/>${bars}<text x="0" y="${h + 14}" font-size="10" fill="#46535a">${series[0].day.slice(5)}</text><text x="${w}" y="${h + 14}" font-size="10" text-anchor="end" fill="#46535a">${series.at(-1).day.slice(5)}</text></svg><p class="hint">Peak day: ${max}${unit}. Total: ${series.reduce((a, d) => a + d.v, 0)}${unit}</p></div>`;
};
const hbars = (title, items) => {
  const max = Math.max(1, ...items.map(d => d.v));
  return `<div class="card"><h2>${title}</h2>${items.length ? `<svg viewBox="0 0 500 ${items.length * 26}" role="img" aria-label="${esc(title)}" style="width:100%;height:auto">${items.map((d, i) => `<text x="0" y="${i * 26 + 16}" font-size="12" fill="#0b1114">${esc(d.k.slice(0, 22))}</text><rect x="150" y="${i * 26 + 4}" width="${Math.max(2, Math.round(d.v / max * 270))}" height="16" rx="3" fill="#2f7a7b"/><text x="${150 + Math.max(2, Math.round(d.v / max * 270)) + 6}" y="${i * 26 + 16}" font-size="12" fill="#46535a">${esc(d.label ?? d.v)}</text>`).join("")}</svg>` : '<p class="hint">Nothing yet.</p>'}</div>`;
};
export const hqHome = ({ rows, who, since, act, pk }) => {
  const n = f => rows.filter(f).length, sent = rows.reduce((a, r) => a + (r.packets || 0), 0), secs = rows.reduce((a, r) => a + r.secs, 0), views = rows.reduce((a, r) => a + r.views, 0);
  const box = (k, v) => `<div class="card"><h2>${v}</h2><p>${k}</p></div>`;
  const D = days(since), by = (list, f) => D.map(day => ({ day, v: f(list.filter(x => x.day === day)) }));
  const joined = rows.map(r => ({ day: new Date(r.created).toISOString().slice(0, 10) }));
  const top = rows.filter(r => r.secs).sort((a, b) => b.secs - a.secs).slice(0, 8).map(r => ({ k: r.name || r.email, v: r.secs, label: mins(r.secs) }));
  const funnel = [["Signed up", rows.length], ["Set up a page", n(r => r.slug)], ["Confirmed email", n(r => r.verified)], ["Sent a packet", n(r => r.packets > 0)]].map(([k, v]) => ({ k, v }));
  const colors = {}; for (const r of rows) { const k = r.theme || "Original teal"; colors[k] = (colors[k] || 0) + 1; }
  const colorList = Object.entries(colors).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => ({ k, v }));
  return hidden(page("Admin", `<header class="bar"><span class="mark">Admin</span><nav><span>${esc(who)}</span><form method="post" action="?out=1"><button class="link">Sign out</button></form></nav></header>
<main><h1>Agents</h1><div class="two">${box("accounts", rows.length)}${box("pages set up", n(r => r.slug))}${box("total time on the site", mins(secs))}${box("client page views", views)}${box("email confirmed", n(r => r.verified))}${box("packets sent", sent)}</div>
<div class="two">${column("New accounts per day", by(joined, l => l.length))}${column("Time on the site per day (minutes)", by(act.map(a => ({ day: a.day, n: a.s })), l => Math.round(l.reduce((a, x) => a + x.n, 0) / 60)), " min")}${column("Packets sent per day", by(pk.map(a => ({ day: a.day, n: a.n })), l => l.reduce((a, x) => a + x.n, 0)))}${column("Client page views per day", by(act.map(a => ({ day: a.day, n: a.v })), l => l.reduce((a, x) => a + x.n, 0)))}</div>
<div class="two">${hbars("Agents by time on the site", top)}${hbars("How far agents get", funnel)}${hbars("Page colors", colorList)}</div>
<div class="card table"><table><thead><tr><th>Name</th><th>Email</th><th>Brokerage</th><th>Page</th><th>Color</th><th>Photo</th><th>Logo</th><th>Email confirmed</th><th>Time used</th><th>Client views</th><th>Packets sent</th><th>Last sent</th><th>Joined</th><th>Status</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r.name || "(not set up)")}</td><td>${esc(r.email)}</td><td>${esc(r.brokerage)}</td><td>${r.slug ? `<a href="/a/${esc(r.slug)}">${esc(r.slug)}</a>` : ""}</td><td>${r.theme ? `<span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${esc(r.theme)};vertical-align:middle"></span> ${esc(r.theme)}` : "Original"}</td><td>${r.photo ? "Yes" : "No"}</td><td>${r.logo ? "Yes" : "No"}</td><td>${r.verified ? "Yes" : "No"}</td><td>${mins(r.secs)}</td><td>${r.views}</td><td>${r.packets || 0}</td><td>${day(r.last_sent)}</td><td>${day(r.created)}</td><td>${r.disabled ? "Off" : "On"}</td></tr>`).join("")}</tbody></table></div></main>`, { bare: true }));
};
