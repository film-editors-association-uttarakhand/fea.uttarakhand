// pwa.js — Registers Service Worker & provides Install App prompt
(function () {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredPrompt = null;

  function createInstallBanner() {
    if (document.getElementById("fea-pwa-install-pill")) return;
    const btn = document.createElement("button");
    btn.id = "fea-pwa-install-pill";
    btn.type = "button";
    btn.innerHTML = "📲 Install FEA App";
    btn.style.cssText = [
      "position:fixed",
      "left:18px",
      "bottom:22px",
      "z-index:1600",
      "background:linear-gradient(135deg,#0d3b4c 0%,#092631 100%)",
      "color:#f6e27a",
      "border:1.5px solid #c59b27",
      "border-radius:999px",
      "padding:10px 16px",
      "font-size:0.74rem",
      "font-weight:800",
      "letter-spacing:0.8px",
      "text-transform:uppercase",
      "cursor:pointer",
      "box-shadow:0 12px 28px rgba(0,0,0,0.55)"
    ].join(";");

    btn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      btn.remove();
    });

    document.body.appendChild(btn);
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    createInstallBanner();
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    document.getElementById("fea-pwa-install-pill")?.remove();
  });
})();
