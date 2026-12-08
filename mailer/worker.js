// Appraisal Prep mailer. A Cloudflare Worker that receives a PDF from the tool and sends it with Resend.
// The Resend key lives here as a secret. It never goes in the browser file.
//
// Secrets (wrangler secret put):  RESEND_API_KEY
// Vars (wrangler.toml):           ALLOWED_ORIGINS, FROM_ADDRESS, FINANCE_TO, FINANCE_REPLY_TO, PACKET_BCC,
//                                 ROSTER_URL (hosted agents.json) or AGENTS (JSON), SUMMIT (JSON), PRIVACY_URL
// Optional KV binding:            RATE   (turns on the per-person send limit)
//
// Two kinds of message:
//   financing  To the client when they gave an email, copied to Alan and Dillan. Summit branding. Replies go to Alan and Dillan.
//   appraisal  To the client, copied to the agent, blind copied to Alan. Agent branding only. Replies go to the agent.
// Recipients other than the client come from this Worker's settings. The request can never name them.

const MAX_BODY = 4_500_000;     // bytes of JSON
const MAX_PDF = 3_000_000;      // bytes of PDF after decoding
const cut = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const okEmail = s => /^[^@\s,;<>"]+@[^@\s,;<>"]+\.[^@\s,;<>"]+$/.test(s) && s.length <= 120;
const list = s => String(s || "").split(",").map(x => x.trim()).filter(Boolean);
const json = (obj, status, cors) => new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

// Send limits that work without a Cloudflare KV binding. They live in memory, so a restart resets them,
// which is fine for a small host. Each rule is: how many sends are allowed in an hour.
const HITS = new Map();
function over(key, max, now) {
  const arr = (HITS.get(key) || []).filter(t => now - t < 3_600_000);
  if (arr.length >= max) { HITS.set(key, arr); return true; }
  arr.push(now); HITS.set(key, arr);
  if (HITS.size > 5000) for (const [k, v] of HITS) if (!v.length || now - v[v.length - 1] > 3_600_000) HITS.delete(k);
  return false;
}
const clientIp = req => req.headers.get("CF-Connecting-IP") || (req.headers.get("X-Forwarded-For") || "").split(",").map(x => x.trim()).filter(Boolean).pop() || "unknown";
// "https://x.com" is exact. "https://*.x.com" allows one subdomain level under x.com.
const originOk = (origin, rules) => rules.some(r => {
  if (!r.includes("*.")) return r === origin;
  const [scheme, base] = r.split("*.");
  return origin.startsWith(scheme) && origin.endsWith("." + base) && /^[a-z0-9-]+$/.test(origin.slice(scheme.length, -(base.length + 1)));
});

// A site listed for an agent in the roster is approved too, so adding a person is one edit. https only.
const listed = (agents, origin) => origin.startsWith("https://") && Object.entries(agents).some(([k, a]) => k !== "default" && (a.sites || []).some(s => hostOf(s) === hostOf(origin)));

// The roster is the hosted agents.json when ROSTER_URL is set, otherwise AGENTS. Cached for one minute.
// If a refresh fails, the last good copy stays in use. With no good copy, nobody is allowed.
let cache = { url: "", at: 0, data: null };
async function roster(env) {
  if (!env.ROSTER_URL) return parse(env.AGENTS, {});
  const now = Date.now();
  if (cache.url !== env.ROSTER_URL) cache = { url: env.ROSTER_URL, at: 0, data: null };
  if (now - cache.at < 60_000) return cache.data || {};
  cache.at = now;
  try {
    const r = await fetch(env.ROSTER_URL, { cache: "no-store" });
    const d = r.ok ? await r.json() : null;
    if (d && typeof d === "object") cache.data = d;
  } catch { /* keep the last good copy */ }
  return cache.data || {};
}
const entry = (agents, key) => key && key !== "default" && Object.hasOwn(agents, key) ? agents[key] : null;
const hostOf = s => { try { return new URL(s.includes("://") ? s : "https://" + s).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; } };
// The agent whose site this is: a listed site address, or a first label that spells the agent key (janedoe.x.com).
function bySite(agents, origin) {
  const host = hostOf(origin), label = host.split(".").length > 2 ? host.split(".")[0] : "";
  const keys = Object.keys(agents).filter(k => k !== "default");
  return keys.find(k => (agents[k].sites || []).some(s => hostOf(s) === host)) || keys.find(k => label && k.replace(/-/g, "") === label.replace(/-/g, "")) || "";
}
// Order: Lofty merge field email, site address, key in the snippet, key in the link.
function identify(agents, origin, b) {
  const mail = cut(b.agentEmail, 120).toLowerCase();
  const byMail = okEmail(mail) ? Object.keys(agents).find(k => k !== "default" && String(agents[k].email || "").toLowerCase() === mail) : "";
  const key = byMail || bySite(agents, origin) || cut(b.agentKey, 40) || cut(b.linkKey, 40);
  const a = entry(agents, key);
  return a && a.active !== false ? { key, a } : null;
}
const longDate = d => d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "America/Denver" });
const parse = (s, fallback) => { try { return s ? JSON.parse(s) : fallback; } catch { return fallback; } };

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const allowed = list(env.ALLOWED_ORIGINS);
    const ok = originOk(origin, allowed) || listed(await roster(env), origin);
    const cors = { "Access-Control-Allow-Origin": ok ? origin : "null", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method !== "POST" || !ok) return new Response("Not allowed", { status: 403, headers: cors });

    const raw = await req.text();
    if (raw.length > MAX_BODY) return json({ ok: false, error: "too_large" }, 413, cors);
    let b; try { b = JSON.parse(raw); } catch { return json({ ok: false, error: "bad_json" }, 400, cors); }
    if (b.type === "check") {
      const hit = identify(await roster(env), origin, b);
      if (!hit) return json({ ok: false, error: "not_available" }, 403, cors);
      const { name, title, brokerage, phone, email, license, website, photo, uiLogo, pdfLogo, pdfPhoto, theme } = hit.a;
      return json({ ok: true, agent: { key: hit.key, name, title, brokerage, phone, email, license, website, photo, uiLogo, pdfLogo, pdfPhoto, theme } }, 200, cors);
    }
    if (b.type !== "financing" && b.type !== "appraisal") return json({ ok: false, error: "bad_type" }, 400, cors);
    if (!b.consent || b.consent.contact !== true) return json({ ok: false, error: "consent_required" }, 400, cors);

    // The PDF: base64, must decode to a real PDF, and stay small.
    const pdfB64 = String(b.pdf || "").replace(/^data:application\/pdf[^,]*,/, "");
    if (!/^[A-Za-z0-9+/=]+$/.test(pdfB64) || pdfB64.length * 0.75 > MAX_PDF) return json({ ok: false, error: "bad_pdf" }, 400, cors);
    if (atob(pdfB64.slice(0, 8)).slice(0, 4) !== "%PDF") return json({ ok: false, error: "bad_pdf" }, 400, cors);
    const filename = cut(b.filename || (b.type === "financing" ? "Financing-request.pdf" : "Appraisal-packet.pdf"), 80).replace(/[^\w.\- ]/g, "_");

    // Documents the seller added. Only real PDF, JPG or PNG, named by us from what the bytes are.
    const files = b.type === "appraisal" && Array.isArray(b.files) ? b.files : [];
    const kinds = { JVBER: ".pdf", "/9j/": ".jpg", iVBOR: ".png" }, extra = [];
    let total = 0;
    for (const f of files) {
      const data = String(f && f.data || ""), kind = Object.keys(kinds).find(k => data.startsWith(k));
      total += data.length;
      if (!kind || files.length > 6 || total > 3_500_000 || !/^[A-Za-z0-9+/=]+$/.test(data)) return json({ ok: false, error: "bad_file" }, 400, cors);
      extra.push({ filename: (cut(f.name, 60).replace(/[^\w.\- ]/g, "_").replace(/\.(pdf|jpe?g|png)$/i, "") || "Document") + kinds[kind], content: data });
    }

    const client = { first: cut(b.firstName || b.clientName, 40), last: cut(b.lastName, 40), email: cut(b.email || b.clientEmail, 120).toLowerCase(), phone: cut(b.phone, 30) };
    if (client.email && !okEmail(client.email)) return json({ ok: false, error: "bad_email" }, 400, cors);
    if (!client.first) return json({ ok: false, error: "missing_name" }, 400, cors);
    if (b.type === "appraisal" && !client.email) return json({ ok: false, error: "missing_email" }, 400, cors);
    if (b.type === "financing" && !client.email && !client.phone) return json({ ok: false, error: "missing_contact" }, 400, cors);

    // Bot checks. A filled hidden field, or a form sent within 3 seconds of the page loading, is dropped quietly.
    if (cut(b.hp, 20) || (Number.isFinite(+b.elapsed) && +b.elapsed < 3000)) return json({ ok: true }, 200, cors);

    // Send limits that work on any host: 5 an hour per address and network, 10 an hour per network,
    // 3 an hour to any one recipient, and 150 an hour in total.
    {
      const ip = clientIp(req), now = Date.now(), who = client.email || client.phone;
      if (over("a:" + ip + ":" + who, 5, now) || over("i:" + ip, 10, now) || (client.email && over("e:" + client.email, 3, now)) || over("all", 150, now)) return json({ ok: false, error: "slow_down" }, 429, cors);
    }

    // Send limit: 5 per hour for the same person and network address, when a KV binding is set.
    if (env.RATE) {
      const ip = req.headers.get("CF-Connecting-IP") || "";
      const key = "r:" + ip + ":" + (client.email || client.phone);
      const n = parseInt(await env.RATE.get(key) || "0", 10);
      if (n >= 5) return json({ ok: false, error: "slow_down" }, 429, cors);
      await env.RATE.put(key, String(n + 1), { expirationTtl: 3600 });
    }

    // Only an agent who is on the roster and turned on can send anything.
    const agents = await roster(env);
    const agent = entry(agents, b.agentKey);
    const site = entry(agents, bySite(agents, origin));
    if (!agent || agent.active === false || (site && site.active === false)) return json({ ok: false, error: "unknown_agent" }, 403, cors);

    const summit = parse(env.SUMMIT, {});
    let msg;
    if (b.type === "financing") {
      const to = list(env.FINANCE_TO);
      if (!to.length) return json({ ok: false, error: "not_configured" }, 500, cors);
      const date = longDate(new Date());
      const ctx = { client, date, summit, privacy: env.PRIVACY_URL || "", goal: cut(b.goalLabel, 60), time: cut(b.timeLabel, 60), source: agent.name };
      msg = {
        from: `Summit Home Loans <${env.FROM_ADDRESS}>`,
        to: client.email ? [client.email] : to,
        cc: client.email ? to : undefined,
        reply_to: list(env.FINANCE_REPLY_TO).length ? list(env.FINANCE_REPLY_TO) : to,
        subject: client.email ? `Your financing request, ${date}` : `New financing request from ${client.first} ${client.last}`.trim(),
        html: financingHtml(ctx, !!client.email), text: financingText(ctx, !!client.email),
        tags: [{ name: "kind", value: "financing" }, { name: "agent", value: String(b.agentKey || "none").replace(/[^\w-]/g, "").slice(0, 40) || "none" }],
      };
    } else {
      const ctx = { client, agent, privacy: env.PRIVACY_URL || "", copiedTo: summit.packetCopyLabel || "" };
      msg = {
        from: `${agent.fromName || agent.name} <${env.FROM_ADDRESS}>`,
        to: [client.email],
        cc: agent.email ? [agent.email] : undefined,
        bcc: list(env.PACKET_BCC).length ? list(env.PACKET_BCC) : undefined,
        reply_to: agent.email ? [agent.email] : undefined,
        subject: `Your appraisal packet from ${agent.name}`,
        html: appraisalHtml(ctx), text: appraisalText(ctx),
        tags: [{ name: "kind", value: "appraisal" }, { name: "agent", value: String(b.agentKey || "default").replace(/[^\w-]/g, "").slice(0, 40) }],
      };
    }
    msg.attachments = [{ filename, content: pdfB64 }, ...extra];

    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json", ...(b.requestId ? { "Idempotency-Key": cut(b.requestId, 64) } : {}) },
      body: JSON.stringify(msg),
    });
    // Log nothing about the person. Return only a status.
    return json({ ok: r.ok }, r.ok ? 200 : 502, cors);
  },
};

/* ---------- shared pieces ---------- */
const btn = (href, label, bg, fg, edge) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-radius:6px;background:${bg};border:1px solid ${edge}"><a href="${esc(href)}" style="display:inline-block;padding:15px 28px;font:600 16px Arial,Helvetica,sans-serif;color:${fg};text-decoration:none">${esc(label)}</a></td></tr></table>`;
const shell = (inner, bg) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"></head><body style="margin:0;padding:0;background:${bg}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${bg}"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff">${inner}</table></td></tr></table></body></html>`;

/* ---------- appraisal packet: agent branding only (LRG look) ---------- */
const APPRAISAL_INTRO = "Your packet is attached as a PDF. It holds the facts you entered about your home and a list of supporting documents you may want to provide.";
const APPRAISAL_STEPS = ["Read the packet and update information that's not correct.", "Locate the suggested supporting documents if possible.", "Send a copy of the packet to your lender when the appraisal is ordered."];
const appraisalFoot = () => "The attached PDF reports information you entered, shared through your agent. It has not been independently verified. It is not an appraisal, inspection, legal advice or an opinion of value, and it is not meant to influence an appraiser\u2019s independent opinion of value. All information should be independently verified.";
const firstOf = c => String(c.first || "").split(/\s+/)[0] || "there";
function appraisalHtml({ client, agent, privacy, copiedTo }) {
  const ink = "#0B1114", teal = /^#[0-9A-F]{6}$/i.test(agent.accent || "") ? agent.accent : "#328081", mute = "#5b6770";
  const first = esc(firstOf(client));
  const steps = APPRAISAL_STEPS;
  const inner = `
<tr><td align="center" style="background:#040709;padding:28px 24px">${agent.logo ? `<img src="${esc(agent.logo)}" width="150" alt="${esc(agent.brokerage || agent.name)}" style="display:block;border:0;height:auto;max-width:150px;color:#FFFAEF;font:14px Arial,sans-serif">` : `<span style="font:300 20px Arial,Helvetica,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#FFFAEF">${esc(agent.brokerage || agent.name)}</span>`}</td></tr>
<tr><td style="padding:40px 40px 8px;font:300 26px/1.25 Arial,Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:${ink}">Your appraisal packet</td></tr>
<tr><td style="padding:12px 40px 0;font:16px/1.6 Arial,Helvetica,sans-serif;color:${ink}"><p style="margin:0 0 12px">Hi ${first},</p>Your packet is attached as a PDF. It holds the facts you entered about your home and a list of the papers to find.</td></tr>
<tr><td style="padding:24px 40px 0;font:600 14px Arial,Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${teal}">What to do next</td></tr>
<tr><td style="padding:8px 40px 0"><table role="presentation" cellpadding="0" cellspacing="0" border="0">${steps.map((t, i) => `<tr><td valign="top" style="padding:6px 14px 6px 0;font:600 16px Arial,sans-serif;color:${teal}">${i + 1}</td><td style="padding:6px 0;font:16px/1.55 Arial,Helvetica,sans-serif;color:${ink}">${esc(t)}</td></tr>`).join("")}</table></td></tr>
<tr><td style="padding:24px 40px 0;font:16px/1.6 Arial,Helvetica,sans-serif;color:${ink}">Please contact me and my team with any questions.</td></tr>
<tr><td style="padding:32px 40px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #D3E0E0"><tr><td style="padding-top:18px;font:16px/1.5 Arial,Helvetica,sans-serif;color:${ink}"><strong>${esc(agent.name)}</strong><br>${esc(agent.title || "")}${agent.title ? "<br>" : ""}${esc(agent.brokerage || "")}<br>${agent.phone ? esc(agent.phone) + "<br>" : ""}${agent.email ? `<a href="mailto:${esc(agent.email)}" style="color:${teal}">${esc(agent.email)}</a>` : ""}</td></tr></table></td></tr>
<tr><td style="padding:28px 40px 36px;font:13px/1.55 Arial,Helvetica,sans-serif;color:${mute}">${esc(appraisalFoot(copiedTo))}${privacy ? ` <a href="${esc(privacy)}" style="color:${mute}">Privacy policy</a>` : ""}</td></tr>`;
  return shell(inner, "#F1F6F6");
}
function appraisalText({ client, agent, privacy, copiedTo }) {
  return [`Hi ${firstOf(client)},`, "", APPRAISAL_INTRO, "", "What to do next", ...APPRAISAL_STEPS.map((t, i) => `${i + 1}. ${t}`), "", "Please contact me and my team with any questions.", "",
    `${agent.name}${agent.title ? ", " + agent.title : ""}`, agent.brokerage || "", [agent.phone, agent.email].filter(Boolean).join(" | "), "",
    appraisalFoot(copiedTo), privacy ? "Privacy policy: " + privacy : ""].filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
}
/* ---------- financing: Summit branding (Georgia and Arial, navy, one lime button) ---------- */
function officerBlock(p) {
  return `<td valign="top" width="50%" style="padding:0 12px 0 0;font:15px/1.5 Arial,Helvetica,sans-serif;color:#1B2733"><span style="font:600 18px Georgia,'Times New Roman',serif;color:#13304B">${esc(p.name)}</span><br>${esc(p.title || "")}<br><span style="color:#5B6770">NMLS #${esc(p.nmls)}</span><br>${esc(p.phone)}<br><a href="mailto:${esc(p.email)}" style="color:#286BB5">${esc(p.email)}</a></td>`;
}
function financingHtml({ client, date, summit, privacy, goal, time, source }, toClient) {
  const people = summit.people || [], first = esc(client.first);
  const rows = [["Planning", goal], ["Thinking of moving", time], ["Phone", client.phone], ["Email", client.email]].filter(r => r[1]);
  const intro = toClient
    ? `<p style="margin:0 0 12px">Hi ${first},</p>Thank you for asking about your financing options. ${esc(people.map(p => p.name).join(" and "))} at ${esc(summit.company || "Summit Home Loans")} have your request and will contact you as requested.`
    : `${esc(client.first)} ${esc(client.last)} sent a financing request${source ? ` from ${esc(source)}’s appraisal page` : ""}. The details are below and in the attached PDF. ${client.email ? "" : "No email was given, so this message went to you only."}`;
  const inner = `
<tr><td style="padding:32px 40px 0"><span style="font:600 22px Georgia,'Times New Roman',serif;color:#13304B">${esc(summit.company || "Summit Home Loans")}</span><span style="font:14px Arial,sans-serif;color:#5B6770"> &nbsp;NMLS #${esc(summit.companyNmls)}</span></td></tr>
<tr><td style="padding:24px 40px 0"><h1 style="margin:0;font:600 30px/1.2 Georgia,'Times New Roman',serif;color:#13304B">${toClient ? "We have your financing request" : "New financing request"}</h1></td></tr>
<tr><td style="padding:16px 40px 0;font:16px/1.6 Arial,Helvetica,sans-serif;color:#1B2733">${intro}</td></tr>
<tr><td style="padding:24px 40px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F0EADF;border-radius:6px"><tr><td style="padding:18px 20px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows.map(r => `<tr><td width="42%" style="padding:4px 0;font:14px Arial,sans-serif;color:#5B6770">${esc(r[0])}</td><td style="padding:4px 0;font:600 15px Arial,sans-serif;color:#13304B">${esc(r[1])}</td></tr>`).join("")}</table></td></tr></table></td></tr>
<tr><td style="padding:28px 40px 0"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>${people.map(officerBlock).join("")}</tr></table></td></tr>
<tr><td style="padding:28px 40px 0"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-radius:6px;background:#C2D939;border:1px solid #94A622"><a href="mailto:${esc(people.map(p => p.email).join(","))}" style="display:inline-block;padding:15px 28px;font:600 16px Arial,Helvetica,sans-serif;color:#1B2733;text-decoration:none">Email ${esc(people.map(p => p.name.split(" ")[0]).join(" and "))}</a></td></tr></table></td></tr>
<tr><td style="padding:32px 40px 36px;font:13px/1.55 Arial,Helvetica,sans-serif;color:#5B6770;border-top:0">${esc(summit.company || "Summit Home Loans")}, NMLS #${esc(summit.companyNmls)}. ${people.map(p => esc(p.name) + ", NMLS #" + esc(p.nmls)).join(". ")}.<br>${esc(summit.address || "")}<br><br>This is not a commitment to lend. A financing check may not require a full loan application, and you do not have to use any lender. Terms and approval depend on your situation. Equal Housing Opportunity.${privacy ? ` <a href="${esc(privacy)}" style="color:#5B6770">Privacy policy</a>` : ""}</td></tr>`;
  return shell(inner, "#FAF7F2");
}
function financingText({ client, summit, privacy, goal, time, source }, toClient) {
  const people = summit.people || [];
  return [`${summit.company || "Summit Home Loans"}  NMLS #${summit.companyNmls}`, "", toClient ? "We have your financing request" : "", "", toClient ? `Hi ${client.first},` : `${client.first} ${client.last} sent a financing request${source ? " from " + source + "'s appraisal page" : ""}.`, "",
    toClient ? `Thank you for asking about your financing options. ${people.map(p => p.name).join(" and ")} at ${summit.company || "Summit Home Loans"} have your request and will contact you as requested.` : "The details are below and in the attached PDF.", "",
    goal ? "Planning: " + goal : "", time ? "Thinking of moving: " + time : "", client.phone ? "Phone: " + client.phone : "", client.email ? "Email: " + client.email : "", "",
    ...people.map(p => `${p.name}, ${p.title}\nNMLS #${p.nmls} | ${p.phone} | ${p.email}`), "",
    `${summit.company || "Summit Home Loans"}, NMLS #${summit.companyNmls}. ${people.map(p => p.name + ", NMLS #" + p.nmls).join(". ")}.`, summit.address || "", "This is not a commitment to lend. A financing check may not require a full loan application, and you do not have to use any lender. Terms and approval depend on your situation. Equal Housing Opportunity.", privacy ? "Privacy policy: " + privacy : ""].filter((x, i, a) => x !== "" || (a[i - 1] !== "" && i > 0)).join("\n");
}
