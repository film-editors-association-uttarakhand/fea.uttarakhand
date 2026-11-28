// components.js — Shared Header, Footer, About Us Modal & Join FEA Modal
(function () {
    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    function activeClass(page) {
        return currentPage === page ? ' class="active"' : '';
    }

    const headerHTML = `
<header>
    <a href="index.html" class="logo-link">
        <img src="1000021500-modified.png" alt="FEA Logo" class="header-logo-img">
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
            <li><a href="index.html#masterminds">Masterminds</a></li>
            <li><a href="notices.html"${activeClass('notices.html')}>Notices</a></li>
            <li><a href="awards.html"${activeClass('awards.html')}>Titles</a></li>
            <li><a href="voting.html"${activeClass('voting.html')}>Voting 2026</a></li>
            <li><a href="certifications.html"${activeClass('certifications.html')}>Certifications</a></li>
            <li><a href="verify.html"${activeClass('verify.html')}>Verify ID</a></li>
            <li><a href="admin.html"${activeClass('admin.html')}>Admin</a></li>
            <li><a href="#" class="join-trigger">Join FEA</a></li>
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
                        <option value="" disabled selected>Select Membership Type / Directorate *</option>
                        <option value="General Member">General Member</option>
                        <option value="Editorial Directorate (FEA-ED)">Editorial Directorate (FEA-ED)</option>
                        <option value="Creative Directorate (FEA-GD)">Creative Directorate (FEA-GD)</option>
                        <option value="VFX, Audio & Technical Specialist">VFX, Audio & Technical Specialist</option>
                        <option value="Studio / Production House Affiliate">Studio / Production House Affiliate</option>
                    </select>
                    <p class="join-exp-note">* Note: All categories except General Member require up to 3 years of experience.</p>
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
