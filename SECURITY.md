# Security notes for Appraisal Prep

## Built into the code
- The mailer accepts requests only from sites in ALLOWED_ORIGINS.
- Only the client's email comes from the form. The agent, Alan and every other recipient come from the mailer's own settings.
- Limits per hour: 5 per email and network address, 10 per network address, 3 to any one recipient, 150 in total. The counts live in memory and reset when the service restarts.
- Bot checks: a hidden field and a 3 second minimum before a send. A send that fails either check is dropped without an error.
- Size limits on the request and the PDF. The PDF must start with %PDF. Names and email addresses are cleaned and checked, and HTML is escaped in the email.
- The mailer never logs names, emails or PDFs. Replies are marked no-store and nosniff.

## Headers to paste into the Render static site (Settings > Headers, path /*)
- Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; connect-src 'self' https://appraisal-prep-mailer.onrender.com; frame-src blob:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
- X-Content-Type-Options: nosniff
- Referrer-Policy: no-referrer
- Permissions-Policy: camera=(), microphone=(), geolocation=()
- Strict-Transport-Security: max-age=31536000
Test the page after adding them. The PDF preview uses a frame, so frame-src blob: matters. The Lofty embed runs inside the Lofty site, so those rules do not apply to it.

## Checklist for the owner
1. Rotate the Resend key. Create a Sending-access key limited to your domain, put it in RESEND_API_KEY on the mailer, then delete the old key.
2. Check ALLOWED_ORIGINS on the mailer lists only real tool addresses.
3. Add each agent's key in AGENTS. Remove an agent's key to turn them off.
4. Add the Summit DNS records (SPF, DKIM, and a DMARC policy) so mail comes from the Summit domain.
5. Turn on two-step sign-in for GitHub, Render, Resend and the email account that receives the Bcc.
6. Limit who can push to the GitHub main branch, since a push deploys to the live site.
7. Send the Bcc copies to one mailbox only, with no automatic forwarding.
8. Decide how long copies are kept and put it in the privacy policy.
9. Have an attorney review the privacy policy, the report disclaimer and the RESPA question.
10. Turn on Resend and Render alerts for failed sends and unusual volume.
11. Optional: add Cloudflare Turnstile for a stronger bot check. It needs a free site key.
12. Optional: move the mailer off the free Render plan so it does not cold start.
