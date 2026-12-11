// events.js — Firebase Live Events (`fea_2026_events`) + Admin Login + Publish / Edit / Delete
document.addEventListener("DOMContentLoaded", () => {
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

    const LOCAL_EVENTS_KEY = "fea_2026_custom_events_v1";
    const ADMIN_SESSION_KEY = "fea_2026_admin_session";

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

    const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

    let allEvents = [];
    let currentAdmin = null;
    let editingEvent = null;
    let activePhase = "all";
    let searchQuery = "";
    let hasSyncedOnce = false;

    let db = null, fbRef = null, fbPush = null, fbSet = null, fbRemove = null;
    let fbAuth = null, fbSignIn = null, fbSignOut = null;

    const ongoingStack = document.getElementById("events-ongoing-stack");
    const closedStack = document.getElementById("events-closed-stack");
    const upcomingStack = document.getElementById("events-upcoming-stack");
    const totalCountEl = document.getElementById("events-total-count");
    const modalEl = document.getElementById("event-detail-modal");
    const closeModalBtn = document.getElementById("close-event-detail-modal");
    const pills = document.querySelectorAll("#events-filter-pills .wing-pill");
    const searchEl = document.getElementById("events-search-input");
    const toastEl = document.getElementById("vote-toast");

    const openLoginBtn = document.getElementById("open-ev-admin-login-btn");
    const openPostBtn = document.getElementById("open-post-event-btn");
    const logoutBtn = document.getElementById("ev-admin-logout-btn");
    const sessionInfoEl = document.getElementById("ev-admin-session-info");
    const sessionLabelEl = document.getElementById("ev-admin-session-label");
    const loginModal = document.getElementById("ev-admin-login-modal");
    const loginForm = document.getElementById("ev-admin-login-form");
    const loginErrorEl = document.getElementById("ev-admin-login-error");
    const postModal = document.getElementById("post-event-modal");
    const postForm = document.getElementById("post-event-form");
    const postHeadingEl = document.getElementById("post-event-modal-heading");
    const postSubmitBtn = document.getElementById("post-event-submit-btn");
    const publisherWingBadge = document.getElementById("ev-publisher-wing-badge");

    function showToast(msg) {
        if (!toastEl) return;
        toastEl.innerText = msg;
        toastEl.classList.add("show");
        setTimeout(() => toastEl.classList.remove("show"), 3200);
    }

    function escapeHTML(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function getWingDisplayName(wing) {
        return wing === "Board of Directors" ? "Executive Council" : (wing || "Core Committee");
    }

    function formatDateFromISO(isoStr) {
        if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) {
            const now = new Date();
            return `${String(now.getDate()).padStart(2, "0")} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
        }
        const [y, m, d] = isoStr.split("-").map(Number);
        const dt = new Date(y, (m || 1) - 1, d || 1);
        return `${String(dt.getDate()).padStart(2, "0")} ${MONTHS[dt.getMonth()]} ${dt.getFullYear()}`;
    }

    function numericTsFromISO(isoStr) {
        if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) {
            const now = new Date();
            return Number(`${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`);
        }
        return Number(isoStr.replace(/-/g, ""));
    }

    function canManageEvent(ev) {
        if (!currentAdmin || !currentAdmin.wing) return false;
        if (currentAdmin.wing === "Core Committee" || currentAdmin.wing === "Board of Directors") return true;
        return ev.adminType === currentAdmin.wing;
    }

    function updateAdminUI() {
        try {
            if (!currentAdmin) {
                const s = JSON.parse(localStorage.getItem(ADMIN_SESSION_KEY) || "null");
                if (s && s.wing) currentAdmin = s;
            }
        } catch (e) {}

        if (currentAdmin && currentAdmin.wing) {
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
        renderEvents();
    }

    function getPhaseMeta(phase) {
        const p = String(phase || "upcoming").toLowerCase();
        if (p === "ongoing") return { slug: "ongoing", label: "Ongoing", badgeClass: "badge-ongoing", cardClass: "status-ongoing" };
        if (p === "closed") return { slug: "closed", label: "Closed", badgeClass: "badge-closed", cardClass: "status-closed" };
        return { slug: "upcoming", label: "Upcoming", badgeClass: "badge-upcoming", cardClass: "status-upcoming" };
    }

    function renderEvents() {
        if (!ongoingStack || !closedStack || !upcomingStack) return;

        const filtered = allEvents
            .filter(ev => {
                const meta = getPhaseMeta(ev.phase);
                const matchPhase = activePhase === "all" || meta.slug === activePhase;
                const hay = `${ev.title} ${ev.submeta} ${ev.desc} ${ev.venue} ${ev.lead} ${ev.date}`.toLowerCase();
                const matchSearch = !searchQuery || hay.includes(searchQuery);
                return matchPhase && matchSearch;
            })
            .sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0));

        if (totalCountEl) totalCountEl.innerText = String(allEvents.length);

        ongoingStack.innerHTML = "";
        closedStack.innerHTML = "";
        upcomingStack.innerHTML = "";

        const buckets = { ongoing: [], closed: [], upcoming: [] };
        filtered.forEach(ev => {
            const meta = getPhaseMeta(ev.phase);
            buckets[meta.slug].push(ev);
        });

        const renderBucket = (container, list, emptyWaitText) => {
            if (list.length === 0) {
                const msg = !hasSyncedOnce
                    ? "Loading events from Firebase... Please wait up to 10 seconds."
                    : emptyWaitText;
                container.innerHTML = `<div style="padding: 18px 14px; border-radius: 12px; background: rgba(255,255,255,0.04); border: 1px dashed rgba(212,175,55,0.35); color: #cbd5e1; font-size: 0.82rem; text-align: center;">${msg}</div>`;
                return;
            }
            list.forEach(ev => {
                const meta = getPhaseMeta(ev.phase);
                const key = ev.firebaseKey || ev.id;
                const adminBtns = canManageEvent(ev)
                    ? `<div class="notice-admin-btns" style="margin-top: 10px; display: flex; gap: 8px;">
                            <button type="button" class="notice-edit-btn ev-edit-btn" data-key="${escapeHTML(key)}">Edit</button>
                            <button type="button" class="notice-delete-btn ev-del-btn" data-key="${escapeHTML(key)}">Delete</button>
                       </div>`
                    : "";

                const art = document.createElement("article");
                art.className = `event-card ${meta.cardClass}`;
                art.setAttribute("data-phase", meta.slug);
                art.setAttribute("data-key", key);
                art.innerHTML = `
                    <div class="event-left-meta">
                        <span class="event-status-badge ${meta.badgeClass}">${meta.label}</span>
                        <div class="event-date-box">${escapeHTML(ev.date || "")}</div>
                    </div>
                    <div>
                        <h3>${escapeHTML(ev.title || "")}</h3>
                        <div class="event-submeta">${escapeHTML(ev.submeta || "")}</div>
                        <p>${escapeHTML(ev.desc || "")}</p>
                        <span class="event-card-cta">Click for Full Details ↗</span>
                        ${adminBtns}
                    </div>
                `;
                container.appendChild(art);
            });
        };

        renderBucket(ongoingStack, buckets.ongoing, "No ongoing events listed right now.");
        renderBucket(closedStack, buckets.closed, "No closed events listed right now.");
        renderBucket(upcomingStack, buckets.upcoming, "No upcoming events listed right now.");
    }

    function openEventModal(ev) {
        if (!ev || !modalEl) return;
        const meta = getPhaseMeta(ev.phase);
        const statusEl = document.getElementById("ev-modal-status");
        if (statusEl) {
            statusEl.textContent = meta.label;
            statusEl.className = "event-status-badge " + meta.badgeClass;
        }
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        setTxt("ev-modal-date", ev.date || "");
        setTxt("ev-modal-title", ev.title || "");
        setTxt("ev-modal-submeta", ev.submeta || "");
        setTxt("ev-modal-venue", ev.venue || "Dehradun, Uttarakhand");
        setTxt("ev-modal-timing", ev.timing || "As Scheduled");
        setTxt("ev-modal-lead", ev.lead || getWingDisplayName(ev.adminType));
        setTxt("ev-modal-desc", ev.desc || "");

        const ptsEl = document.getElementById("ev-modal-points");
        if (ptsEl) {
            const pts = Array.isArray(ev.points)
                ? ev.points
                : String(ev.pointsText || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
            ptsEl.innerHTML = pts.map(p => `<li>${escapeHTML(p)}</li>`).join("");
        }

        const linkEl = document.getElementById("ev-modal-action-link");
        if (linkEl) {
            linkEl.href = ev.actionHref || "notices.html";
            linkEl.textContent = ev.actionLabel || "Open Related Portal ↗";
        }

        modalEl.classList.add("active");
        modalEl.style.display = "flex";
        document.body.style.overflow = "hidden";
    }

    function closeEventModal() {
        if (!modalEl) return;
        modalEl.classList.remove("active");
        modalEl.style.display = "";
        document.body.style.overflow = "auto";
    }

    closeModalBtn?.addEventListener("click", closeEventModal);
    modalEl?.addEventListener("click", (e) => {
        if (e.target === modalEl) closeEventModal();
    });

    function openCreateEventModal() {
        if (!currentAdmin) return;
        editingEvent = null;
        postForm?.reset();
        if (postHeadingEl) postHeadingEl.innerText = "Publish Official Event";
        if (postSubmitBtn) postSubmitBtn.innerText = "Publish Event Live";
        if (publisherWingBadge) publisherWingBadge.innerText = `Authorized Wing: ${getWingDisplayName(currentAdmin.wing)}`;
        if (postModal) {
            postModal.style.display = "flex";
            postModal.classList.add("active");
            document.body.style.overflow = "hidden";
        }
    }

    function openEditEventModal(ev) {
        if (!currentAdmin || !canManageEvent(ev)) return;
        editingEvent = ev;
        document.getElementById("ev-phase-select").value = getPhaseMeta(ev.phase).slug;
        document.getElementById("ev-date-iso-input").value = ev.dateISO || "";
        document.getElementById("ev-title-input").value = ev.title || "";
        document.getElementById("ev-submeta-input").value = ev.submeta || "";
        document.getElementById("ev-venue-input").value = ev.venue || "";
        document.getElementById("ev-timing-input").value = ev.timing || "";
        document.getElementById("ev-lead-input").value = ev.lead || "";
        document.getElementById("ev-desc-input").value = ev.desc || "";
        const ptsStr = Array.isArray(ev.points) ? ev.points.join("\n") : (ev.pointsText || "");
        document.getElementById("ev-points-input").value = ptsStr;
        document.getElementById("ev-action-href-input").value = ev.actionHref || "";
        document.getElementById("ev-action-label-input").value = ev.actionLabel || "";

        if (postHeadingEl) postHeadingEl.innerText = "Edit Official Event";
        if (postSubmitBtn) postSubmitBtn.innerText = "Save Event Changes";
        if (publisherWingBadge) publisherWingBadge.innerText = `Editing (${getWingDisplayName(ev.adminType)})`;
        if (postModal) {
            postModal.style.display = "flex";
            postModal.classList.add("active");
            document.body.style.overflow = "hidden";
        }
    }

    function closePostEventModal() {
        editingEvent = null;
        postForm?.reset();
        if (postModal) {
            postModal.classList.remove("active");
            postModal.style.display = "";
            document.body.style.overflow = "auto";
        }
    }

    async function handleDeleteEvent(key) {
        const target = allEvents.find(e => (e.firebaseKey || e.id) === key);
        if (!target || !canManageEvent(target)) {
            showToast("Permission denied");
            return;
        }
        if (!confirm(`Delete event "${target.title}"?`)) return;

        if (db && fbRemove) {
            try {
                await fbRemove(fbRef(db, `fea_2026_events/${key}`));
                showToast("Event deleted from Firebase");
                return;
            } catch (err) {
                console.error("Firebase event delete failed:", err);
            }
        }
        allEvents = allEvents.filter(e => (e.firebaseKey || e.id) !== key);
        localStorage.setItem(LOCAL_EVENTS_KEY, JSON.stringify(allEvents));
        renderEvents();
        showToast("Event deleted");
    }

    // Card click + Edit / Delete delegation
    document.getElementById("events-list")?.addEventListener("click", (e) => {
        const editBtn = e.target.closest(".ev-edit-btn");
        if (editBtn) {
            e.stopPropagation();
            const key = editBtn.getAttribute("data-key");
            const target = allEvents.find(ev => (ev.firebaseKey || ev.id) === key);
            if (target) openEditEventModal(target);
            return;
        }
        const delBtn = e.target.closest(".ev-del-btn");
        if (delBtn) {
            e.stopPropagation();
            const key = delBtn.getAttribute("data-key");
            if (key) handleDeleteEvent(key);
            return;
        }
        const card = e.target.closest(".event-card");
        if (card) {
            const key = card.getAttribute("data-key");
            const target = allEvents.find(ev => (ev.firebaseKey || ev.id) === key);
            if (target) openEventModal(target);
        }
    });

    // Admin Login / Logout / Post Modal Handlers
    const togglePassBtn = document.getElementById("toggle-ev-admin-pass");
    const adminPassInput = document.getElementById("ev-admin-pass-input");
    togglePassBtn?.addEventListener("click", () => {
        const isHidden = adminPassInput.type === "password";
        adminPassInput.type = isHidden ? "text" : "password";
        togglePassBtn.innerText = isHidden ? "Hide" : "Show";
    });

    openLoginBtn?.addEventListener("click", () => {
        if (loginErrorEl) loginErrorEl.style.display = "none";
        if (loginModal) {
            loginModal.style.display = "flex";
            loginModal.classList.add("active");
            document.body.style.overflow = "hidden";
        }
    });

    document.getElementById("close-ev-admin-login")?.addEventListener("click", () => {
        if (loginModal) {
            loginModal.classList.remove("active");
            loginModal.style.display = "";
            document.body.style.overflow = "auto";
        }
    });

    loginModal?.addEventListener("click", (e) => {
        if (e.target === loginModal) {
            loginModal.classList.remove("active");
            loginModal.style.display = "";
            document.body.style.overflow = "auto";
        }
    });

    loginForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (loginErrorEl) loginErrorEl.style.display = "none";
        const wing = document.getElementById("ev-admin-role-select").value;
        let enteredId = document.getElementById("ev-admin-id-input").value.trim().toLowerCase();
        const enteredPass = adminPassInput.value.trim();
        if (!enteredId.includes("@")) enteredId += "@fea.in";

        if (WING_EMAILS[wing] !== enteredId) {
            if (loginErrorEl) {
                loginErrorEl.innerText = "Admin ID does not match the selected wing.";
                loginErrorEl.style.display = "block";
            }
            return;
        }

        try {
            await fbSignIn(fbAuth, enteredId, enteredPass);
            e.target.reset();
            loginModal.classList.remove("active");
            loginModal.style.display = "";
            document.body.style.overflow = "auto";
            showToast(`Logged in as ${getWingDisplayName(wing)} Admin`);
        } catch (err) {
            if (loginErrorEl) {
                loginErrorEl.innerText = "Invalid Admin ID or Passcode.";
                loginErrorEl.style.display = "block";
            }
        }
    });

    logoutBtn?.addEventListener("click", async () => {
        if (fbAuth && fbSignOut) await fbSignOut(fbAuth);
        currentAdmin = null;
        editingEvent = null;
        localStorage.removeItem(ADMIN_SESSION_KEY);
        updateAdminUI();
        showToast("Admin logged out");
    });

    openPostBtn?.addEventListener("click", openCreateEventModal);
    document.getElementById("close-post-event")?.addEventListener("click", closePostEventModal);
    postModal?.addEventListener("click", (e) => {
        if (e.target === postModal) closePostEventModal();
    });

    postForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!currentAdmin) {
            showToast("Please login as an admin first");
            return;
        }

        const phase = document.getElementById("ev-phase-select").value || "upcoming";
        const dateISO = document.getElementById("ev-date-iso-input").value.trim();
        const title = document.getElementById("ev-title-input").value.trim();
        const submeta = document.getElementById("ev-submeta-input").value.trim();
        const venue = document.getElementById("ev-venue-input").value.trim();
        const timing = document.getElementById("ev-timing-input").value.trim();
        const lead = document.getElementById("ev-lead-input").value.trim();
        const desc = document.getElementById("ev-desc-input").value.trim();
        const pointsRaw = document.getElementById("ev-points-input").value.trim();
        const actionHref = document.getElementById("ev-action-href-input").value.trim();
        const actionLabel = document.getElementById("ev-action-label-input").value.trim();

        if (!title || !desc) return;

        const points = pointsRaw ? pointsRaw.split(/\r?\n/).map(s => s.trim()).filter(Boolean) : [];
        const payload = {
            id: editingEvent ? editingEvent.id : ("ev_" + Date.now()),
            phase,
            dateISO,
            date: formatDateFromISO(dateISO),
            ts: numericTsFromISO(dateISO),
            title,
            submeta: submeta || `Dehradun • ${getWingDisplayName(currentAdmin.wing)}`,
            venue: venue || "Dehradun, Uttarakhand",
            timing: timing || "As Scheduled",
            lead: lead || getWingDisplayName(currentAdmin.wing),
            desc,
            points,
            actionHref: actionHref || "notices.html",
            actionLabel: actionLabel || "View Notice Board ↗",
            adminType: editingEvent ? editingEvent.adminType : currentAdmin.wing,
            updatedAt: Date.now()
        };

        if (editingEvent) {
            const targetKey = editingEvent.firebaseKey || editingEvent.id;
            if (db && fbSet) {
                try {
                    await fbSet(fbRef(db, `fea_2026_events/${targetKey}`), payload);
                    closePostEventModal();
                    showToast("Event updated live in Firebase");
                    return;
                } catch (err) {
                    console.error("Firebase event update failed:", err);
                }
            }
            allEvents = allEvents.map(ev => (ev.firebaseKey || ev.id) === targetKey ? { ...payload, firebaseKey: targetKey } : ev);
            localStorage.setItem(LOCAL_EVENTS_KEY, JSON.stringify(allEvents));
            renderEvents();
            closePostEventModal();
            showToast("Event updated");
            return;
        }

        if (db && fbPush) {
            try {
                await fbPush(fbRef(db, "fea_2026_events"), payload);
                closePostEventModal();
                showToast("New Event Published Live!");
                return;
            } catch (err) {
                console.error("Firebase event push failed:", err);
            }
        }
        allEvents.unshift(payload);
        localStorage.setItem(LOCAL_EVENTS_KEY, JSON.stringify(allEvents));
        renderEvents();
        closePostEventModal();
        showToast("Event Published");
    });

    pills.forEach(btn => {
        btn.addEventListener("click", () => {
            pills.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activePhase = btn.getAttribute("data-phase") || "all";
            renderEvents();
        });
    });

    searchEl?.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        renderEvents();
    });

    async function initEventsFirebase() {
        try {
            const cached = JSON.parse(localStorage.getItem(LOCAL_EVENTS_KEY) || "[]");
            if (Array.isArray(cached) && cached.length > 0) {
                allEvents = cached;
            }
        } catch (e) {}
        renderEvents();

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

            onValue(ref(db, "fea_2026_events"), (snap) => {
                hasSyncedOnce = true;
                const raw = snap.val() || {};
                allEvents = Object.entries(raw)
                    .filter(([, v]) => v && !v.deleted && v.title)
                    .map(([key, v]) => ({ ...v, firebaseKey: key }));
                localStorage.setItem(LOCAL_EVENTS_KEY, JSON.stringify(allEvents));
                renderEvents();
            });
        } catch (err) {
            console.error("Events Firebase sync error:", err);
            hasSyncedOnce = true;
            renderEvents();
        }
    }

    updateAdminUI();
    initEventsFirebase();
});
