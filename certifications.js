// certifications.js — 650 Institutional Accreditations (Full Date + Month + Year + Original Posts Only)
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("certs-dynamic-container");
    const totalEl = document.getElementById("certs-total-count");
    const showingEl = document.getElementById("certs-showing-count");
    const emptyEl = document.getElementById("certs-empty-state");
    const searchInput = document.getElementById("certs-search");
    const subcatSelect = document.getElementById("certs-subcat-select");
    const prioritySelect = document.getElementById("certs-priority-select");
    const sortSelect = document.getElementById("certs-sort-select");
    const prevBtn = document.getElementById("prev-page-btn");
    const nextBtn = document.getElementById("next-page-btn");
    const pageIndicator = document.getElementById("page-indicator");
    const detailModal = document.getElementById("cert-detail-modal");
    const closeModalBtn = document.getElementById("close-cert-detail-modal");

    if (!container) return;

    const PAGE_SIZE = 24;

    const wings = [
        { key: "core", prefix: "UK-CC", count: 200 },
        { key: "editorial", prefix: "UK-ED", count: 250 },
        { key: "creative", prefix: "UK-GD", count: 200 }
    ];

    const priorityLevels = [
        { rank: 1, label: "P1 • Apex Honor" },
        { rank: 2, label: "P2 • National Standard" },
        { rank: 3, label: "P3 • Directorate Seal" },
        { rank: 4, label: "P4 • Technical Compliance" },
        { rank: 5, label: "P5 • Guild Recognition" }
    ];

    const years = ["2026", "2025", "2024", "2023", "2022", "2021"];
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

    const duoPoolsByDomain = {
        crossEditorialCreative: [
            "Sarvesh Kushwaha & Shivani Joshi",
            "Sarvesh Kushwaha & Sneha Rana"
        ],
        creativeOnly: [
            "Shivani Joshi & Sneha Rana"
        ],
        editorialOnly: [
            "Sarvesh Kushwaha & Ankit Khanduri",
            "Sarvesh Kushwaha & Deepak"
        ],
        coreOnly: [
            "Narendra Negi & Sarvesh Kushwaha",
            "Ronish & Sarvesh Kushwaha",
            "Narendra Negi & Ronish"
        ],
        sarveshOnly: [
            "Sarvesh Kushwaha (Secretary & Executive Director)"
        ]
    };

    const singleMembersPool = {
        core: [
            "Sarvesh Kushwaha (Secretary & Executive Director)",
            "Narendra Negi (President)",
            "Ronish (Vice President)",
            "Sumit (General Secretary)",
            "Hemchand Pandey (Joint Secretary)",
            "Priya Rawat (Chief Legal Advisor)",
            "Rohit Chauhan (Membership Director)",
            "Vivek Singh (Event Logistics Head)",
            "Neha Karki (PR & Communications Head)"
        ],
        editorial: [
            "Sarvesh Kushwaha (Executive Director)",
            "Deepak (Post-Production Supervisor)",
            "Ankit Khanduri (Lead Narrative Assembly Editor)",
            "Anurag Shukla (Trailer & Promo Supervisor)",
            "Meenakshi Bhatt (Archival & Documentary Editor)",
            "Abhishek Yadav (Master Conform & Finishing Supervisor)",
            "Saurabh Panwar (Multi-Cam Editorial Lead)",
            "Ritu Srivastava (QC & Delivery Supervisor)",
            "Niharika (Associate Editor)",
            "Payal Rawat (Post-Producer)",
            "Varun (Project Coordinator)",
            "Pranit Bisht (Resource Person)",
            "Prerna (Colorist / DI)",
            "Sarthak (Cinematics Supervisor)",
            "Aryan (GFX Supervisor)",
            "Mallika Arora (SFX Supervisor)",
            "Sunita Dandriyal (VFX Supervisor)",
            "Nandini Nautiyal (Supervising Editor)",
            "Neha Sharma (Assistant Editor)"
        ],
        creative: [
            "Shivani Joshi (Creative Director)",
            "Sneha Rana (Deputy Creative Director)",
            "Prashant (Motion Graphic Designer)",
            "Sachin (Production Artist)",
            "Devika Bora (Post-Production Designer)",
            "Arjun Bisht (3D Motion Artist)",
            "Priyanshi Joshi (Concept Artist)",
            "Udit Sharma (Post-Concept Artist)",
            "Divyansh (Visualizer)",
            "Sanyam (Associate Graphic Designer)",
            "Shailendra Singh (Assistant Graphic Designer)",
            "Rohan Mishra (Lead Matte Painter)",
            "Simran Bisht (UI/UX Screen Designer)",
            "Kunal Pandey (Cinematic Calligrapher)",
            "Kavita Rautela (Storyboard Illustrator)",
            "Amit Rajput (Texture & LookDev Artist)"
        ]
    };

    const wingSubCategories = {
        core: [
            {
                key: "community15k",
                label: "15,000+ Community & Network Expansion",
                duoDomain: "sarveshOnly",
                exclusiveLeader: "Sarvesh Kushwaha (Secretary & Executive Director)",
                topics: [
                    "15,000+ Post-Production Artist Network Unification Honor"
                ],
                why: "Solely spearheaded by Sarvesh Kushwaha — scaling FEA Uttarakhand from 600 members (2024) to 6,000 (Jan 2025), 10,000 (Dec 2025), and 15,000+ active artists (Sep 2026) alongside contributing a 70 TB post-production resource library",
                purpose: "Empowering grassroots editors, designers, and VFX artists across Uttarakhand with unified representation and open technical resources"
            },
            {
                key: "governance",
                label: "Governance & Guild Leadership",
                duoDomain: "coreOnly",
                topics: [
                    "State-Wide Creative Guild Governance & Ethics Charter",
                    "5-Year Institutional Milestone & Foundational Leadership Honor",
                    "Regional Filmmaker Representation & Policy Seal"
                ],
                why: "Establishing strong institutional governance, multi-division coordination, and state-wide post-production leadership",
                purpose: "Building a permanent collective protecting Uttarakhand's post-production professionals"
            },
            {
                key: "legal",
                label: "Legal & Contract Protection",
                duoDomain: "coreOnly",
                topics: [
                    "Freelance Contract & On-Screen Credit Protection Seal",
                    "Standardized Studio Pay Scale & Rights Charter",
                    "Intellectual Property & Workprint Security Accreditation"
                ],
                why: "Enforcing standardized post-production contracts, fair compensation, and guaranteed artist credits",
                purpose: "Protecting independent editors and designers from non-payment and uncredited commercial usage"
            },
            {
                key: "outreach",
                label: "Regional Chapters & Outreach",
                duoDomain: "sarveshOnly",
                exclusiveLeader: "Sarvesh Kushwaha (Secretary & Executive Director)",
                topics: [
                    "13-District Garhwal & Kumaon Chapter Expansion Honor",
                    "Verified Secretariat Registry & ID Audit Compliance",
                    "Grassroots Artist Onboarding & Mentorship Recognition"
                ],
                why: "Unifying regional membership hubs and verified registry audits across all 13 districts of Uttarakhand under Sarvesh Kushwaha's network expansion drive",
                purpose: "Connecting regional creators with Dehradun studio pipelines and verified guild credentials"
            },
            {
                key: "events",
                label: "Events, Galas & Media Relations",
                duoDomain: "crossEditorialCreative",
                topics: [
                    "Annual Creative Awards Gala & 4K Showcase Excellence",
                    "National Studio Alliance & Press Outreach Recognition",
                    "State-Wide Technical Clinic & Summit Logistics Seal"
                ],
                why: "Orchestrating the Annual FEA Creative Awards Gala, regional workshops, and national media outreach",
                purpose: "Spotlighting Uttarakhand's post-production talent before national production banners and festivals"
            }
        ],
        editorial: [
            {
                key: "vfx",
                label: "VFX Supervision & Compositing",
                duoDomain: "editorialOnly",
                topics: [
                    "Node-Based VFX Compositing & Clean-Plate Standard",
                    "Invisible Set Extension & Wire-Removal Accreditation",
                    "Theatrical Visual Effects Pipeline Governance Seal"
                ],
                why: "Advancing node-based compositing, clean-plate accuracy, and seamless CGI integration",
                purpose: "Delivering theatrical-grade visual effects workflows across regional and independent cinema"
            },
            {
                key: "gfx",
                label: "GFX & Motion Titles",
                duoDomain: "crossEditorialCreative",
                topics: [
                    "Broadcast & Theatrical Motion Graphics Excellence",
                    "Dynamic Opening Title Sequence & Lower-Third Standard",
                    "Kinetic Typography & Visual Overlay Accreditation"
                ],
                why: "Pioneering high-precision motion packages, title sequences, and broadcast graphics",
                purpose: "Elevating on-screen graphical polish and visual pacing across film and commercial edits"
            },
            {
                key: "sfx",
                label: "SFX & Spatial Audio",
                duoDomain: "editorialOnly",
                topics: [
                    "Spatial Dolby Atmos & -24 LKFS Audio Compliance Seal",
                    "Location Dialogue Restoration & Acoustic Hygiene Standard",
                    "Organic Foley & Surround Soundscape Accreditation"
                ],
                why: "Setting broadcast loudness compliance, clean dialogue restoration, and immersive Foley design",
                purpose: "Ensuring cinema-calibrated audio dynamics for theatrical DCP and streaming deliverables"
            },
            {
                key: "narrative",
                label: "Narrative, Trailer & Archival Editing",
                duoDomain: "editorialOnly",
                topics: [
                    "Theatrical Offline Narrative Assembly Excellence",
                    "High-Retention Trailer & Promo Editorial Standard",
                    "Himalayan Archival & Documentary Restoration Honor"
                ],
                why: "Excellence in feature narrative pacing, rhythmic theatrical trailers, and archival heritage restoration",
                purpose: "Strengthening storytelling craft across regional features, teasers, and documentary films"
            },
            {
                key: "color",
                label: "Color Grading / DI & Cinematics",
                duoDomain: "editorialOnly",
                topics: [
                    "ACEScct & Dolby Vision HDR Theatrical Pipeline Certification",
                    "DaVinci Resolve Wide-Gamut Color Science Benchmark",
                    "Rec.709 & P3-D65 Color Accuracy & Composition Seal"
                ],
                why: "Calibrating multi-camera sensor matching, HDR node trees, and cohesive visual framing",
                purpose: "Achieving consistent, cinema-grade tonal fidelity from camera capture to final master"
            },
            {
                key: "finishing",
                label: "Conform, Finishing & QC",
                duoDomain: "editorialOnly",
                topics: [
                    "Zero-Error Online Conform & Multiplex DCP Mastering Seal",
                    "8K RAW Multi-Editor Collaborative Workflow Accreditation",
                    "Zero-Artifact Broadcast & OTT Quality Control Charter"
                ],
                why: "Executing frame-accurate XML/AAF roundtrips, multi-cam syncing, and strict QC audits",
                purpose: "Eliminating technical mastering rejections across multiplex chains and OTT platforms"
            }
        ],
        creative: [
            {
                key: "keyart",
                label: "Key-Art & Theatrical Posters",
                duoDomain: "creativeOnly",
                topics: [
                    "Theatrical Key-Art & One-Sheet Print Pre-Press Seal",
                    "Unified Film Brand Identity & Campaign Direction Honor",
                    "CMYK Large-Format Outdoor & Billing Block Standard"
                ],
                why: "Redefining theatrical poster design, billing block integrity, and 300-DPI CMYK print standards",
                purpose: "Giving Uttarakhand cinema an iconic, cohesive visual identity across theatrical and outdoor releases"
            },
            {
                key: "matte",
                label: "Matte Painting & Environments",
                duoDomain: "creativeOnly",
                topics: [
                    "2.5D Photorealistic Matte Painting Accreditation",
                    "Himalayan Environment & World-Building Design Seal",
                    "Atmospheric Set Extension & Sky Replacement Standard"
                ],
                why: "Crafting photorealistic Himalayan landscapes, environment concepts, and 2.5D matte projections",
                purpose: "Expanding visual scale and environmental realism for independent and regional productions"
            },
            {
                key: "motion3d",
                label: "3D Motion & Title Craft",
                duoDomain: "crossEditorialCreative",
                topics: [
                    "3D Title Sequence & Volumetric Motion Mastery",
                    "Keyframe Animation & Smooth Transition Standard",
                    "Broadcast & Festival Promotional Motion Seal"
                ],
                why: "Creating custom 3D title cards, volumetric lighting, and fluid keyframe motion",
                purpose: "Delivering high-impact opening titles and promotional motion graphics for film campaigns"
            },
            {
                key: "calligraphy",
                label: "Calligraphy & Typography",
                duoDomain: "creativeOnly",
                topics: [
                    "Devanagari & Regional Script Calligraphy Heritage Honor",
                    "Custom Theatrical Display Lettering Accreditation",
                    "Editorial Typography & Social Campaign Identity Seal"
                ],
                why: "Designing bespoke Devanagari, Garhwali, and Kumaoni title calligraphy and typographic hierarchies",
                purpose: "Preserving cultural script authenticity while ensuring clear legibility from mobile to cinema screens"
            },
            {
                key: "storyboard",
                label: "Storyboarding & Pre-Visualization",
                duoDomain: "creativeOnly",
                topics: [
                    "Pre-Visualization & Shot-Blocking Animatic Seal",
                    "Script-to-Screen Concept Art & Lighting Study Honor",
                    "Action & VFX Sequence Blueprint Accreditation"
                ],
                why: "Translating complex scripts into shot-blocking storyboards, concept art, and 3D pre-viz animatics",
                purpose: "Enabling directors and cinematographers to lock camera framing and pacing prior to shoot day"
            },
            {
                key: "uiux",
                label: "UI/UX Screens & Design Assets",
                duoDomain: "creativeOnly",
                topics: [
                    "FUI & Holographic Screen Interface Design Standard",
                    "Curated Design Vault & Post-Production Polish Seal",
                    "High-Precision Vector Cleanup & Retouching Charter"
                ],
                why: "Developing futuristic on-screen FUI/HUD graphics, retouched key-art plates, and shared asset vaults",
                purpose: "Providing production teams with diegetic screen interfaces and commercial-grade design resources"
            }
        ]
    };

    const usedRefNumbers = new Set();
    function generateRandomRefNo(prefix, year, seedIndex) {
        let hash = (seedIndex * 2654435761) >>> 0;
        let num = (hash % 8999) + 1000;
        let candidate = `${prefix}-${num}-${year.slice(-2)}`;
        while (usedRefNumbers.has(candidate)) {
            num = ((num + 137) % 8999) + 1000;
            candidate = `${prefix}-${num}-${year.slice(-2)}`;
        }
        usedRefNumbers.add(candidate);
        return candidate;
    }

    function generateIssuedDate(year, seedIndex) {
        const maxMonthIdx = year === "2026" ? 11 : 12;
        const monthIdx = ((seedIndex * 7) + 3) % maxMonthIdx;
        const maxDay = (year === "2026" && monthIdx === 10) ? 28 : 28;
        const day = (((seedIndex * 13) + 5) % maxDay) + 1;
        const dayStr = String(day).padStart(2, "0");
        const monthStr = months[monthIdx];
        const sortStamp = Number(year) * 10000 + (monthIdx + 1) * 100 + day;
        return {
            fullDate: `${dayStr} ${monthStr} ${year}`,
            sortStamp
        };
    }

    const allCerts = [];
    let globalSeed = 101;
    let apexMilestoneCert = null;

    wings.forEach((w) => {
        const subcats = wingSubCategories[w.key];
        const singles = singleMembersPool[w.key];
        const standardSubcats = w.key === "core" ? subcats.filter((s) => s.key !== "community15k") : subcats;

        for (let i = 1; i <= w.count; i++) {
            const year = years[(i - 1) % years.length];
            const currentSeed = globalSeed++;
            const refNo = generateRandomRefNo(w.prefix, year, currentSeed);
            const dateInfo = generateIssuedDate(year, currentSeed);

            if (w.key === "core" && i === 1) {
                const milestone15k = subcats.find((s) => s.key === "community15k");
                apexMilestoneCert = {
                    refNo,
                    order: i,
                    wing: w.key,
                    subKey: milestone15k.key,
                    subLabel: milestone15k.label,
                    priorityRank: 1,
                    priorityLabel: "P1 • Apex Honor",
                    year: "2026",
                    fullDate: "05 DEC 2026",
                    sortStamp: 20260918,
                    title: milestone15k.topics[0],
                    ledBy: "Sarvesh Kushwaha (Secretary & Executive Director)",
                    why: milestone15k.why,
                    purpose: milestone15k.purpose
                };
                allCerts.push(apexMilestoneCert);
                continue;
            }

            const adjIndex = w.key === "core" ? i - 1 : i;
            const sub = standardSubcats[(adjIndex - 1) % standardSubcats.length];
            const topicIndex = Math.floor((adjIndex - 1) / standardSubcats.length) % sub.topics.length;
            const cycle = Math.floor((adjIndex - 1) / (standardSubcats.length * sub.topics.length)) + 1;
            const baseTopic = sub.topics[topicIndex];
            const priorityObj = priorityLevels[(adjIndex - 1) % priorityLevels.length];
            const title = cycle === 1 ? baseTopic : `${baseTopic} — Series ${cycle}`;

            const domainDuos = duoPoolsByDomain[sub.duoDomain] || duoPoolsByDomain.coreOnly;
            let ledBy;

            if (sub.exclusiveLeader) {
                ledBy = sub.exclusiveLeader;
            } else if (adjIndex <= 150) {
                if (adjIndex % 2 === 0) {
                    ledBy = singles[(Math.floor(adjIndex / 2) - 1) % singles.length];
                } else {
                    ledBy = domainDuos[Math.floor(adjIndex / 2) % domainDuos.length];
                }
            } else {
                ledBy = adjIndex % 3 === 0
                    ? singles[adjIndex % singles.length]
                    : domainDuos[adjIndex % domainDuos.length];
            }

            allCerts.push({
                refNo,
                order: i,
                wing: w.key,
                subKey: sub.key,
                subLabel: sub.label,
                priorityRank: priorityObj.rank,
                priorityLabel: priorityObj.label,
                year,
                fullDate: dateInfo.fullDate,
                sortStamp: dateInfo.sortStamp,
                title,
                ledBy,
                why: sub.why,
                purpose: sub.purpose
            });
        }
    });

    if (totalEl) totalEl.innerText = allCerts.length;

    let activeWing = "all";
    let activeSubcat = "all";
    let activePriority = "all";
    let sortMode = "priority";
    let query = "";
    let currentPage = 1;

    function openCertModal(cert) {
        if (!cert || !detailModal) return;
        const setText = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.innerText = val;
        };
        const setHtml = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.innerHTML = val;
        };

        setText("cert-modal-id", `Ref. No.: ${cert.refNo}`);
        setText("cert-modal-year", `Date Conferred: ${cert.fullDate}`);
        setText("cert-modal-division", cert.subLabel);
        setText("cert-modal-subject", `SUBJECT: ${cert.title.toUpperCase()}`);
        setHtml(
            "cert-modal-intro",
            `This official citation certifies that <strong>Film Editor's Association (FEA), Uttarakhand</strong> has been formally conferred with the <strong>${cert.title}</strong> on <strong>${cert.fullDate}</strong> in recognition of verified industry excellence.`
        );
        setText("cert-modal-ledby", cert.ledBy);
        setText("cert-modal-why", cert.why);
        setText("cert-modal-purpose", cert.purpose);
        setText("cert-modal-level", `${cert.priorityLabel} (${cert.fullDate})`);

        detailModal.style.display = "flex";
        detailModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeCertModal() {
        if (!detailModal) return;
        detailModal.classList.remove("active");
        detailModal.style.display = "none";
        document.body.style.overflow = "auto";
    }

    document.getElementById("apex-15k-banner")?.addEventListener("click", (e) => {
        e.preventDefault();
        if (apexMilestoneCert) openCertModal(apexMilestoneCert);
    });

    function populateSubcategorySelect() {
        if (!subcatSelect) return;
        let options = [];
        if (activeWing === "all") {
            Object.values(wingSubCategories).forEach((list) => {
                list.forEach((s) => options.push({ key: s.key, label: s.label }));
            });
        } else {
            options = wingSubCategories[activeWing].map((s) => ({ key: s.key, label: s.label }));
        }
        subcatSelect.innerHTML =
            `<option value="all">All Divisions</option>` +
            options.map((o) => `<option value="${o.key}">${o.label}</option>`).join("");
        subcatSelect.value = activeSubcat;
    }

    function renderCerts() {
        const filtered = allCerts
            .filter((c) => {
                const matchWing = activeWing === "all" || c.wing === activeWing;
                const matchSub = activeSubcat === "all" || c.subKey === activeSubcat;
                const matchPriority = activePriority === "all" || String(c.priorityRank) === activePriority;
                const hay = `${c.refNo} ${c.title} ${c.subLabel} ${c.priorityLabel} ${c.fullDate} ${c.ledBy} ${c.why} ${c.purpose}`.toLowerCase();
                const matchSearch = !query || hay.includes(query);
                return matchWing && matchSub && matchPriority && matchSearch;
            })
            .sort((a, b) => {
                if (sortMode === "newest") {
                    return b.sortStamp - a.sortStamp || a.priorityRank - b.priorityRank || a.order - b.order;
                }
                return a.priorityRank - b.priorityRank || b.sortStamp - a.sortStamp || a.order - b.order;
            });

        const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (currentPage > totalPages) currentPage = totalPages;

        const startIdx = (currentPage - 1) * PAGE_SIZE;
        const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

        if (showingEl) showingEl.innerText = filtered.length;
        if (emptyEl) emptyEl.style.display = filtered.length === 0 ? "block" : "none";

        if (pageIndicator) pageIndicator.innerText = `Page ${currentPage} of ${totalPages}`;
        if (prevBtn) prevBtn.disabled = currentPage <= 1;
        if (nextBtn) nextBtn.disabled = currentPage >= totalPages;

        container.innerHTML = pageItems
            .map(
                (c) => `
                <div class="reg-card ${c.priorityRank === 1 ? "apex" : ""}" data-ref-no="${c.refNo}">
                    <div class="reg-top">
                        <span class="reg-code">${c.refNo}</span>
                        <span class="reg-year-tag">${c.fullDate}</span>
                    </div>
                    <div class="reg-center-block">
                        <div class="reg-div-label">${c.subLabel}</div>
                        <h4>${c.title}</h4>
                        <p class="reg-sub">${c.why}</p>
                    </div>
                    <div class="reg-bottom">
                        <div class="reg-led">${c.ledBy}</div>
                        <div class="reg-action-row">
                            <span>${c.priorityLabel}</span>
                            <span class="reg-arrow">View Citation ↗</span>
                        </div>
                    </div>
                </div>
            `
            )
            .join("");
    }

    container.addEventListener("click", (e) => {
        const card = e.target.closest(".reg-card");
        if (!card) return;
        const cert = allCerts.find((c) => c.refNo === card.getAttribute("data-ref-no"));
        if (cert) openCertModal(cert);
    });

    closeModalBtn?.addEventListener("click", closeCertModal);

    detailModal?.addEventListener("click", (e) => {
        if (e.target === detailModal) closeCertModal();
    });

    document.querySelectorAll("#certs-filters .wing-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#certs-filters .wing-pill").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeWing = btn.getAttribute("data-wing");
            activeSubcat = "all";
            currentPage = 1;
            populateSubcategorySelect();
            renderCerts();
        });
    });

    subcatSelect?.addEventListener("change", (e) => {
        activeSubcat = e.target.value;
        currentPage = 1;
        renderCerts();
    });

    prioritySelect?.addEventListener("change", (e) => {
        activePriority = e.target.value;
        currentPage = 1;
        renderCerts();
    });

    sortSelect?.addEventListener("change", (e) => {
        sortMode = e.target.value;
        currentPage = 1;
        renderCerts();
    });

    searchInput?.addEventListener("input", (e) => {
        query = e.target.value.trim().toLowerCase();
        currentPage = 1;
        renderCerts();
    });

    prevBtn?.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderCerts();
            window.scrollTo({ top: 200, behavior: "smooth" });
        }
    });

    nextBtn?.addEventListener("click", () => {
        currentPage++;
        renderCerts();
        window.scrollTo({ top: 200, behavior: "smooth" });
    });

    populateSubcategorySelect();
    renderCerts();
});
