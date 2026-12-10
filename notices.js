// notices.js — Split-Screen White Dossier Ledger + Live Firebase Sync + Full Color-Coded Notice Types
document.addEventListener("DOMContentLoaded", () => {

    /* =========================================================
       1. FIREBASE CONFIG (SAME DATABASE AS VOTING 2026)
       ========================================================= */
    const USE_FIREBASE = true;

    const firebaseConfig = {
        apiKey: "AIzaSyC7iCcElQL-XNuaGh6DRWVhc3phR-BYpV4",
        authDomain: "fea-voting2026.firebaseapp.com",
        databaseURL: "https://fea-voting2026-default-rtdb.asia-southeast1.firebasedatabase.app",
        projectId: "fea-voting2026",
        storageBucket: "fea-voting2026.firebasestorage.app",
        messagingSenderId: "509840519426",
        appId: "1:509840519426:web:1295c7f5f61f7afa61121b",
        measurementId: "G-DJ9NCS4DLC"
    };

    /* =========================================================
       2. DEFAULT NOTICES (36 OFFICIAL NOTICES)
       ========================================================= */
    const defaultNotices = [];

    const LOCAL_NOTICES_KEY = "fea_2026_custom_notices_v1";
    const LOCAL_OVERRIDES_KEY = "fea_2026_default_overrides_v1";
    const ADMIN_SESSION_KEY = "fea_2026_admin_session";
    const PAGE_SIZE = 20;

    const WING_EMAILS = {
        "Board of Directors": "bod@fea.in",
        "Core Committee": "cc@fea.in",
        "Editorial Directorate": "ed@fea.in",
        "Graphic Designer": "gd@fea.in",
        "Audio & Sound Directorate": "sd@fea.in",
        "VFX, CGI & Motion Directorate": "vx@fea.in"
    };
    const EMAIL_TO_WING = {
        "bod@fea.in": "Board of Directors",
        "cc@fea.in": "Core Committee",
        "ed@fea.in": "Editorial Directorate",
        "gd@fea.in": "Graphic Designer",
        "sd@fea.in": "Audio & Sound Directorate",
        "vx@fea.in": "VFX, CGI & Motion Directorate"
    };

    const WING_OFFICIAL_ROSTER = {
        "Board of Directors": [
            { name: "Shivani Joshi", role: "Chairperson (Executive Council)" },
            { name: "Sarvesh Kushwaha", role: "Vice Chairperson (Executive Council)" },
            { name: "Narendra Negi", role: "Director of Founding & Policy" },
            { name: "Ronish", role: "Director of Operations" },
            { name: "Sunita Dandriyal", role: "Director of Council Coordination" },
            { name: "Mallika Arora", role: "Director of Member Standards" },
            { name: "Sneha Rana", role: "Director of Outreach & Programs" },
            { name: "Sumit", role: "Director of Governance & Secretariat" },
            { name: "Hemchand Pandey", role: "Director of Regional Chapters" },
            { name: "Priya Rawat", role: "Director of Legal & Rights Governance" },
            { name: "Rohit Chauhan", role: "Director of Registry & Member Affairs" },
            { name: "Vivek Singh", role: "Director of Events & Gala Operations" },
            { name: "Neha Karki", role: "Director of Public Relations & Partnerships" }
        ],
        "Core Committee": [
            { name: "Narendra Negi", role: "President" },
            { name: "Ronish", role: "Vice President" },
            { name: "Karanveer Rawat", role: "Secretary" },
            { name: "Hemchand Pandey", role: "Joint Secretary" },
            { name: "Sumit", role: "General Secretary" },
            { name: "Priya Rawat", role: "Chief Legal Advisor" },
            { name: "Rohit Chauhan", role: "Membership Director" },
            { name: "Vivek Singh", role: "Event Logistics Head" },
            { name: "Neha Karki", role: "PR & Communications Head" }
        ],
        "Editorial Directorate": [
            { name: "Sarvesh Kushwaha", role: "Executive Director" },
            { name: "Raghavendra Negi", role: "Deputy Executive Director" },
            { name: "Deepak", role: "Post-Production Supervisor" },
            { name: "Tanmay Pant", role: "Chief Grading Architect" },
            { name: "Ankit Khanduri", role: "Lead Narrative Assembly Editor" },
            { name: "Anurag Shukla", role: "Trailer & Promo Editorial Supervisor" },
            { name: "Meenakshi Bhatt", role: "Archival & Documentary Lead Editor" },
            { name: "Abhishek Yadav", role: "Master Conform & Finishing Supervisor" },
            { name: "Saurabh Panwar", role: "Multi-Cam Editorial Lead" },
            { name: "Ritu Srivastava", role: "QC & Delivery Supervisor" },
            { name: "Niharika", role: "Associate Editor" },
            { name: "Payal Rawat", role: "Post-Producer" },
            { name: "Varun", role: "Project Coordinator" },
            { name: "Pranit Bisht", role: "Resource Person" },
            { name: "Prerna", role: "Colorist / DI" },
            { name: "Ritika Bisht", role: "Junior Colorist" },
            { name: "Sarthak", role: "Cinematics Supervisor" },
            { name: "Aryan", role: "GFX Supervisor" },
            { name: "Nandini Nautiyal", role: "Supervising Editor" },
            { name: "Neha Sharma", role: "Assistant Editor" }
        ],
        "Graphic Designer": [
            { name: "Shivani Joshi", role: "Creative Director" },
            { name: "Sneha Rana", role: "Deputy Creative Director" },
            { name: "Sachin", role: "Production Artist" },
            { name: "Devika Bora", role: "Post-Production Designer" },
            { name: "Priyanshi Joshi", role: "Concept Artist" },
            { name: "Udit Sharma", role: "Post-Concept Artist" },
            { name: "Divyansh", role: "Visualizer" },
            { name: "Sanyam", role: "Associate Graphic Designer" },
            { name: "Shailendra Singh", role: "Assistant Graphic Designer" },
            { name: "Rohan Mishra", role: "Lead Matte Painter" },
            { name: "Simran Bisht", role: "UI/UX Screen Designer" },
            { name: "Kunal Pandey", role: "Cinematic Calligrapher" },
            { name: "Kavita Rautela", role: "Storyboard Illustrator" },
            { name: "Amit Rajput", role: "Texture & LookDev Artist" },
            { name: "Harshit Kandpal", role: "Shader Artist" },
            { name: "Ananya Nautiyal", role: "Layout Designer" },
            { name: "Devendra Joshi", role: "Virtual Set Designer" }
        ],
        "Audio & Sound Directorate": [
            { name: "Mallika Arora", role: "Director of Audio & Sound" },
            { name: "Raghavendra Joshi", role: "Lead Sound Designer" },
            { name: "Devansh Nautiyal", role: "Senior Foley Artist" },
            { name: "Shreya Semwal", role: "Dialogue & ADR Editor" },
            { name: "Manish Kandari", role: "Re-Recording & Surround Mixer" },
            { name: "Aarav Uniyal", role: "Background Score (BGM) Composer" },
            { name: "Kanika Bahuguna", role: "Audio Mastering Engineer" },
            { name: "Siddharth Gairola", role: "Spatial & Dolby Atmos Specialist" },
            { name: "Yashika Dobhal", role: "Sync & Location Sound Lead" }
        ],
        "VFX, CGI & Motion Directorate": [
            { name: "Sunita Dandriyal", role: "Director of VFX & CGI" },
            { name: "Prashant", role: "Lead Motion & Title Animator" },
            { name: "Arjun Bisht", role: "Lead 3D & CGI Generalist" },
            { name: "Keshav Rawat", role: "Camera Matchmove & Tracking Lead" },
            { name: "Vikrant Rawat", role: "Senior Nuke Compositor" },
            { name: "Tanya Bisht", role: "Rotoscoping & Clean-Up Lead" },
            { name: "Harshita Negi", role: "AI Visual Workflow Specialist" },
            { name: "Nitin Bhatt", role: "FX & Houdini Simulation Artist" },
            { name: "Saurav Joshi", role: "CG Lighting & LookDev Lead" }
        ]
    };

    function getWingDisplayName(wing) {
        return wing === "Board of Directors" ? "Executive Council" : wing;
    }

    function getAllRosterEntries(wingOverride = null) {
        if (wingOverride && WING_OFFICIAL_ROSTER[wingOverride]) {
            return WING_OFFICIAL_ROSTER[wingOverride];
        }
        return Object.values(WING_OFFICIAL_ROSTER).flat();
    }

    function getNoticeSignatories(notice) {
        if (Array.isArray(notice.signatories) && notice.signatories.length > 0) {
            return notice.signatories
                .map(s => ({
                    name: String(s.name || "").trim(),
                    role: String(s.role || s.designation || "").trim()
                }))
                .filter(s => s.name || s.role);
        }
        const rawNames = String(notice.postedBy || "")
            .split(/\s*(?:,|&|\+|\/|\band\b)\s*/i)
            .map(s => s.trim())
            .filter(Boolean);
        const rawRoles = String(notice.designation || "")
            .split(/\s*(?:\||\/)\s*/)
            .map(s => s.trim())
            .filter(Boolean);

        if (rawNames.length <= 1) {
            return [{
                name: rawNames[0] || notice.postedBy || "",
                role: notice.designation || ""
            }];
        }

        return rawNames.map((name, idx) => ({
            name,
            role: rawRoles[idx] || rawRoles[0] || ""
        }));
    }

    function renderSignatoryStackHTML(signatories, itemClass = "reg-signatory-line") {
        return signatories.map(s => {
            const rolePart = s.role ? ` — <span>${escapeHTML(s.role)}</span>` : "";
            return `<div class="${itemClass}"><strong>${escapeHTML(s.name)}</strong>${rolePart}</div>`;
        }).join("");
    }

    function buildSignatoryRowElement(wingOverride = null, initialName = "", initialRole = "", canRemove = true) {
        const roster = getAllRosterEntries(wingOverride);
        const uniqueNames = [...new Set(roster.map(r => r.name))];
        const uniqueRoles = [...new Set(roster.map(r => r.role))];

        if (initialName && !uniqueNames.includes(initialName)) uniqueNames.unshift(initialName);
        if (initialRole && !uniqueRoles.includes(initialRole)) uniqueRoles.unshift(initialRole);

        const row = document.createElement("div");
        row.className = "coauthor-row";

        const nameSelect = document.createElement("select");
        nameSelect.className = "glass-input sig-name-select";
        nameSelect.required = true;
        nameSelect.innerHTML =
            `<option value="" disabled ${initialName ? "" : "selected"}>Select Full Name</option>` +
            uniqueNames.map(n => `<option value="${escapeHTML(n)}" ${n === initialName ? "selected" : ""}>${escapeHTML(n)}</option>`).join("");

        const roleSelect = document.createElement("select");
        roleSelect.className = "glass-input sig-role-select";
        roleSelect.required = true;
        roleSelect.innerHTML =
            `<option value="" disabled ${initialRole ? "" : "selected"}>Select Designation / Post</option>` +
            uniqueRoles.map(r => `<option value="${escapeHTML(r)}" ${r === initialRole ? "selected" : ""}>${escapeHTML(r)}</option>`).join("");

        nameSelect.addEventListener("change", () => {
            const chosenName = nameSelect.value.trim().toLowerCase();
            const match = roster.find(r => r.name.toLowerCase() === chosenName);
            if (match) roleSelect.value = match.role;
        });

        roleSelect.addEventListener("change", () => {
            const chosenRole = roleSelect.value.trim().toLowerCase();
            const match = roster.find(r => r.role.toLowerCase() === chosenRole);
            if (match) nameSelect.value = match.name;
        });

        row.appendChild(nameSelect);
        row.appendChild(roleSelect);

        if (canRemove) {
            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "coauthor-remove-btn";
            removeBtn.title = "Remove person";
            removeBtn.innerText = "✕";
            removeBtn.addEventListener("click", () => {
                const container = document.getElementById("notice-signatories-container");
                if (container && container.children.length > 1) {
                    row.remove();
                    refreshRemoveButtons();
                }
            });
            row.appendChild(removeBtn);
        } else {
            const spacer = document.createElement("span");
            spacer.style.width = "10px";
            row.appendChild(spacer);
        }

        return row;
    }

    function refreshRemoveButtons() {
        const container = document.getElementById("notice-signatories-container");
        if (!container) return;
        const rows = [...container.querySelectorAll(".coauthor-row")];
        rows.forEach((r, idx) => {
            const existingBtn = r.querySelector(".coauthor-remove-btn");
            if (rows.length === 1 && existingBtn) {
                existingBtn.remove();
            } else if (rows.length > 1 && !existingBtn && idx > 0) {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "coauthor-remove-btn";
                btn.title = "Remove person";
                btn.innerText = "✕";
                btn.addEventListener("click", () => {
                    r.remove();
                    refreshRemoveButtons();
                });
                r.appendChild(btn);
            }
        });
    }

    function populateSignatoryRows(wingOverride = null, signatories = []) {
        const container = document.getElementById("notice-signatories-container");
        if (!container) return;
        container.innerHTML = "";

        const list = (Array.isArray(signatories) && signatories.length > 0)
            ? signatories
            : [{ name: "", role: "" }];

        list.forEach((item, idx) => {
            container.appendChild(
                buildSignatoryRowElement(wingOverride, item.name || "", item.role || "", idx > 0)
            );
        });
        refreshRemoveButtons();
    }

    const TAG_PRIORITY = {
        "urgent": 1,
        "mandatory": 2,
        "active": 3,
        "open": 4,
        "circular": 5,
        "workshop": 6
    };

    let customNotices = [];
    let defaultOverrides = {};
    let activeWing = "all";
    let activeTag = "all";
    let sortMode = "newest";
    let searchQuery = "";
    let currentPage = 1;
    let currentAdmin = null;
    let editingNotice = null;
    let featuredNotice = null;
    let activeViewedNotice = null;

    let db = null, fbRef = null, fbPush = null, fbSet = null, fbRemove = null;
    let fbAuth = null, fbSignIn = null, fbSignOut = null;

    const gridEl = document.getElementById("notices-grid");
    const totalCountEl = document.getElementById("notices-total-count");
    const activeCountEl = document.getElementById("notices-active-count");
    const showingCountEl = document.getElementById("notices-showing-count");
    const vaultTotalEl = document.getElementById("notices-vault-total");
    const emptyStateEl = document.getElementById("notices-empty-state");
    const prevPageBtn = document.getElementById("prev-notice-page-btn");
    const nextPageBtn = document.getElementById("next-notice-page-btn");
    const pageIndicatorEl = document.getElementById("notice-page-indicator");
    const toastEl = document.getElementById("vote-toast");

    const viewModal = document.getElementById("view-notice-modal");
    const loginModal = document.getElementById("admin-login-modal");
    const postModal = document.getElementById("post-notice-modal");
    const postModalHeading = document.getElementById("post-modal-heading");
    const postModalSubmitBtn = document.getElementById("post-modal-submit-btn");
    const postNoticeForm = document.getElementById("post-notice-form");
    const openLoginBtn = document.getElementById("open-admin-login-btn");
    const openPostBtn = document.getElementById("open-post-notice-btn");
    const logoutBtn = document.getElementById("admin-logout-btn");
    const sessionInfoEl = document.getElementById("admin-session-info");
    const sessionLabelEl = document.getElementById("admin-session-label");
    const publisherWingBadge = document.getElementById("publisher-wing-badge");
    const loginErrorEl = document.getElementById("admin-login-error");

    function showToast(msg) {
        if (!toastEl) return;
        toastEl.innerText = msg;
        toastEl.classList.add("show");
        setTimeout(() => toastEl.classList.remove("show"), 3200);
    }

    function escapeHTML(str) {
        const amp = String.fromCharCode(38);
        return String(str || "")
            .replace(/&/g, amp + "amp;")
            .replace(/</g, amp + "lt;")
            .replace(/>/g, amp + "gt;")
            .replace(/"/g, amp + "quot;");
    }

    function getBadgeSlug(badge) {
        const b = String(badge || "circular").trim().toLowerCase();
        if (["circular", "mandatory", "urgent", "active", "workshop", "open"].includes(b)) return b;
        return "circular";
    }

    const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

    function formatDateFromISO(isoStr) {
        if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return formatTodayDate();
        const [y, m, d] = isoStr.split("-").map(Number);
        const dt = new Date(y, (m || 1) - 1, d || 1);
        return `${String(dt.getDate()).padStart(2, "0")} ${MONTHS[dt.getMonth()]} ${dt.getFullYear()}`;
    }

    function timestampFromISO(isoStr) {
        if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return Date.now();
        const [y, m, d] = isoStr.split("-").map(Number);
        return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0).getTime();
    }

    function isoFromTimestamp(ts) {
        const dt = new Date(Number(ts || Date.now()));
        const y = dt.getFullYear();
        const m = String(dt.getMonth() + 1).padStart(2, "0");
        const d = String(dt.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}`;
    }

    function formatTodayDate() {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, "0");
        return `${day} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
    }

    function canManageNotice(notice) {
        if (!currentAdmin) return false;
        if (currentAdmin.wing === "Core Committee" || currentAdmin.wing === "Board of Directors") return true;
        return notice.adminType === currentAdmin.wing;
    }

    /* =========================================================
       4. FIREBASE + LOCAL STORAGE SYNC
       ========================================================= */
    function loadLocalState() {
        try {
            customNotices = JSON.parse(localStorage.getItem(LOCAL_NOTICES_KEY) || "[]");
            defaultOverrides = JSON.parse(localStorage.getItem(LOCAL_OVERRIDES_KEY) || "{}");
        } catch (e) {
            customNotices = [];
            defaultOverrides = {};
        }
        renderNotices();
    }

    function saveLocalState() {
        localStorage.setItem(LOCAL_NOTICES_KEY, JSON.stringify(customNotices));
        localStorage.setItem(LOCAL_OVERRIDES_KEY, JSON.stringify(defaultOverrides));
    }

    async function initDatabase() {
        if (USE_FIREBASE) {
            try {
                const { initializeApp, getApps, getApp } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js");
                const { getDatabase, ref, onValue, push, set, remove } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js");
                const { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js");

                const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
                db = getDatabase(app);
                fbRef = ref;
                fbPush = push;
                fbSet = set;
                fbRemove = remove;
                fbAuth = getAuth(app);
                fbSignIn = signInWithEmailAndPassword;
                fbSignOut = signOut;

                onAuthStateChanged(fbAuth, (user) => {
                    if (user && EMAIL_TO_WING[user.email]) {
                        currentAdmin = { wing: EMAIL_TO_WING[user.email], id: user.email };
                        localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(currentAdmin));
                    } else {
                        currentAdmin = null;
                        localStorage.removeItem(ADMIN_SESSION_KEY);
                    }
                    updateAdminUI();
                });

                onValue(ref(db, "fea_2026_notices"), (snapshot) => {
                    const data = snapshot.val() || {};
                    const nextCustom = [];
                    const nextOverrides = {};

                    Object.entries(data).forEach(([key, val]) => {
                        if (!val || val.deleted) return;
                        if (key.startsWith("sys_")) {
                            nextOverrides[key] = val;
                        } else {
                            nextCustom.push({
                                ...val,
                                firebaseKey: key,
                                isDefault: false
                            });
                        }
                    });

                    customNotices = nextCustom;
                    defaultOverrides = nextOverrides;
                    renderNotices();
                });
            } catch (err) {
                console.error("Firebase notice sync error, using local storage:", err);
                loadLocalState();
            }
        } else {
            loadLocalState();
        }
    }

    /* =========================================================
       5. MERGE & RENDER HORIZONTAL WHITE DOSSIER LEDGER STRIPS
       ========================================================= */
    function getAllNotices() {
        const mergedDefaults = [];
        defaultNotices.forEach(def => {
            const ov = defaultOverrides[def.id];
            if (ov && ov.deleted) return;
            mergedDefaults.push({
                ...def,
                ...(ov || {}),
                id: def.id,
                isDefault: true
            });
        });

        const mergedCustom = customNotices.map(n => ({
            ...n,
            isDefault: false
        }));

        return [...mergedCustom, ...mergedDefaults].sort((a, b) => (Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))) || ((b.timestamp || 0) - (a.timestamp || 0)));
    }

    function findNoticeByKey(key, isDef) {
        return getAllNotices().find(n =>
            isDef ? n.id === key : (n.firebaseKey === key || n.id === key)
        );
    }

    function updateFeaturedRibbon(allNotices) {
        if (!allNotices || allNotices.length === 0) return;
        featuredNotice = allNotices[0];
        const tagEl = document.getElementById("featured-notice-tag");
        const titleEl = document.getElementById("featured-notice-title");
        const descEl = document.getElementById("featured-notice-desc");

        if (tagEl) {
            tagEl.innerText = `${String(featuredNotice.badge || "CIRCULAR").toUpperCase()} • LATEST SECRETARIAT CIRCULAR • ${featuredNotice.date || ""}`;
        }
        if (titleEl) {
            titleEl.innerText = featuredNotice.title || "";
        }
        if (descEl) {
            const roleText = featuredNotice.designation ? ` (${escapeHTML(featuredNotice.designation)})` : "";
            descEl.innerHTML = `Issued by <strong>${escapeHTML(featuredNotice.postedBy)}${roleText}</strong> • ${escapeHTML(getWingDisplayName(featuredNotice.adminType))} — Click to read full circular & access portal links.`;
        }
    }

    function renderNotices() {
        if (!gridEl) return;
        const all = getAllNotices();
        updateFeaturedRibbon(all);

        if (totalCountEl) totalCountEl.innerText = all.length;
        if (vaultTotalEl) vaultTotalEl.innerText = all.length;
        if (activeCountEl) {
            activeCountEl.innerText = all.filter(n => n.isLive || ["Active", "Urgent", "Mandatory", "Open"].includes(n.badge)).length;
        }

        const allBtn = document.querySelector('#notices-filters .wing-pill[data-wing="all"]');
        if (allBtn) allBtn.innerText = `All Notices (${all.length})`;

        const filtered = all
            .filter(n => {
                const matchWing = activeWing === "all" || n.adminType === activeWing;
                const matchTag = activeTag === "all" || (n.badge || "").toLowerCase() === activeTag.toLowerCase();
                const hay = `${n.title} ${n.body} ${n.postedBy} ${n.designation || ""} ${n.adminType} ${n.badge} ${n.date}`.toLowerCase();
                const matchSearch = !searchQuery || hay.includes(searchQuery);
                return matchWing && matchTag && matchSearch;
            })
            .sort((a, b) => {
                if (sortMode === "priority") {
                    const pa = TAG_PRIORITY[getBadgeSlug(a.badge)] || 9;
                    const pb = TAG_PRIORITY[getBadgeSlug(b.badge)] || 9;
                    return pa - pb || (b.timestamp || 0) - (a.timestamp || 0);
                }
                return (b.timestamp || 0) - (a.timestamp || 0);
            });

        const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (currentPage > totalPages) currentPage = totalPages;

        const startIdx = (currentPage - 1) * PAGE_SIZE;
        const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

        if (showingCountEl) showingCountEl.innerText = filtered.length;
        if (emptyStateEl) {
            emptyStateEl.innerText = all.length === 0
                ? "No notices found in Firebase (fea_2026_notices) yet. Publish a notice to see it here."
                : "No matching notices found in the FEA archive.";
            emptyStateEl.style.display = filtered.length === 0 ? "block" : "none";
        }

        if (pageIndicatorEl) pageIndicatorEl.innerText = `Page ${currentPage} of ${totalPages}`;
        if (prevPageBtn) prevPageBtn.disabled = currentPage <= 1;
        if (nextPageBtn) nextPageBtn.disabled = currentPage >= totalPages;

        gridEl.innerHTML = "";

        pageItems.forEach(notice => {
            const slug = getBadgeSlug(notice.badge);
            const card = document.createElement("div");
            card.className = `reg-card type-${slug}${notice.pinned ? " is-pinned" : ""}`;

            const noticeKey = notice.isDefault ? notice.id : (notice.firebaseKey || notice.id);
            card.setAttribute("data-key", noticeKey);
            card.setAttribute("data-default", notice.isDefault ? "1" : "0");

            const snippet = (notice.body || "").replace(/\s+/g, " ").trim();
            const signatories = getNoticeSignatories(notice);
            const pinPillHtml = notice.pinned ? `<span class="pin-badge-pill">📌 Pinned</span>` : "";
            const deadlinePillHtml = notice.deadline ? `<span class="deadline-pill">Deadline: ${escapeHTML(notice.deadline)}</span>` : "";

            const adminControlsHtml = canManageNotice(notice)
                ? `<div class="notice-admin-btns" style="margin-top: 4px;">
                        <button class="notice-edit-btn" data-key="${escapeHTML(noticeKey)}" data-default="${notice.isDefault ? "1" : "0"}" title="Edit Notice">Edit</button>
                        <button class="notice-delete-btn" data-key="${escapeHTML(noticeKey)}" data-default="${notice.isDefault ? "1" : "0"}" title="Delete Notice">Delete</button>
                   </div>`
                : "";

            card.innerHTML = `
                <div class="reg-top">
                    <div style="display: flex; flex-wrap: wrap; gap: 5px; align-items: center;">
                        <span class="notice-type-pill badge-${slug}">${escapeHTML(notice.badge || "Circular")}</span>
                        ${pinPillHtml}
                    </div>
                    <span class="reg-year-tag">${escapeHTML(notice.date)}</span>
                    ${deadlinePillHtml}
                </div>

                <div class="reg-center-block">
                    <div class="reg-div-label">${escapeHTML(getWingDisplayName(notice.adminType))}</div>
                    <h4>${escapeHTML(notice.title)}</h4>
                    <p class="reg-sub">${escapeHTML(snippet)}</p>
                </div>

                <div class="reg-bottom">
                    <div class="reg-signatory-stack">${renderSignatoryStackHTML(signatories)}</div>
                    <div class="reg-action-row">
                        <span class="reg-arrow">Read Circular ↗</span>
                    </div>
                    ${adminControlsHtml}
                </div>
            `;
            gridEl.appendChild(card);
        });

        function applyMobileVaultStack() {
            const workspace = document.querySelector(".vault-workspace");
            const sidebar = document.querySelector(".vault-sidebar");
            const isMobile = window.innerWidth <= 980;

            if (workspace) {
                workspace.style.display = "grid";
                workspace.style.gridTemplateColumns = isMobile ? "1fr" : "280px 1fr";
                workspace.style.gap = isMobile ? "20px" : "24px";
            }

            if (sidebar) {
                sidebar.style.position = isMobile ? "static" : "sticky";
                sidebar.style.top = isMobile ? "auto" : "96px";
            }

            if (gridEl) {
                gridEl.style.display = "flex";
                gridEl.style.flexDirection = "column";
                gridEl.style.gap = "14px";
                gridEl.style.width = "100%";

                gridEl.querySelectorAll(".reg-card").forEach(c => {
                    c.style.display = "grid";
                    c.style.gridTemplateColumns = isMobile ? "1fr" : "165px 1fr 220px";
                    c.style.width = "100%";
                    c.style.minWidth = "0";
                });
            }
        }

        applyMobileVaultStack();
        window.addEventListener("resize", applyMobileVaultStack);
    }

    /* =========================================================
       6. FULL NOTICE READER MODAL (WHITE CARD)
       ========================================================= */
    function openViewModal(notice) {
        if (!viewModal || !notice) return;
        activeViewedNotice = notice;
        const slug = getBadgeSlug(notice.badge);
        const noticeKey = notice.isDefault ? notice.id : (notice.firebaseKey || notice.id);

        const signatories = getNoticeSignatories(notice);
        const badgeEl = document.getElementById("view-notice-badge");
        badgeEl.innerText = notice.badge || "Circular";
        badgeEl.className = `notice-type-pill badge-${slug}`;

        document.getElementById("view-notice-date").innerText = notice.date || "";
        const pinPillEl = document.getElementById("view-notice-pin-pill");
        if (pinPillEl) pinPillEl.style.display = notice.pinned ? "inline-block" : "none";
        const deadlinePillEl = document.getElementById("view-notice-deadline-pill");
        if (deadlinePillEl) {
            if (notice.deadline) {
                deadlinePillEl.innerText = `Deadline: ${notice.deadline}`;
                deadlinePillEl.style.display = "inline-block";
            } else {
                deadlinePillEl.style.display = "none";
            }
        }
        document.getElementById("view-notice-title").innerText = notice.title || "";
        document.getElementById("view-notice-body").innerText = notice.body || "";
        document.getElementById("view-notice-wing").innerText = getWingDisplayName(notice.adminType) || "";
        document.getElementById("view-notice-issuer").innerHTML = `
            <div>Issued by:</div>
            <div class="notice-issuer-list">${renderSignatoryStackHTML(signatories, "notice-issuer-item")}</div>
        `;

        const linkWrap = document.getElementById("view-notice-link-wrap");
        if (notice.linkUrl === "#join") {
            linkWrap.innerHTML = `<a href="#" class="notice-link join-trigger">${escapeHTML(notice.linkLabel || "Apply Now ↗")}</a>`;
            linkWrap.querySelector(".join-trigger").addEventListener("click", (e) => {
                e.preventDefault();
                closeViewModal();
                const joinModal = document.getElementById("join-modal");
                if (joinModal) {
                    joinModal.classList.add("active");
                    document.body.style.overflow = "hidden";
                }
            });
        } else if (notice.linkUrl) {
            const isExternal = notice.linkUrl.startsWith("http");
            linkWrap.innerHTML = `<a href="${escapeHTML(notice.linkUrl)}" class="notice-link" ${isExternal ? 'target="_blank" rel="noopener"' : ''}>${escapeHTML(notice.linkLabel || "View Details ↗")}</a>`;
        } else {
            linkWrap.innerHTML = "";
        }

        const adminWrap = document.getElementById("view-notice-admin-wrap");
        if (canManageNotice(notice)) {
            adminWrap.innerHTML = `
                <button class="notice-edit-btn" data-key="${escapeHTML(noticeKey)}" data-default="${notice.isDefault ? "1" : "0"}">Edit</button>
                <button class="notice-delete-btn" data-key="${escapeHTML(noticeKey)}" data-default="${notice.isDefault ? "1" : "0"}">Delete</button>
            `;
        } else {
            adminWrap.innerHTML = "";
        }

        viewModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeViewModal() {
        if (!viewModal) return;
        viewModal.classList.remove("active");
        document.body.style.overflow = "auto";
    }

    document.getElementById("open-featured-notice-btn")?.addEventListener("click", () => {
        if (featuredNotice) openViewModal(featuredNotice);
    });

    if (viewModal) {
        document.getElementById("close-view-notice").addEventListener("click", closeViewModal);
        viewModal.addEventListener("click", (e) => {
            if (e.target === viewModal) closeViewModal();
        });
        document.getElementById("view-notice-admin-wrap").addEventListener("click", (e) => {
            const editBtn = e.target.closest(".notice-edit-btn");
            if (editBtn) {
                const target = findNoticeByKey(editBtn.getAttribute("data-key"), editBtn.getAttribute("data-default") === "1");
                closeViewModal();
                if (target) openEditModal(target);
                return;
            }
            const delBtn = e.target.closest(".notice-delete-btn");
            if (delBtn) {
                const key = delBtn.getAttribute("data-key");
                const isDef = delBtn.getAttribute("data-default") === "1";
                closeViewModal();
                handleDeleteNotice(key, isDef);
            }
        });
    }

    /* =========================================================
       7. PUBLISH / EDIT MODAL HELPERS
       ========================================================= */
    function openCreateModal() {
        if (!currentAdmin) return;
        editingNotice = null;
        postNoticeForm.reset();
        if (postModalHeading) postModalHeading.innerText = "Publish Official Notice";
        if (postModalSubmitBtn) postModalSubmitBtn.innerText = "Publish Notice Live";
        if (publisherWingBadge) publisherWingBadge.innerText = `Authorized Wing: ${getWingDisplayName(currentAdmin.wing)}`;
        populateSignatoryRows(currentAdmin.wing, [{ name: "", role: "" }]);
        postModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function openEditModal(notice) {
        if (!currentAdmin || !canManageNotice(notice)) return;
        editingNotice = notice;

        populateSignatoryRows(notice.adminType, getNoticeSignatories(notice));
        const schedInp = document.getElementById("notice-schedule-date-input");
        if (schedInp) schedInp.value = isoFromTimestamp(notice.timestamp || Date.now());
        const deadInp = document.getElementById("notice-deadline-date-input");
        if (deadInp) deadInp.value = notice.deadlineISO || "";
        document.getElementById("notice-badge-select").value = notice.badge || "Circular";
        document.getElementById("notice-title-input").value = notice.title || "";
        document.getElementById("notice-body-input").value = notice.body || "";
        document.getElementById("notice-link-url").value = notice.linkUrl || "";
        document.getElementById("notice-link-label").value = notice.linkLabel || "";

        if (postModalHeading) postModalHeading.innerText = "Edit Official Notice";
        if (postModalSubmitBtn) postModalSubmitBtn.innerText = "Save Notice Changes";
        if (publisherWingBadge) {
            publisherWingBadge.innerText = `Editing (${getWingDisplayName(notice.adminType)}) • Logged in as ${getWingDisplayName(currentAdmin.wing)}`;
        }

        postModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closePostModal() {
        editingNotice = null;
        postNoticeForm.reset();
        postModal.classList.remove("active");
        document.body.style.overflow = "auto";
    }

    async function handleDeleteNotice(key, isDef) {
        const target = findNoticeByKey(key, isDef);
        if (!target || !canManageNotice(target)) {
            showToast("You can only delete notices from your own wing");
            return;
        }
        if (!confirm(`Delete notice "${target.title}"?`)) return;

        if (isDef) {
            if (USE_FIREBASE && db && fbSet) {
                try {
                    await fbSet(fbRef(db, `fea_2026_notices/${key}`), { deleted: true });
                } catch (err) {
                    console.error("Firebase default delete failed, saving locally:", err);
                    defaultOverrides[key] = { deleted: true };
                    saveLocalState();
                    renderNotices();
                }
            } else {
                defaultOverrides[key] = { deleted: true };
                saveLocalState();
                renderNotices();
            }
        } else {
            if (USE_FIREBASE && db && fbRemove) {
                try {
                    await fbRemove(fbRef(db, `fea_2026_notices/${key}`));
                } catch (err) {
                    console.error("Firebase delete failed, saving locally:", err);
                    customNotices = customNotices.filter(n => n.firebaseKey !== key && n.id !== key);
                    saveLocalState();
                    renderNotices();
                }
            } else {
                customNotices = customNotices.filter(n => n.id !== key);
                saveLocalState();
                renderNotices();
            }
        }
        showToast("Notice deleted");
    }

    /* =========================================================
       8. ADMIN AUTH, PUBLISH, EDIT & DELETE HANDLERS
       ========================================================= */
    function updateAdminUI() {
        if (currentAdmin) {
            if (sessionInfoEl) sessionInfoEl.style.display = "inline-flex";
            if (sessionLabelEl) sessionLabelEl.innerText = `Admin: ${getWingDisplayName(currentAdmin.wing)}`;
            if (openLoginBtn) openLoginBtn.style.display = "none";
            if (openPostBtn) openPostBtn.style.display = "inline-block";
            if (logoutBtn) logoutBtn.style.display = "inline-block";
            if (publisherWingBadge) publisherWingBadge.innerText = `Authorized Wing: ${getWingDisplayName(currentAdmin.wing)}`;
        } else {
            if (sessionInfoEl) sessionInfoEl.style.display = "none";
            if (openLoginBtn) openLoginBtn.style.display = "inline-block";
            if (openPostBtn) openPostBtn.style.display = "none";
            if (logoutBtn) logoutBtn.style.display = "none";
        }
        renderNotices();
    }

    const togglePassBtn = document.getElementById("toggle-admin-pass");
    const adminPassInput = document.getElementById("admin-pass-input");
    if (togglePassBtn && adminPassInput) {
        togglePassBtn.addEventListener("click", () => {
            const isHidden = adminPassInput.type === "password";
            adminPassInput.type = isHidden ? "text" : "password";
            togglePassBtn.innerText = isHidden ? "Hide" : "Show";
            togglePassBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
        });
    }

    if (openLoginBtn) {
        openLoginBtn.addEventListener("click", () => {
            loginErrorEl.style.display = "none";
            if (adminPassInput && togglePassBtn) {
                adminPassInput.type = "password";
                togglePassBtn.innerText = "Show";
            }
            loginModal.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    }

    document.getElementById("close-admin-login")?.addEventListener("click", () => {
        loginModal.classList.remove("active");
        document.body.style.overflow = "auto";
    });

    if (loginModal) {
        loginModal.addEventListener("click", (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove("active");
                document.body.style.overflow = "auto";
            }
        });
    }

    document.getElementById("admin-login-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        loginErrorEl.style.display = "none";
        const wing = document.getElementById("admin-role-select").value;
        let enteredId = document.getElementById("admin-id-input").value.trim().toLowerCase();
        const enteredPass = document.getElementById("admin-pass-input").value.trim();

        if (!enteredId.includes("@")) enteredId += "@fea.in";

        if (WING_EMAILS[wing] !== enteredId) {
            loginErrorEl.innerText = "Admin ID does not match the selected wing.";
            loginErrorEl.style.display = "block";
            return;
        }

        try {
            await fbSignIn(fbAuth, enteredId, enteredPass);
            e.target.reset();
            loginModal.classList.remove("active");
            document.body.style.overflow = "auto";
            showToast(`Logged in as ${wing} Admin`);
        } catch (err) {
            loginErrorEl.innerText = "Invalid Admin ID or Passcode.";
            loginErrorEl.style.display = "block";
        }
    });

    if (logoutBtn) {
        logoutBtn.addEventListener("click", async () => {
            if (fbAuth && fbSignOut) await fbSignOut(fbAuth);
            currentAdmin = null;
            editingNotice = null;
            localStorage.removeItem(ADMIN_SESSION_KEY);
            updateAdminUI();
            showToast("Admin logged out");
        });
    }

        document.getElementById("add-signatory-row-btn")?.addEventListener("click", () => {
        const container = document.getElementById("notice-signatories-container");
        if (!container) return;
        const wingScope = editingNotice ? editingNotice.adminType : (currentAdmin ? currentAdmin.wing : null);
        container.appendChild(buildSignatoryRowElement(wingScope, "", "", true));
        refreshRemoveButtons();
    });

    openPostBtn.addEventListener("click", openCreateModal);
    document.getElementById("close-post-notice").addEventListener("click", closePostModal);
    postModal.addEventListener("click", (e) => {
        if (e.target === postModal) closePostModal();
    });

    postNoticeForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!currentAdmin) {
            showToast("Please login as an admin first");
            return;
        }

        const signatories = [...document.querySelectorAll("#notice-signatories-container .coauthor-row")]
            .map(row => ({
                name: (row.querySelector(".sig-name-select")?.value || "").trim(),
                role: (row.querySelector(".sig-role-select")?.value || "").trim()
            }))
            .filter(s => s.name);
        const badge = document.getElementById("notice-badge-select").value;
        const title = document.getElementById("notice-title-input").value.trim();
        const body = document.getElementById("notice-body-input").value.trim();
        const linkUrl = document.getElementById("notice-link-url").value.trim();
        const linkLabel = document.getElementById("notice-link-label").value.trim();

        if (signatories.length === 0 || !title || !body) return;
        const posterName = signatories.map(s => s.name).join(", ");
        const posterTitle = signatories.map(s => s.role).filter(Boolean).join(" | ");

        // EDIT EXISTING NOTICE
        if (editingNotice) {
            if (!canManageNotice(editingNotice)) {
                showToast("You do not have permission to edit this notice");
                return;
            }

            const schedISO = (document.getElementById("notice-schedule-date-input")?.value || "").trim();
            const deadISO = (document.getElementById("notice-deadline-date-input")?.value || "").trim();
            const updatedTs = schedISO ? timestampFromISO(schedISO) : editingNotice.timestamp;
            const updatedDate = schedISO ? formatDateFromISO(schedISO) : editingNotice.date;
            const updatedNotice = {
                id: editingNotice.id,
                badge,
                isLive: ["Active", "Urgent", "Mandatory", "Open"].includes(badge),
                date: updatedDate,
                deadlineISO: deadISO || "",
                deadline: deadISO ? formatDateFromISO(deadISO) : "",
                pinned: Boolean(editingNotice.pinned),
                title,
                body,
                postedBy: posterName,
                designation: posterTitle,
                signatories,
                adminType: editingNotice.adminType,
                linkUrl,
                linkLabel,
                timestamp: updatedTs
            };

            const targetKey = editingNotice.isDefault
                ? editingNotice.id
                : (editingNotice.firebaseKey || editingNotice.id);

            if (USE_FIREBASE && db && fbSet) {
                try {
                    await fbSet(fbRef(db, `fea_2026_notices/${targetKey}`), updatedNotice);
                } catch (err) {
                    console.error("Firebase edit failed, saving locally:", err);
                    if (editingNotice.isDefault) {
                        defaultOverrides[editingNotice.id] = updatedNotice;
                    } else {
                        customNotices = customNotices.map(n =>
                            (n.firebaseKey === targetKey || n.id === targetKey) ? { ...updatedNotice, firebaseKey: n.firebaseKey } : n
                        );
                    }
                    saveLocalState();
                    renderNotices();
                }
            } else {
                if (editingNotice.isDefault) {
                    defaultOverrides[editingNotice.id] = updatedNotice;
                } else {
                    customNotices = customNotices.map(n => (n.id === targetKey ? updatedNotice : n));
                }
                saveLocalState();
                renderNotices();
            }

            closePostModal();
            showToast("Notice updated successfully");
            return;
        }

        // PUBLISH NEW NOTICE
        const schedISO = (document.getElementById("notice-schedule-date-input")?.value || "").trim();
        const deadISO = (document.getElementById("notice-deadline-date-input")?.value || "").trim();
        const newNotice = {
            id: "notice_" + Date.now(),
            badge,
            isLive: ["Active", "Urgent", "Mandatory", "Open"].includes(badge),
            date: schedISO ? formatDateFromISO(schedISO) : formatTodayDate(),
            deadlineISO: deadISO || "",
            deadline: deadISO ? formatDateFromISO(deadISO) : "",
            pinned: false,
            title,
            body,
            postedBy: posterName,
            designation: posterTitle,
            signatories,
            adminType: currentAdmin.wing,
            linkUrl,
            linkLabel,
            timestamp: schedISO ? timestampFromISO(schedISO) : Date.now()
        };

        if (USE_FIREBASE && db && fbPush) {
            try {
                await fbPush(fbRef(db, "fea_2026_notices"), newNotice);
            } catch (err) {
                console.error("Firebase write failed, saving locally:", err);
                customNotices.unshift({ ...newNotice, isDefault: false });
                saveLocalState();
                renderNotices();
            }
        } else {
            customNotices.unshift({ ...newNotice, isDefault: false });
            saveLocalState();
            renderNotices();
        }

        closePostModal();
        showToast(`Notice Published by ${posterName} (${getWingDisplayName(currentAdmin.wing)})`);
    });

    // Click delegation on Notice Strips (Edit, Delete, or Open Full Notice)
    gridEl.addEventListener("click", (e) => {
        const editBtn = e.target.closest(".notice-edit-btn");
        if (editBtn && currentAdmin) {
            e.stopPropagation();
            const target = findNoticeByKey(editBtn.getAttribute("data-key"), editBtn.getAttribute("data-default") === "1");
            if (target && canManageNotice(target)) openEditModal(target);
            return;
        }

        const delBtn = e.target.closest(".notice-delete-btn");
        if (delBtn && currentAdmin) {
            e.stopPropagation();
            handleDeleteNotice(delBtn.getAttribute("data-key"), delBtn.getAttribute("data-default") === "1");
            return;
        }

        const card = e.target.closest(".reg-card");
        if (card) {
            const target = findNoticeByKey(card.getAttribute("data-key"), card.getAttribute("data-default") === "1");
            if (target) openViewModal(target);
        }
    });

    // Wing Pills Filter
    document.querySelectorAll("#notices-filters .wing-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#notices-filters .wing-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeWing = btn.getAttribute("data-wing");
            currentPage = 1;
            renderNotices();
        });
    });

    // Notice Classification Tag Filter
    const tagSelect = document.getElementById("notices-tag-select");
    if (tagSelect) {
        tagSelect.addEventListener("change", (e) => {
            activeTag = e.target.value;
            currentPage = 1;
            renderNotices();
        });
    }

    // Sort Select
    const sortSelect = document.getElementById("notices-sort-select");
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            sortMode = e.target.value;
            currentPage = 1;
            renderNotices();
        });
    }

    // Search Input
    const searchInput = document.getElementById("notices-search");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.trim().toLowerCase();
            currentPage = 1;
            renderNotices();
        });
    }

    // Pagination Buttons
    prevPageBtn?.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderNotices();
            window.scrollTo({ top: 200, behavior: "smooth" });
        }
    });

    nextPageBtn?.addEventListener("click", () => {
        currentPage++;
        renderNotices();
        window.scrollTo({ top: 200, behavior: "smooth" });
    });

    loadLocalState();
    updateAdminUI();
    initDatabase();
    
    document.querySelectorAll(".urgent-quick-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const pickedTag = btn.getAttribute("data-quick-tag") || "all";
            activeTag = pickedTag;
            currentPage = 1;
            const tagSel = document.getElementById("notices-tag-select");
            if (tagSel) tagSel.value = pickedTag;

            document.querySelectorAll(".urgent-quick-btn").forEach((b) => {
                b.classList.toggle("active", b === btn);
            });
            renderNotices();
        });
    });

    document.querySelectorAll("#notice-link-presets [data-preset-url]").forEach((chip) => {
        chip.addEventListener("click", () => {
            const urlInput = document.getElementById("notice-link-url");
            const labelInput = document.getElementById("notice-link-label");
            if (urlInput) urlInput.value = chip.getAttribute("data-preset-url") || "";
            if (labelInput) labelInput.value = chip.getAttribute("data-preset-label") || "";
        });
    });

    document.querySelectorAll("#notice-template-presets [data-tpl-title]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const badgeSel = document.getElementById("notice-badge-select");
            const titleInp = document.getElementById("notice-title-input");
            const bodyInp = document.getElementById("notice-body-input");
            if (badgeSel) badgeSel.value = btn.getAttribute("data-tpl-badge") || "Circular";
            if (titleInp) titleInp.value = btn.getAttribute("data-tpl-title") || "";
            if (bodyInp) bodyInp.value = btn.getAttribute("data-tpl-body") || "";
        });
    });

    document.getElementById("print-circular-btn")?.addEventListener("click", () => {
        const n = activeViewedNotice;
        if (!n) return;
        const wingTitle = getWingDisplayName(n.adminType || "Core Committee");
        const refCode = String(n.id || "CIR-2026").replace(/^notice_/i, "FEA-UK/");
        const setTxt = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.innerText = val;
        };

        setTxt("print-letter-office", `From the Office of ${wingTitle} • fea.uttarakhand@gmail.com`);
        setTxt("print-letter-ref", `Ref. No.: ${refCode.toUpperCase()} (${String(n.badge || "CIRCULAR").toUpperCase()})`);
        setTxt("print-letter-date", `Date: ${n.date || ""}`);
        setTxt("print-letter-wing", `${wingTitle.toUpperCase()} • FEA UTTARAKHAND`);
        setTxt("print-letter-deadline", n.deadline ? `Deadline / Valid Till: ${n.deadline}` : "");
        setTxt("print-letter-subject", `SUBJECT: ${n.title || "OFFICIAL CIRCULAR"}`);
        setTxt("print-letter-body", n.body || "");

        const sigBox = document.getElementById("print-letter-signatories");
        if (sigBox) {
            sigBox.innerHTML = renderSignatoryStackHTML(getNoticeSignatories(n), "notice-issuer-item");
        }

        const prevDocTitle = document.title;
        const safeFileTitle = (n.title || "FEA-Official-Notice").trim().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
        document.title = `${safeFileTitle}-FEA-Uttarakhand`;

        window.print();

        setTimeout(() => {
            document.title = prevDocTitle;
        }, 800);
    });
});