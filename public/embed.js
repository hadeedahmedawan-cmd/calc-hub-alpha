(function () {
  "use strict";

  var ORIGIN = "https://calc-hub.xyz";
  var INIT_ATTR = "data-calchub-ready";

  function mountWidgets() {
    var nodes = document.querySelectorAll("[data-calchub-tool]");
    nodes.forEach(function (host, index) {
      if (host.getAttribute(INIT_ATTR)) return;
      host.setAttribute(INIT_ATTR, "1");

      var slug = (host.getAttribute("data-calchub-tool") || "")
        .replace(/^\/+/, "")
        .replace(/^calc\//, "");
      if (!slug) return;

      var theme = host.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var wid = "calchub-" + index + "-" + Math.random().toString(36).slice(2, 7);

      var existingAttribution = host.querySelector(".calchub-credit");

      var box = document.createElement("div");
      box.style.cssText =
        "width:100%;max-width:100%;border:1px solid " +
        (theme === "dark" ? "#1e293b" : "#e2e8f0") +
        ";border-radius:12px;overflow:hidden;background:" +
        (theme === "dark" ? "#0f172a" : "#ffffff") +
        ";box-shadow:0 1px 3px rgba(0,0,0,0.06);";

      var iframe = document.createElement("iframe");
      iframe.id = wid;
      iframe.title = "CalcHub Calculator";
      iframe.loading = "lazy";
      iframe.src =
        ORIGIN +
        "/embed/" +
        encodeURIComponent(slug) +
        "?theme=" +
        encodeURIComponent(theme) +
        "&wid=" +
        encodeURIComponent(wid);
      iframe.style.cssText = "width:100%;height:420px;border:0;display:block;";
      iframe.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms");

      box.appendChild(iframe);

      if (existingAttribution) {
        existingAttribution.style.cssText =
          "margin:0;padding:8px 14px;font-size:12px;line-height:1.4;text-align:right;font-family:system-ui,-apple-system,sans-serif;border-top:1px solid " +
          (theme === "dark"
            ? "#1e293b;background:#0b1120;color:#94a3b8"
            : "#e2e8f0;background:#f8fafc;color:#64748b") +
          ";";
        var link = existingAttribution.querySelector("a");
        if (link) {
          link.style.cssText = "color:inherit;font-weight:600;text-decoration:none;";
        }
        box.appendChild(existingAttribution);
      }

      host.innerHTML = "";
      host.appendChild(box);
    });
  }

  window.addEventListener("message", function (event) {
    if (event.origin !== ORIGIN) return;
    if (!event.data || event.data.type !== "CALCHUB_EMBED_HEIGHT") return;

    var frame = document.getElementById(event.data.wid);
    if (frame && typeof event.data.height === "number") {
      frame.style.height = Math.max(260, Math.min(event.data.height, 2200)) + "px";
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountWidgets);
  } else {
    mountWidgets();
  }
})();
