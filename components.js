// components.js — Shared Header, Footer, About Us Modal & Join FEA Modal
(function () {
    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    function activeClass(page) {
        return currentPage === page ? ' class="active"' : '';
    }
    function utilActiveClass(page) {
        return currentPage === page ? ' fea-util-pill active' : ' fea-util-pill';
    }

    const headerHTML = `
<header>
    <div class="fea-top-utility-bar">
        <div class="fea-utility-left">Film Editor's Association, Uttarakhand (Estd. 2021) • Dehradun, UK</div>
        <div class="fea-utility-pills">
            <a href="verify.html" class="${utilActiveClass('verify.html')}">Verify ID</a>
            <a href="id-generator.html" class="${utilActiveClass('id-generator.html')}">ID Generator</a>
            <a href="charter.html" class="${utilActiveClass('charter.html')}">Rules &amp; Charter</a>
            <a href="voting.html" class="${utilActiveClass('voting.html')}">Voting 2026</a>
            <a href="certifications.html" class="${utilActiveClass('certifications.html')}">Certifications</a>
        </div>
    </div>

    <div class="fea-main-nav-row">
        <a href="index.html" class="logo-link">
            <img src="1000021500-modified.png" onerror="if(!this.dataset.triedJpg){this.dataset.triedJpg='1';this.src='1000021500-modified.jpg';}" alt="FEA Logo" class="header-logo-img">
            <div class="logo">FEA <span>Uttarakhand</span></div>
        </a>

        <div class="menu-toggle" id="mobile-menu">
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
        </div>

        <nav class="nav-container">
            <ul class="nav-links">
                <li><a href="index.html"${activeClass('index.html')}>Home</a></li>
                <li><a href="#" class="about-trigger" data-type="intro">About Us</a></li>
                <li><a href="board.html"${activeClass('board.html')}>Executive Council</a></li>
                <li><a href="notices.html"${activeClass('notices.html')}>Notices</a></li>
                <li><a href="events.html"${activeClass('events.html')}>Events</a></li>
                <li><a href="#" class="join-trigger">Join FEA</a></li>
                <li class="fea-nav-dropdown">
                    <button type="button" class="fea-drop-btn">Wings &amp; Registry ▾</button>
                    <div class="fea-drop-menu">
                        <a href="index.html#committee">Core Committee (FEA-CC)</a>
                        <a href="index.html#video-editing">Editorial Wing (FEA-ED)</a>
                        <a href="index.html#graphic-design">Creative Wing (FEA-GD)</a>
                        <a href="index.html#audio-sound">Audio &amp; Sound (FEA-SD)</a>
                        <a href="index.html#vfx-motion">VFX &amp; CGI (FEA-VX)</a>
                        <a href="verify.html">Public ID Verification</a>
                        <a href="charter.html">Rules &amp; Charter</a>
                    </div>
                </li>
                <li class="fea-nav-dropdown">
                    <button type="button" class="fea-drop-btn">Portals ▾</button>
                    <div class="fea-drop-menu">
                        <a href="admin.html"${activeClass('admin.html')}>Admin Portal</a>
                        <a href="voting.html">Voting 2026 Results</a>
                        <a href="certifications.html">650 Certifications</a>
                        <a href="id-generator.html">2027 ID Generator</a>
                    </div>
                </li>
            </ul>
        </nav>
    </div>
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
