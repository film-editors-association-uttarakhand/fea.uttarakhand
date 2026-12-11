// pwa.js — PC & Mobile PWA Installer + Desktop App Window Helper
(function () {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredPrompt = null;

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function isDesktopView() {
    return window.innerWidth >= 981;
  }

  function showDesktopInstallTip() {
    const existing = document.getElementById("fea-pc-install-tip");
    if (existing) {
      existing.remove();
      return;
    }
    const tip = document.createElement("div");
    tip.id = "fea-pc-install-tip";
    tip.style.cssText = [
      "position:fixed",
      "right:22px",
      "bottom:78px",
      "z-index:2200",
      "width:min(360px,calc(100vw - 32px))",
      "background:#ffffff",
      "color:#0f172a",
      "border:2px solid #0d3b4c",
      "border-top:4px solid #c59b27",
      "border-radius:14px",
      "padding:16px 18px",
      "box-shadow:0 20px 48px rgba(0,0,0,0.65)",
      "font-family:'Inter',sans-serif",
      "font-size:0.8rem",
      "line-height:1.5"
    ].join(";");

    tip.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
        <strong style="font-family:'Cinzel',Georgia,serif;color:#0d3b4c;font-size:0.9rem;">Install FEA PC App</strong>
        <button type="button" id="fea-close-pc-tip" style="background:#f1f5f9;border:1px solid #cbd5e1;color:#0f172a;border-radius:6px;padding:2px 8px;font-weight:800;cursor:pointer;">✕</button>
      </div>
      <p style="margin:0 0 8px;color:#334155;">Open this site over <strong>HTTPS</strong> or <strong>localhost</strong>, then click the browser's <strong>Install / Cast / Add to Desktop</strong> icon in the address bar (or Chrome menu <strong>⋮ → Cast, save, and share → Install FEA UK</strong>) to run it as a standalone PC window.</p>
      <div style="font-size:0.72rem;color:#8a6510;font-weight:700;">Shortcut: Alt + Shift + P for quick PC App guide</div>
    `;

    document.body.appendChild(tip);
    document.getElementById("fea-close-pc-tip")?.addEventListener("click", () => tip.remove());
  }

  function mountInstallButton() {
    if (isStandalone()) return;
    if (document.getElementById("fea-pwa-install-pill")) return;

    const btn = document.createElement("button");
    btn.id = "fea-pwa-install-pill";
    btn.type = "button";
    btn.innerHTML = isDesktopView() ? "💻 Install PC App" : "📲 Install FEA App";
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
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        deferredPrompt = null;
        if (choice && choice.outcome === "accepted") {
          btn.remove();
        }
      } else {
        showDesktopInstallTip();
      }
    });

    document.body.appendChild(btn);
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    mountInstallButton();
  });

  window.addEventListener("DOMContentLoaded", () => {
    mountInstallButton();
  });

  window.addEventListener("resize", () => {
    const btn = document.getElementById("fea-pwa-install-pill");
    if (btn) {
      btn.innerHTML = isDesktopView() ? "💻 Install PC App" : "📲 Install FEA App";
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && (e.key === "P" || e.key === "p")) {
      showDesktopInstallTip();
    }
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    document.getElementById("fea-pwa-install-pill")?.remove();
    document.getElementById("fea-pc-install-tip")?.remove();
  });
})();
