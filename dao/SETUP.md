# Appraisal Prep: setup for Dao

## Put the files online (once)
Upload everything in the `host` folder to one web address you control. Ask your web person to:
- serve it over https
- allow other sites to load the files (`Access-Control-Allow-Origin: *`). The `_headers` file does this on Netlify and Cloudflare Pages.

Anyone with the address can read `agents.json`, so put only business contact details in it.

## Add it to your Lofty template (once)
1. Open your company template and add a page called Appraisal Prep.
2. Add an Embed block.
3. Paste all of `lofty-snippet-locked.html` into it. Nothing in it needs to change.
4. Publish, then open the page on your own site and on one agent's site.

If the block stays empty, Lofty or your host is blocking the locked version. Try `lofty-snippet-no-hash.html` and tell Alan.

## Add, change or turn off an agent
1. Open `roster-editor.html` on your computer.
2. Choose your current `agents.json`.
3. Add the agent, or untick **Turned on**.
4. Press **Save agents.json** and upload it over the old file.

The change takes effect in about a minute. An agent who is turned off sees "This tool is not available."

## If an agent's site cannot take the block
Link a button to your hosted page with the agent's short name at the end:
`https://your-address/index.html?agent=jane-doe`

## If something shows "This tool is not available"
Check that the agent is in the list and turned on, and that their site address is spelled correctly. If both are right, send Alan the page address.
