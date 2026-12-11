// components.js — Shared Header, Footer, About Us Modal & Join FEA Modal
(function () {
    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    function activeClass(page) {
        return currentPage === page ? ' class="active"' : '';
    }
    function utilActiveClass(page) {
        return currentPage === page ? ' fea-util-pill active' : ' fea-util-pill';
    }
    function navActiveClass(page) {
        return currentPage === page ? ' class="active"' : '';
    }


    const mobileTabs = [
        ['index.html', 'Home'],
        ['board.html', 'Council'],
        ['notices.html', 'Notices'],
        ['events.html', 'Events'],
        ['voting.html', 'Voting'],
        ['certifications.html', 'Certs'],
        ['verify.html', 'Verify'],
        ['charter.html', 'Charter'],
        ['id-generator.html', 'ID Gen'],
        ['admin.html', 'Admin']
    ];
    const mobileStripHTML = '<div class="fea-mobile-nav-strip" aria-label="Quick Mobile Navigation">' +
        mobileTabs.map(([href, label]) => '<a href="' + href + '"' + (currentPage === href ? ' class="active"' : '') + '>' + label + '</a>').join('') +
        '</div>';

    const headerHTML = `
<header>
<a href="index.html" class="logo-link">
        <img src="1000021500-modified.png" onerror="if(!this.dataset.triedJpg){this.dataset.triedJpg='1';this.src='1000021500-modified.jpg';}" alt="FEA Logo" class="header-logo-img">
        <div class="logo">FEA <span>Uttarakhand</span></div>
    </a>
    <div class="menu-toggle" id="mobile-menu">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
    </div>
    ${mobileStripHTML}
    <nav class="nav-container">
        <ul class="nav-links">
            <li><a href="index.html"${navActiveClass('index.html')}>Home</a></li>
            <li><a href="#" class="about-trigger" data-type="about">About Us</a></li>
            <li><a href="board.html"${navActiveClass('board.html')}>Executive Council</a></li>
            <li><a href="notices.html"${navActiveClass('notices.html')}>Notices</a></li>
            <li><a href="events.html"${navActiveClass('events.html')}>Events</a></li>
            <li><a href="voting.html"${navActiveClass('voting.html')}>Voting 2026</a></li>
            <li><a href="certifications.html"${navActiveClass('certifications.html')}>Certifications</a></li>
            <li><a href="verify.html"${navActiveClass('verify.html')}>Verify ID</a></li>
            <li><a href="id-generator.html"${navActiveClass('id-generator.html')}>ID Generator</a></li>
            <li><a href="charter.html"${navActiveClass('charter.html')}>Rules &amp; Charter</a></li>
            <li><a href="admin.html"${navActiveClass('admin.html')}>Admin Portal</a></li>
        </ul>
    </nav>
</header>`;

    const modalsHTML = `
<!-- About Us Modal -->
<div id="about-modal" class="modal-overlay">
    <div class="modal-content" style="text-align: center;">
        <span class="close-btn" id="close-about-modal">×</span>
        <div class="modal-header">
            <h2 id="about-modal-title">Title</h2>
            <div class="divider" style="margin-bottom: 20px;"></div>
        </div>
        <div class="modal-body">
            <p id="about-modal-desc" class="main-desc">Details will appear here...</p>
        </div>
    </div>
</div>

<!-- Join FEA Modal -->
<div id="join-modal" class="modal-overlay">
    <div class="modal-content glass-panel" style="text-align: center;">
        <span class="close-btn" id="close-join-modal">×</span>
        <div class="modal-header">
            <h2>Join FEA Uttarakhand</h2>
            <p style="color: var(--accent-gold); font-size: 0.9rem; margin-top: 5px;">Become a part of the state's largest post-production community.</p>
            <div class="divider" style="margin-bottom: 20px;"></div>
        </div>
        <div class="modal-body">
            <form id="join-form" action="https://formspree.io/f/mdeeelgj" method="POST" style="display: flex; flex-direction: column; gap: 14px; text-align: left;">
                <div class="join-form-row">
                    <input type="text" name="name" placeholder="Full Name *" required class="glass-input">
                    <input type="email" name="email" placeholder="Email Address *" required class="glass-input">
                </div>

                <div class="join-form-row">
                    <select name="district" required class="glass-input">
                        <option value="" disabled selected>Select District *</option>
                        <option value="Almora">Almora</option>
                        <option value="Bageshwar">Bageshwar</option>
                        <option value="Chamoli">Chamoli</option>
                        <option value="Champawat">Champawat</option>
                        <option value="Dehradun">Dehradun</option>
                        <option value="Haridwar">Haridwar</option>
                        <option value="Nainital">Nainital</option>
                        <option value="Pauri Garhwal">Pauri Garhwal</option>
                        <option value="Pithoragarh">Pithoragarh</option>
                        <option value="Rudraprayag">Rudraprayag</option>
                        <option value="Tehri Garhwal">Tehri Garhwal</option>
                        <option value="Udham Singh Nagar">Udham Singh Nagar</option>
                        <option value="Uttarkashi">Uttarkashi</option>
                        <option value="Other">Other</option>
                    </select>

                    <select name="experience" required class="glass-input">
                        <option value="" disabled selected>Years of Experience *</option>
                        <option value="Student / Fresher">Student / Fresher</option>
                        <option value="1-2 Years">1–2 Years</option>
                        <option value="3-5 Years">3–5 Years</option>
                        <option value="5+ Years">5+ Years</option>
                    </select>
                </div>

                <div>
                    <select name="role" required class="glass-input">
                        <option value="General Member" selected>General Member</option>
                    </select>
                </div>

                <div>
                    <label class="join-field-label">Primary Software / Tools</label>
                    <div class="join-tools-grid">
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Premiere Pro"><span>Premiere Pro</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="DaVinci Resolve"><span>DaVinci Resolve</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="After Effects"><span>After Effects</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Nuke"><span>Nuke</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Photoshop"><span>Photoshop</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Illustrator"><span>Illustrator</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Blender"><span>Blender</span></label>
                        <label class="join-tool-chip"><input type="checkbox" name="tools[]" value="Other"><span>Other</span></label>
                    </div>
                </div>

                <input type="url" name="portfolio" placeholder="Portfolio / Reel Link (Optional)" class="glass-input">

                <textarea name="bio" rows="2" required class="glass-input" placeholder="Short Bio / Reason for Joining — What do you specialize in or how would you like to contribute? *" style="resize: vertical;"></textarea>

                <label class="join-declaration">
                    <input type="checkbox" name="declaration" value="Agreed" required>
                    <span>I confirm my details are accurate and agree to abide by the FEA Uttarakhand Code of Conduct.</span>
                </label>

                <button type="submit" class="glass-btn">Submit Application</button>
            </form>
        </div>
    </div>
</div>`;

    const footerHTML = `
<footer>
    <div style="display: flex; flex-wrap: wrap; justify-content: space-around; text-align: left; max-width: 1200px; margin: 0 auto; gap: 20px; padding-bottom: 20px;">
        <div>
            <div class="footer-logo"><span class="highlight">FEA</span> UTTARAKHAND</div>
            <p style="color: var(--text-muted); font-size: 0.85rem;">Sahastradhara Road, Dehradun, UK 248013</p>
        </div>
        <div>
            <h4 style="color: #fff; margin-bottom: 10px; font-size: 1rem;">Contact</h4>
            <p style="color: var(--text-muted); font-size: 0.85rem;">
                📧 <a href="mailto:fea.uttarakhand@gmail.com" style="color: var(--text-muted); text-decoration: none;">fea.uttarakhand@gmail.com</a>
            </p>
        </div>
    </div>
    <div class="divider" style="width: 100%; opacity: 0.2; margin-bottom: 20px;"></div>
    <p>© 2021-2026 Film Editor's Association. All Rights Reserved.</p>
</footer>`;

    const headerMount = document.getElementById('site-header');
    if (headerMount) headerMount.outerHTML = headerHTML;

    const modalsMount = document.getElementById('site-modals');
    if (modalsMount) modalsMount.outerHTML = modalsHTML;

    const footerMount = document.getElementById('site-footer');
    if (footerMount) footerMount.outerHTML = footerHTML;
})();
(function initMobileDropdowns() {
  const run = () => {
    document.querySelectorAll(".fea-drop-btn").forEach((btn) => {
        if (btn.dataset.mobileBound) return;
        btn.dataset.mobileBound = "1";
        btn.addEventListener("click", (e) => {
            if (window.innerWidth <= 980) {
                e.preventDefault();
                e.stopPropagation();
                const parent = btn.closest(".fea-nav-dropdown");
                if (parent) {
                    parent.classList.toggle("open");
                }
            }
        });
    });
};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  setTimeout(run, 150);
})();


(function syncFeaHeaderOffset() {
  function applyOffset() {
    var hdr = document.querySelector("header");
    if (!hdr) return;
    var h = Math.ceil(hdr.getBoundingClientRect().height || 60);
    var tabBar = document.getElementById("fea-mobile-tab-bar");
    if (tabBar && window.innerWidth <= 980) {
      h += Math.ceil(tabBar.getBoundingClientRect().height || 46);
    }
    document.documentElement.style.setProperty("--fea-header-height", h + "px");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyOffset);
  } else {
    applyOffset();
  }
  window.addEventListener("load", applyOffset);
  window.addEventListener("resize", applyOffset);
  setTimeout(applyOffset, 120);
})();


(function ensureFeaAboutModalWorks() {
  const ABOUT_MAP = {
    intro: {
      title: "History & Introduction — Full Overview",
      desc: "<p style=\"margin-bottom: 12px; line-height: 1.7;\">Established in 2021 with its secretariat on Sahastradhara Road, Dehradun, the Film Editor's Association (FEA), Uttarakhand unites post-production and visual artists across Garhwal and Kumaon across all 13 districts. It promotes fair studio compensation, protected on-screen credits, verified member credentials, and collaborative industry growth.</p><p style=\"margin-bottom: 12px; line-height: 1.7;\"><strong>Core Committee (FEA-CC):</strong> Led by President Narendra Negi and Vice President Ronish, managing state-wide guild governance, secretariat records, district chapter coordination, legal and contract support, member registry audits, and flagship association events.</p><p style=\"margin-bottom: 12px; line-height: 1.7;\"><strong>Editorial Directorate (FEA-ED):</strong> Led by Executive Director Sarvesh Kushwaha, overseeing offline narrative editing, trailers and promos, archival and documentary cutting, DI color grading, multi-cam workflows, and finishing quality control.</p><p style=\"margin-bottom: 12px; line-height: 1.7;\"><strong>Creative Directorate (FEA-GD):</strong> Led by Creative Director Shivani Joshi, guiding theatrical key art, editorial layouts, typography and calligraphy, matte painting, storyboards, UI/UX screen design, and virtual set environments.</p><p style=\"margin-bottom: 12px; line-height: 1.7;\"><strong>Audio & Sound Directorate (FEA-SD):</strong> Led by Director of Audio & Sound Mallika Arora, driving sound design, organic foley staging, dialogue and ADR cleanup, background score composition, audio mastering, and surround/spatial mixing.</p><p style=\"margin-bottom: 12px; line-height: 1.7;\"><strong>VFX, CGI & Motion Directorate (FEA-VX):</strong> Led by Director of VFX & CGI Sunita Dandriyal, advancing Nuke compositing, rotoscoping and clean-up, 3D matchmove, CGI assets, Houdini simulations, AI visual workflows, and motion titles.</p><p style=\"margin-bottom: 0; line-height: 1.7;\"><strong>Executive Council:</strong> Led by Chairperson Shivani Joshi and Vice Chairperson Sarvesh Kushwaha alongside council directors, aligning policy direction, council initiatives, member standards, outreach, and cross-wing coordination.</p>"
    },
    about: {
      title: "About Us — Film Editor's Association, Uttarakhand",
      desc: "<p style=\"margin-bottom: 12px; line-height: 1.7;\">Established in 2021 with its secretariat on Sahastradhara Road, Dehradun, the Film Editor's Association (FEA), Uttarakhand unites post-production and visual artists across Garhwal and Kumaon across all 13 districts. It promotes fair studio compensation, protected on-screen credits, verified member credentials, and collaborative industry growth.</p><p style=\"margin-bottom: 12px; line-height: 1.7;\"><strong>Core Committee (FEA-CC):</strong> Led by President Narendra Negi and Vice President Ronish, managing state-wide guild governance, secretariat records, district chapter coordination, legal and contract support, member registry audits, and flagship association events.</p><p style=\"margin-bottom: 12px; line-height: 1.7;\"><strong>Editorial Directorate (FEA-ED):</strong> Led by Executive Director Sarvesh Kushwaha, overseeing offline narrative editing, trailers and promos, archival and documentary cutting, DI color grading, multi-cam workflows, and finishing quality control.</p><p style=\"margin-bottom: 12px; line-height: 1.7;\"><strong>Creative Directorate (FEA-GD):</strong> Led by Creative Director Shivani Joshi, guiding theatrical key art, editorial layouts, typography and calligraphy, matte painting, storyboards, UI/UX screen design, and virtual set environments.</p><p style=\"margin-bottom: 12px; line-height: 1.7;\"><strong>Audio & Sound Directorate (FEA-SD):</strong> Led by Director of Audio & Sound Mallika Arora, driving sound design, organic foley staging, dialogue and ADR cleanup, background score composition, audio mastering, and surround/spatial mixing.</p><p style=\"margin-bottom: 12px; line-height: 1.7;\"><strong>VFX, CGI & Motion Directorate (FEA-VX):</strong> Led by Director of VFX & CGI Sunita Dandriyal, advancing Nuke compositing, rotoscoping and clean-up, 3D matchmove, CGI assets, Houdini simulations, AI visual workflows, and motion titles.</p><p style=\"margin-bottom: 0; line-height: 1.7;\"><strong>Executive Council:</strong> Led by Chairperson Shivani Joshi and Vice Chairperson Sarvesh Kushwaha alongside council directors, aligning policy direction, council initiatives, member standards, outreach, and cross-wing coordination.</p>"
    },
    mission: {
      title: "Our Mission",
      desc: "To empower post-production artists through collective unity, fair studio compensation, transparent freelance agreements, protected on-screen credits, verified 2027 member credentials, and practical skill-building across editing, DI grading, graphic design, sound mixing, and VFX."
    },
    vision: {
      title: "Our Vision",
      desc: "To establish Uttarakhand as a premier hub for world-class post-production, color grading, creative design, sound engineering, and CGI/VFX talent—supporting regional films, music, and digital creators with modern technical standards and strong community infrastructure."
    }
  };

  function closeAboutModal(modal) {
    if (!modal) return;
    modal.classList.remove("active");
    modal.style.display = "";
    document.body.style.overflow = "auto";
  }

  function bindAbout() {
    const modal = document.getElementById("about-modal");
    if (!modal) return;
    const titleEl = document.getElementById("about-modal-title");
    const descEl = document.getElementById("about-modal-desc");
    const closeBtn = document.getElementById("close-about-modal");

    if (!document.body.dataset.feaAboutBound) {
      document.body.dataset.feaAboutBound = "1";
      document.addEventListener("click", (e) => {
        const trig = e.target.closest(".about-trigger");
        if (!trig) return;
        e.preventDefault();
        e.stopPropagation();
        const navContainer = document.querySelector("header .nav-container");
        const toggle = document.getElementById("mobile-menu");
        if (navContainer) navContainer.classList.remove("active");
        if (toggle) toggle.classList.remove("active");

        const type = trig.getAttribute("data-type") || "intro";
        const item = ABOUT_MAP[type] || ABOUT_MAP.intro;
        if (titleEl) titleEl.innerText = item.title;
        if (descEl) descEl.innerHTML = item.desc;
        modal.style.display = "flex";
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
      });
    }

    if (closeBtn && !closeBtn.dataset.feaBound) {
      closeBtn.dataset.feaBound = "1";
      closeBtn.addEventListener("click", () => closeAboutModal(modal));
    }

    if (!modal.dataset.feaOverlayBound) {
      modal.dataset.feaOverlayBound = "1";
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeAboutModal(modal);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAbout);
  } else {
    bindAbout();
  }
  setTimeout(bindAbout, 150);
})();


(function ensureFeaMobileInteraction() {
  function bindMobileControls() {
    var toggle = document.getElementById("mobile-menu");
    var navContainer = document.querySelector("header .nav-container");
    if (toggle && navContainer && !toggle.dataset.feaMobileBound) {
      toggle.dataset.feaMobileBound = "1";
      toggle.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        navContainer.classList.toggle("active");
        toggle.classList.toggle("active");
      });
    }

    if (navContainer && !navContainer.dataset.feaLinkCloseBound) {
      navContainer.dataset.feaLinkCloseBound = "1";
      navContainer.addEventListener("click", function (e) {
        var link = e.target.closest("a");
        if (!link) return;
        if (window.innerWidth <= 980 && navContainer.classList.contains("active") && !link.classList.contains("about-trigger") && !link.classList.contains("join-trigger")) {
          navContainer.classList.remove("active");
          if (toggle) toggle.classList.remove("active");
        }
      });
    }

    var joinModal = document.getElementById("join-modal");
    var closeJoin = document.getElementById("close-join-modal");
    if (!document.body.dataset.feaJoinMobileBound) {
      document.body.dataset.feaJoinMobileBound = "1";
      document.addEventListener("click", function (e) {
        var jTrig = e.target.closest(".join-trigger");
        if (jTrig && joinModal) {
          e.preventDefault();
          joinModal.classList.add("active");
          joinModal.style.display = "flex";
          document.body.style.overflow = "hidden";
          if (navContainer) navContainer.classList.remove("active");
        }
      });
    }
    if (closeJoin && joinModal && !closeJoin.dataset.feaBound) {
      closeJoin.dataset.feaBound = "1";
      closeJoin.addEventListener("click", function () {
        joinModal.classList.remove("active");
        joinModal.style.display = "none";
        document.body.style.overflow = "auto";
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindMobileControls);
  } else {
    bindMobileControls();
  }
  setTimeout(bindMobileControls, 200);
})();


(function hideJoinFeaOnHomeOnly() {
  var page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (page !== "" && page !== "index.html") return;
  function stripJoinOnHome() {
    document.querySelectorAll("header .nav-links a.join-trigger, .hero .hero-secondary-btn.join-trigger").forEach(function (el) {
      var li = el.closest("li");
      if (li && li.parentElement && li.parentElement.classList.contains("nav-links")) {
        li.remove();
      } else {
        el.remove();
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", stripJoinOnHome);
  } else {
    stripJoinOnHome();
  }
  setTimeout(stripJoinOnHome, 120);
})();


(function removeJoinFeaEverywhere() {
  function cleanJoinNodes() {
    document.querySelectorAll("header .nav-links a.join-trigger, .hero .hero-secondary-btn.join-trigger").forEach(function (el) {
      var li = el.closest("li");
      if (li && li.parentElement && li.parentElement.classList.contains("nav-links")) {
        li.remove();
      } else {
        el.remove();
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", cleanJoinNodes);
  } else {
    cleanJoinNodes();
  }
  setTimeout(cleanJoinNodes, 120);
})();


(function enforceAdminOnlyIdGeneratorTab() {
  var ADMIN_SESSION_KEY = "fea_2026_admin_session";
  function isAdminLoggedIn() {
    try {
      var s = JSON.parse(localStorage.getItem(ADMIN_SESSION_KEY) || "null");
      return Boolean(s && s.wing);
    } catch (e) {
      return false;
    }
  }
  function updateIdGenTabAccess() {
    var loggedIn = isAdminLoggedIn();
    document.querySelectorAll('a[href="id-generator.html"]').forEach(function (a) {
      var li = a.closest("li");
      if (li) {
        li.style.display = loggedIn ? "" : "none";
      }
      a.style.display = loggedIn ? "" : "none";
    });
    var adminCard = document.getElementById("admin-idgen-tab-card");
    if (adminCard) {
      adminCard.style.display = loggedIn ? "" : "none";
    }
    var page = (window.location.pathname.split("/").pop() || "").toLowerCase();
    if (page === "id-generator.html" && !loggedIn) {
      window.location.replace("admin.html");
    }
  }
  window.feaSyncIdGenTab = updateIdGenTabAccess;
  updateIdGenTabAccess();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateIdGenTabAccess);
  }
  window.addEventListener("storage", updateIdGenTabAccess);
  setTimeout(updateIdGenTabAccess, 100);
})();



(function mountFeaMobileSlideTabBar() {
  var currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (!currentPage) currentPage = "index.html";

  function isAdmin() {
    try {
      var s = JSON.parse(localStorage.getItem("fea_2026_admin_session") || "null");
      return Boolean(s && s.wing);
    } catch (e) {
      return false;
    }
  }

  function buildTabsList() {
    var list = [
      ["index.html", "Home"],
      ["board.html", "Executive Council"],
      ["notices.html", "Notices"],
      ["events.html", "Events"],
      ["voting.html", "Voting 2026"],
      ["certifications.html", "Certifications"],
      ["verify.html", "Verify ID"],
      ["charter.html", "Rules & Charter"]
    ];
    if (isAdmin()) {
      list.push(["id-generator.html", "ID Generator"]);
    }
    list.push(["admin.html", "Admin Portal"]);
    return list;
  }

  function injectBar() {
    var hdr = document.querySelector("header");
    if (!hdr) return;

    var oldStrip = hdr.querySelector(".fea-mobile-nav-strip");
    if (oldStrip) oldStrip.remove();

    var existing = document.getElementById("fea-mobile-tab-bar");
    if (existing) existing.remove();

    var bar = document.createElement("nav");
    bar.id = "fea-mobile-tab-bar";
    bar.className = "fea-mobile-tab-bar";
    bar.setAttribute("aria-label", "Mobile Tab Switcher");

    buildTabsList().forEach(function (item) {
      var a = document.createElement("a");
      a.href = item[0];
      a.textContent = item[1];
      if (currentPage === item[0]) a.className = "active";
      bar.appendChild(a);
    });

    hdr.insertAdjacentElement("afterend", bar);

    var activePill = bar.querySelector("a.active");
    if (activePill && typeof activePill.scrollIntoView === "function") {
      try {
        activePill.scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });
      } catch (e) {}
    }
  }

  injectBar();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectBar);
  }
  window.addEventListener("load", injectBar);
  window.addEventListener("storage", injectBar);
  setTimeout(injectBar, 150);
})();
