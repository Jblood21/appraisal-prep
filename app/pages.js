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
let chartId = 0;
const nice = m => { const e = Math.pow(10, Math.floor(Math.log10(Math.max(m, 1)))), f = m / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * e; };
const area = (title, series, color, unit, big) => {
  const id = "g" + ++chartId, W = 520, H = 190, L = 34, R = 10, T = 12, B = 24, iw = W - L - R, ih = H - T - B;
  const top = Math.max(4, nice(Math.max(...series.map(d => d.v), 1))), x = i => L + i * iw / (series.length - 1), y = v => T + ih - v / top * ih;
  const pts = series.map((d, i) => [x(i), y(d.v)]);
  let line = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1y = Math.min(T + ih, Math.max(T, p1[1] + (p2[1] - p0[1]) / 6)), c2y = Math.min(T + ih, Math.max(T, p2[1] - (p3[1] - p1[1]) / 6));
    line += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${c1y.toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  const grid = [0, 1, 2, 3, 4].map(i => { const v = top * i / 4, yy = y(v); return `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" class="gl"/><text x="${L - 6}" y="${yy + 3.5}" text-anchor="end" class="ax">${Number.isInteger(v) ? v : v.toFixed(1)}</text>`; }).join("");
  const ticks = series.map((d, i) => i % 6 === 0 || i === series.length - 1 ? `<text x="${x(i)}" y="${H - 6}" text-anchor="${i === 0 ? "start" : i === series.length - 1 ? "end" : "middle"}" class="ax">${new Date(d.day + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}</text>` : "").join("");
  const hover = series.map((d, i) => `<rect x="${x(i) - iw / series.length / 2}" y="${T}" width="${iw / series.length}" height="${ih}" fill="transparent"><title>${d.day}: ${d.v}${unit}</title></rect>`).join("");
  const last = pts.at(-1);
  return `<section class="card chart"><div class="chead"><h2>${title}</h2><div class="big" style="--c:${color}">${big}</div></div><p class="hint">Last 30 days</p>
<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}, last 30 days"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>${grid}${ticks}
<path d="${line} L${W - R},${T + ih} L${L},${T + ih} Z" fill="url(#${id})"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${last[0]}" cy="${last[1]}" r="4.5" fill="#fff" stroke="${color}" stroke-width="2.5"/>${hover}</svg></section>`;
};
const hbars = (title, items, color = "#2f7a7b", sub = "") => {
  const max = Math.max(1, ...items.map(d => d.v));
  return `<section class="card chart"><div class="chead"><h2>${title}</h2></div>${sub ? `<p class="hint">${sub}</p>` : ""}${items.length ? `<ul class="hb">${items.map(d => `<li><span class="k">${esc(d.k)}</span><span class="track"><i style="width:${Math.max(3, d.v / max * 100)}%;background:${color}"></i></span><b>${esc(d.label ?? d.v)}</b></li>`).join("")}</ul>` : '<p class="hint">Nothing yet.</p>'}</section>`;
};
const donut = (title, items) => {
  const total = items.reduce((a, d) => a + d.v, 0) || 1, R = 52, C = 2 * Math.PI * R;
  let off = 0;
  const arcs = items.map(d => { const len = d.v / total * C, el = `<circle cx="70" cy="70" r="${R}" fill="none" stroke="${d.color}" stroke-width="22" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 70 70)"><title>${esc(d.k)}: ${d.v}</title></circle>`; off += len; return el; }).join("");
  return `<section class="card chart"><div class="chead"><h2>${title}</h2></div>${items.length ? `<div class="donut"><svg viewBox="0 0 140 140" role="img" aria-label="${esc(title)}"><circle cx="70" cy="70" r="${R}" fill="none" stroke="#e6efef" stroke-width="22"/>${arcs}<text x="70" y="68" text-anchor="middle" class="dn">${total}</text><text x="70" y="84" text-anchor="middle" class="ax">agents</text></svg>
<ul class="leg">${items.map(d => `<li><svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="6" fill="${d.color}"/></svg>${esc(d.k)} <b>${d.v}</b></li>`).join("")}</ul></div>` : '<p class="hint">Nothing yet.</p>'}</section>`;
};
const kpi = (label, value, color) => `<div class="kpi" style="--c:${color}"><b>${value}</b><span>${label}</span></div>`;
export const hqHome = ({ rows, list, attention, filter, term, sort, dir, failed, who, since, act, pk }) => {
  const n = f => rows.filter(f).length, sent = rows.reduce((a, r) => a + (r.packets || 0), 0), secs = rows.reduce((a, r) => a + r.secs, 0), views = rows.reduce((a, r) => a + r.views, 0);
  const D = days(since), by = (list, f) => D.map(d => ({ day: d, v: f(list.filter(x => x.day === d)) })), sum = (l, k) => l.reduce((a, x) => a + x[k], 0);
  const joined = by(rows.map(r => ({ day: new Date(r.created).toISOString().slice(0, 10) })), l => l.length);
  const mn = by(act, l => Math.round(sum(l, "s") / 60)), pkd = by(pk, l => sum(l, "n")), vw = by(act, l => sum(l, "v"));
  const tot = s => s.reduce((a, d) => a + d.v, 0);
  const top = rows.filter(r => r.secs).sort((a, b) => b.secs - a.secs).slice(0, 8).map(r => ({ k: r.name || r.email, v: r.secs, label: mins(r.secs) }));
  const funnel = [["Signed up", rows.length], ["Set up a page", n(r => r.slug)], ["Confirmed email", n(r => r.verified)], ["Sent a packet", n(r => r.packets > 0)]].map(([k, v]) => ({ k, v, label: v + " (" + (rows.length ? Math.round(v / rows.length * 100) : 0) + "%)" }));
  const colors = {}; for (const r of rows) { const k = r.theme || "#328081"; colors[k] = (colors[k] || 0) + 1; }
  const colorList = Object.entries(colors).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => ({ k: k === "#328081" ? "Original teal" : k, v, color: k }));
  const pill = r => `<span class="pill ${r.disabled ? "off" : "on"}">${r.disabled ? "Off" : "On"}</span>`;
  const dot = c => `<svg class="dot" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="6" fill="${esc(c)}"/></svg>`;
  return hidden(page("Admin", `<header class="bar"><span class="mark">Admin</span><nav><span>${esc(who)}</span><form method="post" action="?out=1"><button class="link">Sign out</button></form></nav></header>
<main class="hq"><h1>Overview</h1><div class="kpis">${kpi("Accounts", rows.length, "#2f7a7b")}${kpi("Pages set up", n(r => r.slug), "#3b6fb6")}${kpi("Time on the site", mins(secs), "#c98a1b")}${kpi("Client page views", views, "#7a5bb5")}${kpi("Email confirmed", n(r => r.verified), "#2f7a7b")}${kpi("Packets sent", sent, "#c2543d")}</div>
<div class="charts">${area("New accounts", joined, "#2f7a7b", "", tot(joined))}${area("Time on the site (minutes)", mn, "#c98a1b", " min", tot(mn) + " min")}${area("Packets sent", pkd, "#c2543d", "", tot(pkd))}${area("Client page views", vw, "#7a5bb5", "", tot(vw))}
${hbars("Agents by time on the site", top, "#c98a1b", "Most active first")}${hbars("How far agents get", funnel, "#3b6fb6", "Share of everyone who signed up")}${donut("Page colors", colorList)}</div>
${attention.length ? `<section class="card attn"><h2>Needs attention <span class="pill off">${attention.length}</span></h2><ul>${attention.slice(0, 12).map(x => `<li><a href="?agent=${x.r.id}">${esc(x.r.name || x.r.email)}</a> <span>${esc(x.why.join(". "))}</span></li>`).join("")}</ul>${attention.length > 12 ? `<p class="hint">and ${attention.length - 12} more. Use the "Needs attention" filter below.</p>` : ""}</section>` : ""}
${failed ? `<p class="note warn">${failed} packet email${failed === 1 ? "" : "s"} failed to send in the last 24 hours (counted since the site last restarted).</p>` : ""}
<h2 class="sect">All agents <span class="hint">${list.length} shown</span></h2>
<form class="filters" method="get"><input name="q" value="${esc(term)}" placeholder="Search name, email, brokerage" aria-label="Search"><select name="f" aria-label="Filter">${[["", "Everyone"], ["attention", "Needs attention"], ["unconfirmed", "Email not confirmed"], ["nopage", "No page set up"], ["nopackets", "Never sent a packet"], ["off", "Turned off"]].map(([v, l]) => `<option value="${v}"${v === filter ? " selected" : ""}>${l}</option>`).join("")}</select><input type="hidden" name="sort" value="${esc(sort)}"><input type="hidden" name="dir" value="${esc(dir)}"><button class="btn small">Apply</button><a class="btn small alt" href="?q=${encodeURIComponent(term)}&f=${esc(filter)}&csv=1">Download spreadsheet</a></form>
<div class="card table"><table><thead><tr>${[["name", "Name"], ["email", "Email"], ["brokerage", "Brokerage"], [0, "Page"], [0, "Color"], [0, "Photo"], [0, "Logo"], [0, "Email confirmed"], ["time", "Time used"], ["views", "Client views"], ["packets", "Packets sent"], ["active", "Last active"], ["created", "Joined"], [0, "Status"]].map(([k, l]) => k ? `<th><a class="sortlink" href="?q=${encodeURIComponent(term)}&f=${esc(filter)}&sort=${k}&dir=${sort === k && dir === "desc" ? "asc" : "desc"}">${l}${sort === k ? (dir === "desc" ? " ▼" : " ▲") : ""}</a></th>` : `<th>${l}</th>`).join("")}</tr></thead><tbody>${list.map(r => `<tr><td><a href="?agent=${r.id}">${esc(r.name || "(not set up)")}</a></td><td>${esc(r.email)}</td><td>${esc(r.brokerage)}</td><td>${r.slug ? `<a href="/a/${esc(r.slug)}">${esc(r.slug)}</a>` : ""}</td><td>${r.theme ? dot(r.theme) + " " + esc(r.theme) : "Original"}</td><td>${r.photo ? "Yes" : "No"}</td><td>${r.logo ? "Yes" : "No"}</td><td>${r.verified ? "Yes" : "No"}</td><td>${mins(r.secs)}</td><td>${r.views}</td><td>${r.packets || 0}</td><td>${r.active}</td><td>${day(r.created)}</td><td>${pill(r)}</td></tr>`).join("")}${list.length ? "" : '<tr><td colspan="14">No one matches.</td></tr>'}</tbody></table></div></main>`, { bare: true }));
};

export const hqAgent = ({ r, who, since, act, pk, done }) => {
  const D = days(since), by = (l, f) => D.map(d => ({ day: d, v: f(l.filter(x => x.day === d)) })), sum = (l, k) => l.reduce((a, x) => a + x[k], 0);
  const mn = by(act, l => Math.round(sum(l, "s") / 60)), pkd = by(pk, l => sum(l, "n")), vw = by(act, l => sum(l, "v"));
  const form = (act, label, cls = "btn small alt") => `<form method="post"><input type="hidden" name="id" value="${r.id}"><button class="${cls}" name="do" value="${act}">${label}</button></form>`;
  const row = (k, v) => `<tr><th>${k}</th><td>${v}</td></tr>`;
  return hidden(page("Admin", `<header class="bar"><span class="mark">Admin</span><nav><span>${esc(who)}</span><form method="post" action="?out=1"><button class="link">Sign out</button></form></nav></header>
<main class="hq"><p><a href="?">&larr; All agents</a></p><h1>${esc(r.name || r.email)} <span class="pill ${r.disabled ? "off" : "on"}">${r.disabled ? "Off" : "On"}</span></h1>${done ? `<p class="note" role="status">${esc(done)}</p>` : ""}
<div class="charts"><section class="card"><h2>Details</h2><table class="kv"><tbody>${row("Email", esc(r.email))}${row("Email confirmed", r.verified ? "Yes" : "No")}${row("Brokerage", esc(r.brokerage))}${row("Title", esc(r.title))}${row("Phone", esc(r.phone))}${row("License", esc(r.license))}${row("Website", esc(r.website))}${row("Page", r.slug ? `<a href="/a/${esc(r.slug)}">${esc(r.slug)}</a>` : "Not set up")}${row("Color", r.theme ? esc(r.theme) : "Original")}${row("Photo / logo", (r.photo ? "Yes" : "No") + " / " + (r.logo ? "Yes" : "No"))}${row("Time used", mins(r.secs))}${row("Client views", r.views)}${row("Packets sent", r.packets || 0)}${row("Last sent", day(r.last_sent))}${row("Last active", r.active)}${row("Joined", day(r.created))}</tbody></table></section>
<section class="card"><h2>Actions</h2><div class="actions">${form("toggle", r.disabled ? "Turn account on" : "Turn account off", r.disabled ? "btn small" : "btn small alt")}${form("reset", "Send password reset email")}${r.verified ? "" : form("verify", "Resend confirmation email")}</div><p class="hint">Emails go to the agent at ${esc(r.email)}.</p>
<form method="post" class="notes"><input type="hidden" name="id" value="${r.id}"><label><span>Notes (only you and Alan see these)</span><textarea name="note" rows="5" maxlength="2000">${esc(r.notes)}</textarea></label><button class="btn small" name="do" value="note">Save note</button></form></section>
${area("Time on the site (minutes)", mn, "#c98a1b", " min", mn.reduce((a, d) => a + d.v, 0) + " min")}${area("Client page views", vw, "#7a5bb5", "", vw.reduce((a, d) => a + d.v, 0))}${area("Packets sent", pkd, "#c2543d", "", pkd.reduce((a, d) => a + d.v, 0))}</div></main>`, { bare: true }));
};
