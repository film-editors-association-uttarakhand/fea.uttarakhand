// admin.js — Unified Admin Login + Live Member Verification Audit
document.addEventListener("DOMContentLoaded", () => {
    const ADMIN_SESSION_KEY = "fea_2026_admin_session";
    const VERIFY_LOCAL_KEY = "fea_2026_verifications_local_v1";

    const ADMIN_CREDENTIALS = {
        "Core Committee": { id: "cc", aliases: ["cc", "cc@fea.in"], pass: "FEA@Core2026" },
        "Editorial Directorate": { id: "ed", aliases: ["ed", "ed@fea.in"], pass: "FEA@Edit2026" },
        "Graphic Designer": { id: "gd", aliases: ["gd", "gd@fea.in"], pass: "FEA@Design2026" }
    };

    const firebaseConfig = {
        apiKey: "AIzaSyC7iCcElQL-XNuaGh6DRWVhc3phR-BYpV4",
        authDomain: "fea-voting2026.firebaseapp.com",
        databaseURL: "https://fea-voting2026-default-rtdb.asia-southeast1.firebasedatabase.app",
        projectId: "fea-voting2026",
        storageBucket: "fea-voting2026.firebasestorage.app",
        messagingSenderId: "509840519426",
        appId: "1:509840519426:web:1295c7f5f61f7afa61121b"
    };

    const memberRegistry = [
        { id: "FEA-CC1794", name: "Narendra Negi", role: "President", directorate: "Core Committee" },
        { id: "FEA-CC9651", name: "Ronish", role: "Vice President", directorate: "Core Committee" },
        { id: "FEA-CC2984", name: "Sarvesh Kushwaha", role: "Secretary & Executive Director", directorate: "Core Committee / Editorial" },
        { id: "FEA-CC5669", name: "Hemchand Pandey", role: "Joint Secretary", directorate: "Core Committee" },
        { id: "FEA-CC5424", name: "Sumit", role: "General Secretary", directorate: "Core Committee" },
        { id: "FEA-CC3436", name: "Inder Singh", role: "Treasurer", directorate: "Core Committee" },
        { id: "FEA-CC3675", name: "Pankaj Sharma", role: "CTO / IT Head", directorate: "Core Committee" },
        { id: "FEA-CC6883", name: "Manish Tiwari", role: "Joint Treasurer", directorate: "Core Committee" },
        { id: "FEA-CC4781", name: "Priya Rawat", role: "Chief Legal Advisor", directorate: "Core Committee" },
        { id: "FEA-CC7230", name: "Rohit Chauhan", role: "Membership Director", directorate: "Core Committee" },
        { id: "FEA-CC7800", name: "Vivek Singh", role: "Event Logistics Head", directorate: "Core Committee" },
        { id: "FEA-CC3378", name: "Neha Karki", role: "PR & Communications Head", directorate: "Core Committee" },
        { id: "FEA-ED2481", name: "Sarvesh Kushwaha", role: "Executive Director & Secretary", directorate: "Editorial Directorate" },
        { id: "FEA-ED6951", name: "Deepak", role: "Post-Production Supervisor", directorate: "Editorial Directorate" },
        { id: "FEA-ED9452", name: "Ankit Khanduri", role: "Lead Narrative Assembly Editor", directorate: "Editorial Directorate" },
        { id: "FEA-ED3205", name: "Anurag Shukla", role: "Trailer & Promo Editorial Supervisor", directorate: "Editorial Directorate" },
        { id: "FEA-ED4446", name: "Meenakshi Bhatt", role: "Archival & Documentary Lead Editor", directorate: "Editorial Directorate" },
        { id: "FEA-ED3053", name: "Abhishek Yadav", role: "Master Conform & Finishing Supervisor", directorate: "Editorial Directorate" },
        { id: "FEA-ED1013", name: "Saurabh Panwar", role: "Multi-Cam Editorial Lead", directorate: "Editorial Directorate" },
        { id: "FEA-ED8577", name: "Ritu Srivastava", role: "QC & Delivery Supervisor", directorate: "Editorial Directorate" },
        { id: "FEA-ED6859", name: "Niharika", role: "Associate Editor", directorate: "Editorial Directorate" },
        { id: "FEA-ED8065", name: "Payal Rawat", role: "Post-Producer", directorate: "Editorial Directorate" },
        { id: "FEA-ED7725", name: "Varun", role: "Project Coordinator", directorate: "Editorial Directorate" },
        { id: "FEA-ED2323", name: "Pranit Bisht", role: "Resource Person", directorate: "Editorial Directorate" },
        { id: "FEA-ED3696", name: "Prerna", role: "Colorist / DI", directorate: "Editorial Directorate" },
        { id: "FEA-ED3780", name: "Sarthak", role: "Cinematics Supervisor", directorate: "Editorial Directorate" },
        { id: "FEA-ED8853", name: "Aryan", role: "GFX Supervisor", directorate: "Editorial Directorate" },
        { id: "FEA-ED7945", name: "Mallika Arora", role: "SFX Supervisor", directorate: "Editorial Directorate" },
        { id: "FEA-ED9527", name: "Sunita Dandriyal", role: "VFX Supervisor", directorate: "Editorial Directorate" },
        { id: "FEA-ED5402", name: "Nandini Nautiyal", role: "Supervising Editor", directorate: "Editorial Directorate" },
        { id: "FEA-ED2090", name: "Neha Sharma", role: "Assistant Editor", directorate: "Editorial Directorate" },
        { id: "FEA-GD5724", name: "Sneha Rana", role: "Creative Director", directorate: "Creative Directorate" },
        { id: "FEA-GD4984", name: "Prashant", role: "Motion Graphic Designer", directorate: "Creative Directorate" },
        { id: "FEA-GD4399", name: "Sachin", role: "Production Artist", directorate: "Creative Directorate" },
        { id: "FEA-GD7679", name: "Devika Bora", role: "Post-Production Designer", directorate: "Creative Directorate" },
        { id: "FEA-GD5544", name: "Arjun Bisht", role: "3D Motion Artist", directorate: "Creative Directorate" },
        { id: "FEA-GD7372", name: "Priyanshi Joshi", role: "Concept Artist", directorate: "Creative Directorate" },
        { id: "FEA-GD4987", name: "Udit Sharma", role: "Post-Concept Artist", directorate: "Creative Directorate" },
        { id: "FEA-GD5134", name: "Divyansh", role: "Visualizer", directorate: "Creative Directorate" },
        { id: "FEA-GD9710", name: "Sanyam", role: "Associate Graphic Designer", directorate: "Creative Directorate" },
        { id: "FEA-GD6690", name: "Shailendra Singh", role: "Assistant Graphic Designer", directorate: "Creative Directorate" },
        { id: "FEA-GD2893", name: "Rohan Mishra", role: "Lead Matte Painter", directorate: "Creative Directorate" },
        { id: "FEA-GD3478", name: "Simran Bisht", role: "UI/UX Screen Designer", directorate: "Creative Directorate" },
        { id: "FEA-GD3779", name: "Kunal Pandey", role: "Cinematic Calligrapher", directorate: "Creative Directorate" },
        { id: "FEA-GD9666", name: "Kavita Rautela", role: "Storyboard Illustrator", directorate: "Creative Directorate" },
        { id: "FEA-GD5011", name: "Amit Rajput", role: "Texture & LookDev Artist", directorate: "Creative Directorate" }
    ];

    let currentAdmin = JSON.parse(sessionStorage.getItem(ADMIN_SESSION_KEY) || "null");
    let verifiedRecords = JSON.parse(localStorage.getItem(VERIFY_LOCAL_KEY) || "{}");
    let auditFilter = "all";
    let auditSearch = "";

    const loginSection = document.getElementById("admin-login-section");
    const dashboardSection = document.getElementById("admin-dashboard-section");
    const loginForm = document.getElementById("unified-admin-login-form");
    const roleSelect = document.getElementById("unified-role-select");
    const idInput = document.getElementById("unified-id-input");
    const passInput = document.getElementById("unified-pass-input");
    const togglePassBtn = document.getElementById("toggle-unified-pass");
    const loginError = document.getElementById("unified-login-error");
    const sessionLabel = document.getElementById("unified-session-label");
    const logoutBtn = document.getElementById("unified-logout-btn");
    const exportCsvBtn = document.getElementById("unified-export-csv-btn");
    const auditTableBody = document.getElementById("audit-table-body");
    const auditTotalEl = document.getElementById("audit-total-count");
    const auditVerifiedEl = document.getElementById("audit-verified-count");
    const auditUnverifiedEl = document.getElementById("audit-unverified-count");
    const toastEl = document.getElementById("vote-toast");

    function showToast(msg) {
        if (!toastEl) return;
        toastEl.innerText = msg;
        toastEl.classList.add("show");
        setTimeout(() => toastEl.classList.remove("show"), 3000);
    }

    function isVerified(id) {
        return Boolean(verifiedRecords[id] && verifiedRecords[id].verified);
    }

    function renderAuditTable() {
        if (!auditTableBody) return;
        let vCount = 0;
        memberRegistry.forEach(m => { if (isVerified(m.id)) vCount++; });
        if (auditTotalEl) auditTotalEl.innerText = memberRegistry.length;
        if (auditVerifiedEl) auditVerifiedEl.innerText = vCount;
        if (auditUnverifiedEl) auditUnverifiedEl.innerText = memberRegistry.length - vCount;

        const rows = memberRegistry.filter(m => {
            const ver = isVerified(m.id);
            const matchFilter = auditFilter === "all" || (auditFilter === "verified" && ver) || (auditFilter === "unverified" && !ver);
            const hay = `${m.id} ${m.name} ${m.role} ${m.directorate}`.toLowerCase();
            return matchFilter && (!auditSearch || hay.includes(auditSearch));
        });

        auditTableBody.innerHTML = rows.length === 0
            ? `<tr><td colspan="6" style="text-align:center; color: var(--text-muted); padding: 24px;">No matching members found.</td></tr>`
            : rows.map(m => {
                const rec = verifiedRecords[m.id];
                const ver = Boolean(rec && rec.verified);
                return `
                    <tr>
                        <td><span class="member-id-pill">${m.id}</span></td>
                        <td><strong>${m.name}</strong><div style="font-size:0.75rem; color: var(--text-muted);">${m.role}</div></td>
                        <td>${m.directorate}</td>
                        <td><span class="audit-status-badge ${ver ? "verified" : "pending"}">${ver ? "✓ Verified" : "Not Verified"}</span></td>
                        <td><strong style="color: ${ver ? "#4ade80" : "#fbbf24"};">${ver ? "Up to 2027" : "Up to 2026"}</strong></td>
                        <td style="color: var(--text-muted); font-size: 0.82rem;">${ver ? (rec.verifiedDate || "Verified") : "—"}</td>
                    </tr>`;
            }).join("");
    }

    function updateUI() {
        if (currentAdmin) {
            loginSection.style.display = "none";
            dashboardSection.style.display = "block";
            sessionLabel.innerText = `Admin: ${currentAdmin.wing}`;
            renderAuditTable();
        } else {
            loginSection.style.display = "block";
            dashboardSection.style.display = "none";
        }
    }

    if (roleSelect && idInput) {
        roleSelect.addEventListener("change", () => {
            const suggested = ADMIN_CREDENTIALS[roleSelect.value]?.id;
            if (suggested) idInput.value = suggested;
        });
    }

    if (togglePassBtn && passInput) {
        togglePassBtn.addEventListener("click", () => {
            const hidden = passInput.type === "password";
            passInput.type = hidden ? "text" : "password";
            togglePassBtn.innerText = hidden ? "Hide" : "Show";
        });
    }

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        loginError.style.display = "none";
        const wing = roleSelect.value;
        const enteredId = idInput.value.trim().toLowerCase();
        const enteredPass = passInput.value.trim();

        const cred = ADMIN_CREDENTIALS[wing];
        if (cred && cred.aliases.includes(enteredId) && enteredPass === cred.pass) {
            currentAdmin = { wing, id: cred.id };
            sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(currentAdmin));
            e.target.reset();
            updateUI();
            showToast(`Logged in as ${wing} Admin`);
        } else {
            loginError.innerText = "Invalid Admin ID or Passcode for the selected wing.";
            loginError.style.display = "block";
        }
    });

    logoutBtn.addEventListener("click", () => {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        currentAdmin = null;
        updateUI();
        showToast("Admin logged out");
    });

    exportCsvBtn.addEventListener("click", () => {
        const rows = [["Member ID", "Name", "Role", "Directorate", "Status", "Validity", "Verified On"].join(",")];
        memberRegistry.forEach(m => {
            const rec = verifiedRecords[m.id];
            const ver = Boolean(rec && rec.verified);
            rows.push([m.id, `"${m.name}"`, `"${m.role}"`, `"${m.directorate}"`, ver ? "Verified" : "Not Verified", ver ? "Up to 2027" : "Up to 2026", ver ? (rec.verifiedDate || "") : ""].join(","));
        });
        const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "FEA_Verification_Audit_2026_2027.csv";
        a.click();
        URL.revokeObjectURL(url);
    });

    document.querySelectorAll("#audit-status-filters .filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#audit-status-filters .filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            auditFilter = btn.getAttribute("data-audit-filter");
            renderAuditTable();
        });
    });

    const searchInput = document.getElementById("audit-search-input");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            auditSearch = e.target.value.trim().toLowerCase();
            renderAuditTable();
        });
    }

    (async function syncVerifications() {
        try {
            const { initializeApp, getApps, getApp } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js");
            const { getDatabase, ref, onValue } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js");
            const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
            const db = getDatabase(app);
            onValue(ref(db, "fea_2026_verifications"), (snap) => {
                verifiedRecords = { ...verifiedRecords, ...(snap.val() || {}) };
                localStorage.setItem(VERIFY_LOCAL_KEY, JSON.stringify(verifiedRecords));
                if (currentAdmin) renderAuditTable();
            });
        } catch (err) {
            console.error("Admin Firebase sync fallback:", err);
        }
    })();

    updateUI();
});
