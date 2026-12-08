// Shrinks pictures in the browser before upload, and handles the copy buttons.
(function () {
  document.querySelectorAll(".pic").forEach(function (box) {
    var file = box.querySelector("input[type=file]"), out = box.querySelector("input[type=hidden]"), img = box.querySelector("img");
    file.addEventListener("change", function () {
      var f = file.files[0];
      if (!f) return;
      var url = URL.createObjectURL(f), src = new Image();
      src.onload = function () {
        var logo = box.dataset.kind === "logo", c = document.createElement("canvas"), g = c.getContext("2d");
        // Photo: centered square. Logo: keeps its own shape, so a wide logo is not shrunk inside a box.
        c.width = logo ? 600 : 480; c.height = logo ? Math.max(120, Math.min(400, Math.round(600 * src.height / src.width))) : 480;
        var s = (logo ? Math.min : Math.max)(c.width / src.width, c.height / src.height);
        g.drawImage(src, (c.width - src.width * s) / 2, (c.height - src.height * s) / 2, src.width * s, src.height * s);
        out.value = logo ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.86);
        img.src = out.value; img.hidden = false;
        URL.revokeObjectURL(url);
      };
      src.onerror = function () { file.value = ""; alert("That file could not be read. Use a JPG or PNG."); };
      src.src = url;
    });
  });
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.parentNode.querySelector("input,textarea");
      t.select();
      (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).catch(function () { document.execCommand("copy"); });
      b.textContent = "Copied";
      setTimeout(function () { b.textContent = "Copy"; }, 2000);
    });
  });
})();
