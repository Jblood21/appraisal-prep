// Shrinks pictures in the browser before upload, and handles the copy buttons.
(function () {
  if (document.querySelector('header.bar form[action="/logout"]')) {
    var beat = function () { if (!document.hidden && navigator.sendBeacon) navigator.sendBeacon("/ping", ""); };
    setInterval(beat, 30000); beat();
  }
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
  // Color wheel: the angle picks the hue, the distance from the middle picks how strong it is.
  document.querySelectorAll(".colors").forEach(function (box) {
    var wheel = box.querySelector(".wheel"), dot = wheel.querySelector("span"), shade = box.querySelector("input[type=range]"),
      input = box.querySelector("input[type=color]"), sample = box.querySelector(".sample"), reset = box.querySelector("[data-reset]"), h = 0, s = 0;
    [wheel, shade.parentNode, sample, reset].forEach(function (e) { e.hidden = false; });
    function hex(hue, sat, val) {
      return "#" + [5, 3, 1].map(function (n) { var k = (n + hue / 60) % 6; return Math.round(255 * val * (1 - sat * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, "0"); }).join("");
    }
    function paint() {
      var r = h * Math.PI / 180;
      dot.style.left = 50 + 50 * s * Math.sin(r) + "%"; dot.style.top = 50 - 50 * s * Math.cos(r) + "%";
      dot.style.background = sample.style.background = input.value;
    }
    function read() {
      var c = [1, 3, 5].map(function (i) { return parseInt(input.value.slice(i, i + 2), 16) / 255; }), max = Math.max.apply(null, c), d = max - Math.min.apply(null, c);
      h = !d ? 0 : 60 * (max === c[0] ? ((c[1] - c[2]) / d + 6) % 6 : max === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4);
      s = max ? d / max : 0; shade.value = Math.round(max * 100); paint();
    }
    function pick(e) {
      var b = wheel.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2;
      h = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360; s = Math.min(1, Math.hypot(x, y) / (b.width / 2));
      input.value = hex(h, s, shade.value / 100); paint();
    }
    wheel.addEventListener("pointerdown", function (e) { wheel.setPointerCapture(e.pointerId); pick(e); });
    wheel.addEventListener("pointermove", function (e) { if (wheel.hasPointerCapture(e.pointerId)) pick(e); });
    shade.addEventListener("input", function () { input.value = hex(h, s, shade.value / 100); paint(); });
    input.addEventListener("input", read);
    reset.addEventListener("click", function () { input.value = box.dataset.default; read(); });
    read();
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
