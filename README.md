# Appraisal Prep

## Accounts site (`app/`)
Agents sign up, add their details and photo, and get their own link at `/a/<name>`. `npm run build:app` then `npm run start:app`.
Settings: `DATABASE_URL` (without it accounts are erased on restart), `RESEND_API_KEY`, `FROM_ADDRESS`, `ADMIN_EMAILS` (owner, approves new agents and can turn accounts off; a new page is public only after approval), `BASE_URL` (set when a custom domain is attached), `FINANCE_TO`, `FINANCE_REPLY_TO`, `PACKET_BCC`, `SUMMIT`.

One source (`src/`), one build, a locked widget and its mailer.

```
npm install
npm test        # mailer tests, browser tests, then a release build
npm run build   # dist/host (upload these), dist/snippets (paste into Lofty)
```

`npm test` needs Chrome and `pdftotext`. Sample PDFs for two test agents land in `.testbuild/pdf/`.

## Try it on this computer
`npm run preview`, then open http://localhost:8787/?agent=dao-ly&demo=1. No email is sent.

## Give it to someone new
Add them in `dao/roster-editor.html` with their site address, upload `agents.json` (with `ROSTER_URL` set), and send them `dist/snippets/website-snippet.html`.

## Before a release
1. Set `hostUrl` in `build.config.json` to Dao's file address.
2. Raise `version` in `package.json` for every change. Hosted files keep their old name, so the old snippet keeps working until Dao swaps it.

## Going live on Render (needs the owner's approval)
The static site publishes `public/`, which `npm run build` fills. Commit it with the source.
1. Static site, Settings > Headers: path `/*`, name `Access-Control-Allow-Origin`, value `*`.
2. Mailer, Environment: add `ROSTER_URL` = `https://appraisal-prep.onrender.com/agents.json`.
3. Merge `secure-widget` into `main`. Both services redeploy. Expect a minute or two where the tool says it is not available.
4. Open https://appraisal-prep.onrender.com and check that it shows Dao.

To change who has access, edit `roster/agents.json` (or save over it with `dao/roster-editor.html`), run `npm run build`, commit and push.

## Other hosts
1. Mailer: deploy `mailer/`. On Render set `ALLOWED_ORIGINS` (agent sites, or `https://*.yourdomain.com`, plus the file host) and either `ROSTER_URL` (the hosted `agents.json`) or `AGENTS`.
2. Files: upload `dist/host`.
3. Lofty: Dao pastes `dist/snippets/lofty-snippet-locked.html`. Guide: `dao/SETUP.md`.

The widget asks the mailer who the agent is before it shows anything. If the mailer is down or asleep, the widget waits, then says it is not available.

## Finding what Lofty exposes
Put `dist/snippets/lofty-probe.html` in an Embed block on one agent site and copy the text box. If the merge field line shows real values, add `agentEmail:"#agent_email#"` to the snippet's settings object.
