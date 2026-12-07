/* Appraisal Prep probe. Put it in a Lofty Embed block, open the page, copy the box. It sends nothing anywhere. */
(function () {
  var me = document.currentScript;
  function run() {
    var out = [], seen = [], root = null;
    try { root = typeof siteAppVm !== "undefined" ? siteAppVm : window.siteAppVm; } catch (e) {}
    var want = /agent|owner|member|user|phone|mail|licen|photo|avatar|name|domain/i;
    var skip = /token|password|secret|cookie|session|auth|key$/i;
    function walk(o, path, depth) {
      if (!o || typeof o !== "object" || depth > 4 || seen.indexOf(o) >= 0 || out.length > 300) return;
      seen.push(o);
      var keys; try { keys = Object.keys(o); } catch (e) { return; }
      keys.forEach(function (k) {
        if (/^(_|\$(?!data|root|options|store|attrs|props))/.test(k) || skip.test(k)) return;
        var v; try { v = o[k]; } catch (e) { return; }
        var p = path + "." + k;
        if (v && typeof v === "object") walk(v, p, depth + 1);
        else if ((typeof v === "string" || typeof v === "number") && v !== "" && (want.test(p) || /@/.test(v))) out.push(p + " = " + String(v).slice(0, 80));
      });
    }
    if (root) {
      out.push("siteAppVm keys: " + Object.keys(root.$data || root).join(", "));
      walk(root.$data || root, "siteAppVm", 0);
      if (root.$store) walk(root.$store.state, "siteAppVm.$store.state", 0);
    } else out.push("siteAppVm was not found on this page.");
    out.push("page host: " + location.hostname);
    out.push("merge field test: #agent_name# | #agent_email# | #agent_phone#");
    console.log(out.join("\n"));
    var box = document.createElement("textarea");
    box.readOnly = true; box.value = out.join("\n");
    box.style.cssText = "width:100%;height:320px;font:12px monospace";
    if (me && me.parentNode && me.parentNode !== document.head) me.parentNode.insertBefore(box, me.nextSibling);
    else document.body.appendChild(box);
  }
  setTimeout(run, 2000);
})();
