// One line for an agent's website or Lofty: shows their page in a frame that grows to fit.
(function () {
  var me = document.currentScript;
  var slug = (me.getAttribute("data-agent") || "").replace(/[^a-z0-9-]/g, "");
  var origin = new URL(me.src).origin;
  var f = document.createElement("iframe");
  f.src = origin + "/a/" + slug;
  f.title = "Appraisal Prep";
  f.setAttribute("allow", "clipboard-write; web-share");
  f.style.cssText = "width:100%;border:0;display:block;min-height:900px";
  me.parentNode.insertBefore(f, me);
  window.addEventListener("message", function (e) {
    if (e.origin === origin && e.source === f.contentWindow && e.data && e.data.type === "lrg-appraisal-height") f.style.height = Math.max(600, Math.ceil(e.data.height)) + "px";
  });
})();
