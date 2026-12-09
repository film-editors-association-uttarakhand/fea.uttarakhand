// script.js — Updated with FEA-SD, FEA-VX, Preserved Transfer IDs, Pre-Verified 2027 & Scoped Vault Search
document.addEventListener('DOMContentLoaded', () => {

    // 1. Safe Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({ top: targetElement.offsetTop - 70, behavior: 'smooth' });
            }
        });
    });

    // 2. Complete Member ID Registry (Core: CC, Editorial: ED, Creative: GD, Audio: SD, VFX: VX)
    const memberRegistry = [
        // Core Committee (FEA-CC)
        { id: "FEA-CC2951", name: "Narendra Negi", role: "President", directorate: "Core Committee", exp: "15+ Years" },
        { id: "FEA-CC6234", name: "Ronish", role: "Vice President", directorate: "Core Committee", exp: "10+ Years" },
        { id: "FEA-CC9233", name: "Sarvesh Kushwaha", role: "Managing Director & Executive Director", directorate: "Board of Directors / Editorial", exp: "5+ Years" },
        { id: "FEA-CC5418", name: "Karanveer Rawat", role: "Secretary", directorate: "Core Committee", exp: "4 Years" },
        { id: "FEA-CC9385", name: "Hemchand Pandey", role: "Joint Secretary", directorate: "Core Committee", exp: "7+ Years" },
        { id: "FEA-CC2681", name: "Sumit", role: "General Secretary", directorate: "Core Committee", exp: "8+ Years" },
        { id: "FEA-CC9042", name: "Priya Rawat", role: "Chief Legal Advisor", directorate: "Core Committee", exp: "4 Years" },
        { id: "FEA-CC8226", name: "Rohit Chauhan", role: "Membership Director", directorate: "Core Committee", exp: "3 Years" },
        { id: "FEA-CC4931", name: "Vivek Singh", role: "Event Logistics Head", directorate: "Core Committee", exp: "4 Years" },
        { id: "FEA-CC1041", name: "Neha Karki", role: "PR & Communications Head", directorate: "Core Committee", exp: "3 Years" },

        // Editorial Directorate (FEA-ED)
        { id: "FEA-ED2322", name: "Sarvesh Kushwaha", role: "Executive Director & Managing Director", directorate: "Editorial Directorate / Board", exp: "5+ Years" },
        { id: "FEA-ED4109", name: "Raghavendra Negi", role: "Deputy Executive Director", directorate: "Editorial Directorate", exp: "5 Years" },
        { id: "FEA-ED2814", name: "Deepak", role: "Post-Production Supervisor", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED5294", name: "Tanmay Pant", role: "Chief Grading Architect", directorate: "Editorial Directorate", exp: "5 Years" },
        { id: "FEA-ED5706", name: "Ankit Khanduri", role: "Lead Narrative Assembly Editor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED2606", name: "Anurag Shukla", role: "Trailer & Promo Editorial Supervisor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED8367", name: "Meenakshi Bhatt", role: "Archival & Documentary Lead Editor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED1188", name: "Abhishek Yadav", role: "Master Conform & Finishing Supervisor", directorate: "Editorial Directorate", exp: "3 Years" },
        { id: "FEA-ED9032", name: "Saurabh Panwar", role: "Multi-Cam Editorial Lead", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED6148", name: "Ritu Srivastava", role: "QC & Delivery Supervisor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED4444", name: "Niharika", role: "Associate Editor", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED7508", name: "Payal Rawat", role: "Post-Producer", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED5120", name: "Varun", role: "Project Coordinator", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED6696", name: "Pranit Bisht", role: "Resource Person", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED6843", name: "Prerna", role: "Colorist / DI", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED7492", name: "Ritika Bisht", role: "Junior Colorist", directorate: "Editorial Directorate", exp: "3 Years" },
        { id: "FEA-ED7166", name: "Sarthak", role: "Cinematics Supervisor", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED9414", name: "Aryan", role: "GFX Supervisor", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED2469", name: "Nandini Nautiyal", role: "Supervising Editor", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED9815", name: "Neha Sharma", role: "Assistant Editor", directorate: "Editorial Directorate", exp: "2+ Years" },

        // Creative / Graphic Design Directorate (FEA-GD)
        { id: "FEA-GD5786", name: "Shivani Joshi", role: "Creative Director", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD3190", name: "Sneha Rana", role: "Deputy Creative Director", directorate: "Creative Directorate", exp: "5 Years" },
        { id: "FEA-GD8494", name: "Sachin", role: "Production Artist", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD3308", name: "Devika Bora", role: "Post-Production Designer", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD1405", name: "Priyanshi Joshi", role: "Concept Artist", directorate: "Creative Directorate", exp: "4+ Years" },
        { id: "FEA-GD7043", name: "Udit Sharma", role: "Post-Concept Artist", directorate: "Creative Directorate", exp: "4+ Years" },
        { id: "FEA-GD6956", name: "Divyansh", role: "Visualizer", directorate: "Creative Directorate", exp: "3+ Years" },
        { id: "FEA-GD8554", name: "Sanyam", role: "Associate Graphic Designer", directorate: "Creative Directorate", exp: "3+ Years" },
        { id: "FEA-GD7917", name: "Shailendra Singh", role: "Assistant Graphic Designer", directorate: "Creative Directorate", exp: "3+ Years" },
        { id: "FEA-GD2485", name: "Rohan Mishra", role: "Lead Matte Painter", directorate: "Creative Directorate", exp: "4 Years" },
        { id: "FEA-GD7533", name: "Simran Bisht", role: "UI/UX Screen Designer", directorate: "Creative Directorate", exp: "3 Years" },
        { id: "FEA-GD9166", name: "Kunal Pandey", role: "Cinematic Calligrapher", directorate: "Creative Directorate", exp: "4 Years" },
        { id: "FEA-GD2907", name: "Kavita Rautela", role: "Storyboard Illustrator", directorate: "Creative Directorate", exp: "4 Years" },
        { id: "FEA-GD7970", name: "Amit Rajput", role: "Texture & LookDev Artist", directorate: "Creative Directorate", exp: "3 Years" },
        { id: "FEA-GD4825", name: "Harshit Kandpal", role: "Shader Artist", directorate: "Creative Directorate", exp: "4 Years" },
        { id: "FEA-GD6147", name: "Ananya Nautiyal", role: "Layout Designer", directorate: "Creative Directorate", exp: "3 Years" },
        { id: "FEA-GD8293", name: "Devendra Joshi", role: "Virtual Set Designer", directorate: "Creative Directorate", exp: "4 Years" },

        // Audio & Sound Directorate (FEA-SD) — Pre-Verified Upto 2027
        // Transferred from FEA-ED2250 -> FEA-SD2250 (last 4 digits preserved)
        { id: "FEA-SD2250", name: "Mallika Arora", role: "Director of Audio & Sound", directorate: "Audio & Sound Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-SD3418", name: "Raghavendra Joshi", role: "Lead Sound Designer", directorate: "Audio & Sound Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-SD4892", name: "Devansh Nautiyal", role: "Senior Foley Artist", directorate: "Audio & Sound Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-SD5174", name: "Shreya Semwal", role: "Dialogue & ADR Editor", directorate: "Audio & Sound Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-SD6309", name: "Manish Kandari", role: "Re-Recording & Surround Mixer", directorate: "Audio & Sound Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-SD7425", name: "Aarav Uniyal", role: "Background Score (BGM) Composer", directorate: "Audio & Sound Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-SD8156", name: "Kanika Bahuguna", role: "Audio Mastering Engineer", directorate: "Audio & Sound Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-SD8941", name: "Siddharth Gairola", role: "Spatial & Dolby Atmos Specialist", directorate: "Audio & Sound Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-SD9523", name: "Yashika Dobhal", role: "Sync & Location Sound Lead", directorate: "Audio & Sound Directorate", exp: "3 Years", preVerified2027: true },

        // VFX, CGI & Motion Directorate (FEA-VX) — Pre-Verified Upto 2027
        // Transferred from ED/GD -> VX (last 4 digits preserved: 6577, 5712, 6062, 6381)
        { id: "FEA-VX6577", name: "Sunita Dandriyal", role: "Director of VFX & CGI", directorate: "VFX, CGI & Motion Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-VX5712", name: "Prashant", role: "Lead Motion & Title Animator", directorate: "VFX, CGI & Motion Directorate", exp: "5+ Years", preVerified2027: true },
        { id: "FEA-VX6062", name: "Arjun Bisht", role: "Lead 3D & CGI Generalist", directorate: "VFX, CGI & Motion Directorate", exp: "5+ Years", preVerified2027: true },
        { id: "FEA-VX6381", name: "Keshav Rawat", role: "Camera Matchmove & Tracking Lead", directorate: "VFX, CGI & Motion Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-VX2847", name: "Vikrant Rawat", role: "Senior Nuke Compositor", directorate: "VFX, CGI & Motion Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-VX3915", name: "Tanya Bisht", role: "Rotoscoping & Clean-Up Lead", directorate: "VFX, CGI & Motion Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-VX4762", name: "Harshita Negi", role: "AI Visual Workflow Specialist", directorate: "VFX, CGI & Motion Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-VX7194", name: "Nitin Bhatt", role: "FX & Houdini Simulation Artist", directorate: "VFX, CGI & Motion Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-VX8630", name: "Saurav Joshi", role: "CG Lighting & LookDev Lead", directorate: "VFX, CGI & Motion Directorate", exp: "4 Years", preVerified2027: true }
    ];
    window.FEA_MEMBER_REGISTRY = memberRegistry;

    function findMemberRecord(memberName, sectionId = "") {
        const cleanName = (memberName || "").trim();
        let prefix = "";
        if (sectionId === "committee") prefix = "FEA-CC";
        else if (sectionId === "video-editing") prefix = "FEA-ED";
        else if (sectionId === "graphic-design") prefix = "FEA-GD";
        else if (sectionId === "audio-sound") prefix = "FEA-SD";
        else if (sectionId === "vfx-motion") prefix = "FEA-VX";

        if (prefix) {
            const exact = memberRegistry.find(m => m.name === cleanName && m.id.startsWith(prefix));
            if (exact) return exact;
        }
        return memberRegistry.find(m => m.name === cleanName) || null;
    }

    function findMemberId(memberName, sectionId = "") {
        const rec = findMemberRecord(memberName, sectionId);
        return rec ? rec.id : "FEA-MEMBER";
    }

    // 3. Complete Dossier Profiles (All Existing + Audio & Sound + VFX, CGI & Motion Members)
    const memberProfiles = {
        "Narendra Negi": { contributions: ["Foundational Establishment (2021): Founded FEA Uttarakhand to unite post-production professionals across Garhwal and Kumaon.", "State-Wide Policy & Governance: Led institutional representation and guild recognition across all 13 districts of Uttarakhand."],
            role: "President",
            skills: ["Leadership", "Strategy", "Directing"],
            awards: "🏆 Best Leadership 2025, 🏆 Best Leadership 2024, 🏆 Creative Mindset 2023, 🏆 Visionary Founder 2022, 🏆 State Cinema Guardian 2021, 🏆 Lifetime Achievement in Cinema 2020, 🏆 Master Director of the Decade 2019, 🏆 Excellence in Regional Filmmaking 2016",
            experience: "15+ years",
            bio: "With over 15 years of relentless dedication to regional and national cinema, Narendra has been the ultimate guiding force behind the Uttarakhand film industry. Recognizing the fractured nature of post-production work in the state, he founded the FEA with a singular vision: to unite isolated artists, secure their fundamental workplace rights, and establish a thriving creative ecosystem."
        },
        "Ronish": { contributions: ["Commercial Pay Standardization: Structured standardized studio rate cards and fair freelance payment terms.", "Directorate Expansion: Spearheaded specialized technical role expansions and inter-studio alliances."],
            role: "Vice President",
            skills: ["Studio Management", "Operations", "Client Relations"],
            awards: "🏆 Operational Excellence 2025, 🏆 Excellence in Management 2024, 🏆 Studio Strategist 2023, 🏆 Master of Operations 2022, 🏆 Commercial Producer of the Year 2020, 🏆 Regional Production Pioneer 2018, 🏆 Breakthrough Studio Manager 2015",
            experience: "10+ years",
            bio: "Ronish is a strategic powerhouse with a comprehensive background in commercial video production, agency relations, and studio management. He oversees the complex operational framework of FEA, ensuring that our massive freelance community has access to fair, standardized contracts and baseline pay scales."
        },
        "Sumit": { contributions: ["Secretariat Governance: Managed executive guild resolutions, official directives, and inter-wing alignment.", "Institutional Audits: Streamlined annual compliance records and administrative documentation protocols."],
            role: "General Secretary",
            skills: ["Administration", "Coordination", "Policy"],
            awards: "🏆 Outstanding Contribution 2025, 🏆 Administrative Pillar 2024, 🏆 Master Administrator 2023, 🏆 Core Framework Builder 2022, 🏆 Best Production Coordinator 2020, 🏆 Independent Cinema Advocate 2019",
            experience: "8+ years",
            bio: "Sumit is the administrative pillar of the association, managing all core member communications, internal policy drafting, and large-scale event coordination across Uttarakhand."
        },
        "Hemchand Pandey": { contributions: ["Kumaon Chapter Expansion: Connected regional Kumaon studios and grassroots artists into the main FEA network.", "Member Grievance Support: Facilitated dispute resolution and mentorship onboarding for new editors."],
            role: "Joint Secretary",
            skills: ["Coordination", "Outreach", "Member Relations"],
            awards: "🏆 Regional Leadership 2025, 🏆 Community Outreach 2024, 🏆 Grassroots Networker 2023, 🏆 Regional Pioneer 2022, 🏆 Kumaon Arts Catalyst 2020, 🏆 Emerging Cultural Leader 2018",
            experience: "7+ years",
            bio: "Hemchand operates as the vital right hand to the Secretary, managing state-wide communications, fast-tracking membership approvals, and overseeing regional creative hubs in Kumaon and Garhwal."
        },
        "Karanveer Rawat": { contributions: ["Secretariat & Documentation Governance: Manages official Core Committee minutes, correspondence, and formal association circulars.", "Inter-Directorate Coordination: Streamlined administrative communication across Core Committee and all four technical directorates."],
            role: "Secretary",
            skills: ["Secretariat Operations", "Documentation", "Guild Coordination"],
            awards: "🏆 Secretariat Excellence 2026, 🏆 Administrative Coordination Honor 2025",
            experience: "4 years",
            bio: "Karanveer serves as the Secretary of the Core Committee at FEA Uttarakhand, overseeing official correspondence, meeting records, and day-to-day secretariat coordination across Garhwal and Kumaon."
        },
        "Sarvesh Kushwaha": { contributions: ["Exponential Network Growth: Expanded FEA's network from 600 to 6,000 members in January 2025, scaled to 10,000 by December 2025, and surpassed 15,000+ active members by September 2026.", "Up to 70 TB Resource Library: Contributed his complete personal archive (up to 70 TB of editing assets, LUTs, VFX packs, SFX libraries, and production workflows) to the association."],
            role: "Executive Director & Managing Director (Board)",
            skills: ["Film Editing", "VFX Supervision", "Board Strategy", "Supervising Leader"],
            awards: "🏆 Best Video Editor 2025, 🏆 Master of VFX 2025, 🏆 Best Video Editor 2024, 🏆 Community Builder 2026, 🏆 Supervising Leader 2026",
            experience: "5+ years",
            bio: "Sarvesh stands as the senior-most video editor of the Film Editor's Association, bringing unparalleled expertise and creative vision to the post-production industry of Uttarakhand. Serving concurrently as Executive Director of the Editorial Directorate and Managing Director on the Board of Directors, he oversees technical workflows, board strategy, and state-wide post-production standards."
        },
        "Raghavendra Negi": { contributions: ["Studio Pipeline Coordination: Standardized multi-editor timeline handoffs and deputy editorial governance across Dehradun and Kumaon post-houses.", "Editorial Quality Audits: Mentored emerging offline editors to meet feature and commercial delivery benchmarks."],
            role: "Deputy Executive Director",
            skills: ["Editorial Operations", "Post-Pipeline Strategy", "Team Leadership"],
            awards: "🏆 Editorial Leadership 2026, 🏆 Senior Pipeline Architect 2025, 🏆 Feature Assembly Excellence 2024",
            experience: "5 years",
            bio: "Raghavendra serves as the Deputy Executive Director of the Editorial Directorate, working alongside the Executive Director to oversee studio workflows, multi-editor project coordination, and technical quality benchmarks across Uttarakhand."
        },
        "Tanmay Pant": { contributions: ["ACEScct & HDR Pipeline Architecture: Designed end-to-end wide-gamut color workflows for regional features and OTT originals.", "Custom Show LUT Engineering: Built camera-matched LUT libraries across ARRI, RED, and Sony RAW sensors."],
            role: "Chief Grading Architect",
            skills: ["ACES Color Science", "Dolby Vision HDR", "Look Development"],
            awards: "🏆 Master Color Scientist 2026, 🏆 Best HDR DI Grade 2025",
            experience: "5 years",
            bio: "Tanmay architects end-to-end ACEScct and HDR color pipelines for theatrical features, music videos, and streaming originals across ARRI, RED, and Sony RAW formats."
        },
        "Ritika Bisht": { contributions: ["Multi-Camera Shot Matching: Standardized primary exposure balancing and skin-tone isolation across commercial timelines.", "Rec.709 Finishing Support: Assisted senior DI colorists in maintaining consistent tonal continuity across episodes."],
            role: "Junior Colorist",
            skills: ["Shot Matching", "Skin Tone Isolation", "Rec.709 Grading"],
            awards: "🏆 Emerging Colorist 2026",
            experience: "3 years",
            bio: "Ritika handles primary exposure balancing, multi-camera color matching, and vectorscope skin-tone isolation under the Senior DI team."
        },
        "Deepak": { contributions: ["Post-Production Workflow Design: Streamlined data ingestion, edit-bay storage, and cross-department handoffs in Dehradun studios.", "Technical Troubleshooting: Resolved complex codec, frame-rate, and conform bottlenecks across high-pressure release slates."], role: "Post-Production Supervisor", skills: ["Workflow Design", "Troubleshooting", "Data Management"], awards: "🏆 Best Supervisor 2025, 🏆 Workflow Master 2024", experience: "4+ years", bio: "Deepak is the ultimate technical troubleshooter, ensuring flawless workflows between the editing, VFX, and audio mixing departments across Dehradun studios." },
        "Payal Rawat": { contributions: ["Post-Production Scheduling & Budgeting: Built milestone delivery calendars and anti-burnout shift protocols for regional productions.", "Client & Studio Coordination: Managed deliverable sign-offs between directors, editors, and finishing teams."], role: "Post-Producer", skills: ["Scheduling", "Budgeting", "Producing"], awards: "🏆 Schedule Master 2025, 🏆 Outstanding Producer 2024", experience: "4+ years", bio: "Payal is the master of timelines, client deliverables, and post-production budgets, shielding the creative team from external pressures while hitting release deadlines." },
        "Varun": { contributions: ["Timeline Versioning Control: Instituted strict cut-tracking and reel-naming discipline across multi-editor projects.", "Client Review Logs: Organized timecoded director feedback passes for rapid editorial turnarounds."], role: "Project Coordinator", skills: ["Timeline Versioning", "Logistics", "Client Logs"], awards: "🏆 Timeline Manager 2025, 🏆 Workflow Coordination 2024", experience: "4+ years", bio: "Varun handles daily timeline versioning, complex handoffs between the editing and VFX departments, and meticulous client review logs." },
        "Pranit Bisht": { contributions: ["Plugin & LUT Resource Curation: Benchmarked and distributed verified editing plugins, presets, and AI workflow guides to FEA members.", "Edit-Bay Technical Support: Assisted regional editors with workstation optimization and software troubleshooting."], role: "Resource Person", skills: ["Asset Management", "Tech Support", "Plugins"], awards: "🏆 Resourcefulness Award 2025, 🏆 Tech Guru 2024", experience: "3+ years", bio: "Pranit acquires, benchmarks, and distributes high-quality digital assets, industry-standard plugins, and AI editing workflows to FEA members." },
        "Prerna": { contributions: ["Theatrical DI Color Grading: Crafted signature visual looks and emotional tonal grades using advanced DaVinci Resolve node trees.", "HDR & SDR Mastering: Delivered calibrated theatrical and streaming color grades for Uttarakhand films and music videos."], role: "Colorist / DI", skills: ["DaVinci Resolve", "HDR", "Look Development"], awards: "🏆 Best Color Grade 2025, 🏆 DI Specialist of the Year 2024", experience: "3+ years", bio: "An absolute master of DaVinci Resolve, Prerna crafts the final visual mood and emotional tone of the region's top films using advanced node trees." },
        "Sarthak": { contributions: ["Cinematic Framing & Visual Flow: Guided shot composition and visual continuity from camera capture through final cut.", "Director-Editor Alignment: Bridged cinematography intent with editorial pacing on narrative features."], role: "Cinematics Supervisor", skills: ["Composition", "Cinematography", "Visual Flow"], awards: "🏆 Visual Storyteller 2025, 🏆 Best Cinematic Eye 2024", experience: "3+ years", bio: "Sarthak ensures that visual framing, shot composition, and cinematic language remain consistent from camera capture to final render." },
        "Aryan": { contributions: ["Dynamic Motion Graphics & Title Packages: Designed broadcast lower-thirds, kinetic typography, and opening title sequences.", "GFX Template Standardization: Built reusable After Effects motion kits for regional commercial and film teams."], role: "GFX Supervisor", skills: ["After Effects", "Title Sequences", "Motion Design"], awards: "🏆 Best Motion Graphics 2025, 🏆 Creative Tech Award 2024", experience: "3+ years", bio: "Aryan oversees dynamic motion graphics, complex title sequences, and kinetic typography for regional cinema and commercial campaigns." },
        "Nandini Nautiyal": { contributions: ["Feature-Length Narrative Supervision: Oversaw macro-level story arcs, continuity, and pacing across long-form cinema.", "Editorial Mentorship: Guided associate and assistant editors on dramatic scene structuring."], role: "Supervising Editor", skills: ["Continuity", "Narrative Structure", "Supervision"], awards: "🏆 Top Supervising Editor 2025, 🏆 Continuity Award 2024", experience: "4+ years", bio: "Nandini oversees macro-level editorial timelines, ensuring narrative continuity and emotional pacing across feature-length projects." },
        "Niharika": { contributions: ["High-Paced Commercial & Narrative Assembly: Shaped rhythmic offline assemblies for regional ads, music videos, and features.", "Junior Editor Onboarding: Supported new FEA editors in mastering modern assembly workflows."], role: "Associate Editor", skills: ["Commercials", "Assembly", "Detail Oriented"], awards: "🏆 Rising Star Editor 2025, 🏆 Best Assistant Edit 2024", experience: "4+ years", bio: "Niharika brings fresh, modern pacing styles to commercial edits and narrative assemblies while mentoring younger FEA members." },
        "Neha Sharma": { contributions: ["Media Ingestion & Proxy Pipelines: Managed camera card checksums, metadata tagging, and multi-cam audio syncing.", "Assembly Cut Preparation: Built organized stringouts and first-assembly timelines for senior editors."], role: "Assistant Editor", skills: ["Media Management", "Proxies", "Assembly Cuts"], awards: "🏆 Dedication in Editing 2025, 🏆 Fast Pacer Award 2024", experience: "2+ years", bio: "Neha handles project ingestion, metadata organization, proxy generation, and multi-cam audio syncing for the senior editing team." },
        "Shivani Joshi": { contributions: ["Board Chair & Creative Governance: Presides over the FEA Board of Directors while setting unified design and visual identity standards across Uttarakhand.", "Visual Identity & Key Art: Designed FEA's official visual architecture, theatrical poster standards, and showcase branding."],
            role: "Chairperson (Board) & Creative Director",
            skills: ["Board Leadership", "Brand Identity", "Typography", "Creative Direction"],
            awards: "🏆 Creative Design Excellence 2025, 🏆 Best Brand Identity 2024, 🏆 Master Designer 2023",
            experience: "5+ years",
            bio: "Shivani serves as the Chairperson of the Board of Directors and Creative Director of FEA Uttarakhand, leading executive board governance alongside setting the ultimate standard for cinematic posters, digital campaigns, and brand identities."
        },
        "Sneha Rana": { contributions: ["Multi-Platform Campaign Execution: Directed digital poster rollouts, festival lookbooks, and promotional visual systems.", "Creative Pipeline Coordination: Streamlined collaborative artist reviews across the Creative Directorate."],
            role: "Deputy Creative Director",
            skills: ["Campaign Architecture", "Visual Systems", "Art Direction"],
            awards: "🏆 Deputy Design Leadership 2026, 🏆 Visual Campaign Excellence 2025, 🏆 Master Art Director 2024",
            experience: "5 years",
            bio: "Sneha serves as the Deputy Creative Director of the FEA, co-leading multi-platform theatrical campaigns, design governance, and creative mentorship across the Creative Directorate."
        },
        "Harshit Kandpal": { contributions: ["Procedural PBR Shader Libraries: Created physically accurate weathered surface materials and node shaders in Blender and Octane.", "3D LookDev Standardization: Elevated tactile realism across 3D title sequences and virtual assets."], role: "Shader Artist", skills: ["PBR Materials", "Procedural Nodes", "Octane & Cycles"], awards: "🏆 Best Procedural Shader 2026, 🏆 3D Surface Excellence 2025", experience: "4 years", bio: "Harshit builds physically accurate procedural shaders, weathered surface textures, and photorealistic lighting materials in Blender, Substance, and Octane." },
        "Ananya Nautiyal": { contributions: ["Editorial Grids & Festival Lookbooks: Designed structured Swiss-grid pitch decks, billing blocks, and production treatments.", "Typographic Hierarchy Systems: Standardized multi-page visual presentation layouts across the Creative Directorate."], role: "Layout Designer", skills: ["Editorial Grids", "Pitch Decks", "Typography Systems"], awards: "🏆 Best Editorial Layout 2026", experience: "3 years", bio: "Ananya crafts structured Swiss-grid film pitch decks, festival lookbooks, theatrical billing blocks, and multi-page visual treatments." },
        "Devendra Joshi": { contributions: ["Unreal Engine 5 Virtual Sets: Built real-time Himalayan exterior and interior stages for LED volume virtual production.", "3D Pre-Visualization Environments: Enabled directors to block camera angles prior to physical location shoots."], role: "Virtual Set Designer", skills: ["Unreal Engine 5", "LED Volume Stages", "3D Environments"], awards: "🏆 Virtual Production Pioneer 2026, 🏆 Best 3D Stage Design 2025", experience: "4 years", bio: "Devendra designs real-time 3D architectural interiors and Himalayan exterior environments in Unreal Engine 5 for LED volume virtual production and pre-visualization." },
        "Sachin": { contributions: ["CMYK Pre-Press & Outdoor Print Standards: Calibrated 300-DPI theatrical one-sheets, billboards, and festival print collateral.", "Vector Output Optimization: Ensured zero-defect print production across large-format film campaigns."], role: "Production Artist", skills: ["Print Optimization", "Vector Art", "Layouts"], awards: "🏆 Print Excellence 2025, 🏆 Best Output Art 2024", experience: "5+ years", bio: "Sachin ensures all digital designs—from highway billboards to theatrical packaging—are optimized in CMYK for flawless physical print." },
        "Devika Bora": { contributions: ["FEA Design Asset Vault Curation: Organized shared texture packs, overlays, and design templates for Creative Directorate artists.", "Final Artwork Polish: Led finishing retouches and visual quality checks on key theatrical campaigns."], role: "Resource Person / Post-Production", skills: ["Asset Curation", "Final Polish", "Tool Mastery"], awards: "🏆 Design Educator 2025, 🏆 Tool Master 2024", experience: "5+ years", bio: "Devika manages the FEA design asset library and applies final cinematic polish to major post-production artwork." },
        "Priyanshi Joshi": { contributions: ["Script-to-Screen Concept Art: Translated early screenplays into evocative character designs and atmospheric lighting studies.", "Visual Moodboard Direction: Established cohesive color and costume palettes during pre-production."], role: "Concept Artist", skills: ["Digital Painting", "Character Design", "Storyboarding"], awards: "🏆 Original Concept 2025, 🏆 Digital Canvas Award 2024", experience: "4+ years", bio: "Priyanshi turns raw script pages into vivid digital sketches, lighting studies, and character concepts." },
        "Udit Sharma": { contributions: ["Himalayan World-Building & Environment Art: Designed expansive digital landscapes and architectural concepts for regional cinema.", "Matte Concept Blueprints: Collaborated with VFX teams to establish consistent environmental scale."], role: "Concept Artist", skills: ["Environment Art", "World Building", "Matte Painting"], awards: "🏆 Best Environment Art 2025, 🏆 Concept Visionary 2024", experience: "4+ years", bio: "Udit builds expansive, detailed environments and world designs using advanced matte painting techniques." },
        "Divyansh": { contributions: ["3D Pre-Visualization Animatics: Created camera-blocked animatics helping directors test scene pacing before shoot days.", "Action Sequence Mockups: Built rapid 3D spatial layouts for complex stunt and VFX setups."], role: "Visualizer", skills: ["Pre-Viz", "Animatics", "3D Mockups"], awards: "🏆 Best Pre-Viz 2025, 🏆 Idea Generator 2024", experience: "3+ years", bio: "Divyansh generates dynamic 3D pre-visualization animatics and camera mockups before production crews arrive on set." },
        "Sanyam": { contributions: ["Digital Campaign & Social Identity Systems: Crafted cohesive poster rollouts and typographic social kits for film releases.", "Custom Display Typography: Developed high-impact promotional lettering treatments for regional music and cinema."], role: "Associate Graphic Designer", skills: ["Social Media Assets", "Layouts", "Typography"], awards: "🏆 Promising Designer 2025, 🏆 Best Typography 2024", experience: "3+ years", bio: "Sanyam creates high-impact promotional graphics, social media assets, and custom typography treatments." },
        "Shailendra Singh": { contributions: ["High-Precision Retouching & Masking: Executed complex subject extractions, skin retouching, and clean plate prep for key art.", "Vector Cleanup & Asset Prep: Standardized layered PSD and vector deliverables for multi-format campaign resizing."], role: "Assistant Graphic Designer", skills: ["Retouching", "Masking", "Vector Cleanup"], awards: "🏆 Outstanding Support 2025, 🏆 Vector Art Award 2024", experience: "3+ years", bio: "Shailendra executes high-end photo retouching, complex subject masking, and vector cleanups for the Creative Directorate." },
        "Priya Rawat": { contributions: ["Freelance Contract Charter: Authored FEA's standard agreement protecting milestone payouts and guaranteed on-screen credits.", "Workprint Security Protocols: Established NDA and intellectual property safeguards for post-production studios."], role: "Chief Legal Advisor", skills: ["Freelance Contracts", "Copyright Law", "Dispute Resolution"], awards: "🏆 Legal Shield Award 2026, 🏆 Freelance Advocate 2025, 🏆 Contract Master 2024", experience: "4 years", bio: "Priya protects FEA members with standardized entertainment contracts, copyright enforcement, and payment dispute resolution." },
        "Rohit Chauhan": { contributions: ["Verified Member ID System: Built and audited FEA's authenticated credential database for studios and agencies.", "13-District Verification Drives: Led annual registry validation and membership onboarding across Uttarakhand."], role: "Membership Director", skills: ["Member Onboarding", "Grievance Redressal", "Regional Outreach"], awards: "🏆 Community Builder 2026, 🏆 Top Regional Networker 2025", experience: "3 years", bio: "Rohit manages member onboarding across all 13 districts of Uttarakhand, connecting rural artists with Dehradun studios." },
        "Vivek Singh": { contributions: ["Annual Awards Gala Execution: Orchestrated red-carpet showreel screenings and venue logistics in Dehradun.", "State-Wide Editing Clinics: Organized hands-on technical workshops and post-production summits."], role: "Event Logistics Head", skills: ["Venue Management", "Hardware Procurement", "Gala Logistics"], awards: "🏆 Master of Logistics 2026, 🏆 Best Event Coordinator 2025", experience: "4 years", bio: "Vivek orchestrates venue management, hardware procurement, and red-carpet logistics for FEA workshops and the Annual Awards Gala." },
        "Neha Karki": { contributions: ["Production House Partnerships: Forged media and talent collaborations with regional and national film banners.", "Public & Press Outreach: Amplified FEA's initiatives, awards, and member achievements across media channels."], role: "PR & Communications Head", skills: ["Press Releases", "Studio Partnerships", "Media Strategy"], awards: "🏆 Top Media Strategist 2026, 🏆 PR Campaign of the Year 2025", experience: "3 years", bio: "Neha leads press releases, studio partnerships, and national media outreach for FEA Uttarakhand." },
        "Ankit Khanduri": { contributions: ["Theatrical Offline Narrative Assembly: Sculpted emotionally resonant feature cuts and dramatic scene transitions.", "Story Structure & Pacing Clinics: Led editorial workshops on narrative rhythm and tension building."], role: "Lead Narrative Assembly Editor", skills: ["Narrative Film Editing", "Offline Assembly", "Scene Pacing"], awards: "🏆 Master of Narrative Flow 2026, 🏆 Assembly Editor of the Year 2025", experience: "4 years", bio: "Ankit shapes raw production takes into emotionally resonant offline narrative assemblies." },
        "Anurag Shukla": { contributions: ["High-Retention Theatrical Trailers & Teasers: Crafted three-act promotional trailers and dual-format 16:9 / 9:16 teaser cuts.", "Promotional Pacing Benchmarks: Set structural trailer guidelines for Uttarakhand film releases."], role: "Trailer & Promo Editorial Supervisor", skills: ["Theatrical Trailers", "High-Retention Teasers", "Promotional Dynamics"], awards: "🏆 Best Trailer Cut 2026, 🏆 Teaser Architect Award 2025", experience: "4 years", bio: "Anurag crafts high-energy theatrical trailers and rhythmic promotional teasers." },
        "Meenakshi Bhatt": { contributions: ["Himalayan Documentary & Archival Restoration: Digitized, stabilized, and structured long-form non-fiction heritage films.", "Cultural Preservation Indexing: Cataloged regional archival reels with timecoded transcripts and metadata."], role: "Archival & Documentary Lead Editor", skills: ["Long-Form Non-Fiction", "Archival Restoration", "Unscripted Structuring"], awards: "🏆 Documentary Storyteller 2026", experience: "4 years", bio: "Meenakshi shapes long-form documentary footage and archival Himalayan media into compelling non-fiction stories." },
        "Abhishek Yadav": { contributions: ["Online RAW Conform & Multiplex DCP Mastering: Executed frame-accurate XML/AAF roundtrips and zero-error DCP deliverables.", "VFX Plate Roundtrip Governance: Streamlined color-managed plate exchanges between editorial and compositing."], role: "Master Conform & Finishing Supervisor", skills: ["Online Conform", "DCP Mastering", "XML/EDL Roundtripping"], awards: "🏆 Picture Lock Excellence 2026, 🏆 Technical Conform Master 2025", experience: "3 years", bio: "Abhishek handles online RAW conform, VFX plate handoffs, and theatrical DCP mastering." },
        "Saurabh Panwar": { contributions: ["Multi-Cam Live Concert & Event Syncing: Engineered timecode-locked multi-camera workflows for cultural festivals and live shows.", "Live Broadcast Editorial Turnarounds: Delivered rapid multi-angle highlights for regional broadcast."], role: "Multi-Cam & Live Production Editorial Lead", skills: ["Multi-Camera Syncing", "Live Concert Editing", "Timecode Routing"], awards: "🏆 Multi-Cam Sync Specialist 2025", experience: "4 years", bio: "Saurabh leads multi-camera timecode syncing and live concert/event editorial workflows." },
        "Ritu Srivastava": { contributions: ["Zero-Artifact QC Audit Framework: Enforced broadcast/OTT compliance, lip-sync tolerance, and color-space verification.", "Festival Screener Certification: Cleared regional features for national film festival submissions."], role: "QC & Delivery Supervisor", skills: ["Broadcast Standards", "Sync Drift Auditing", "Codec Architecture"], awards: "🏆 Zero-Artifact QC Lead 2026, 🏆 Pipeline Integrity Award 2025", experience: "4 years", bio: "Ritu enforces broadcast and OTT delivery compliance, color-space tagging, and frame-accurate QC audits." },
        "Rohan Mishra": { contributions: ["Photorealistic 2.5D Matte Painting: Crafted seamless Himalayan mountain-ridge and architectural set extensions in Photoshop and Nuke.", "Atmospheric Depth Matching: Standardized lens distortion and haze integration across matte plates."], role: "Lead Matte Painter", skills: ["Set Extensions", "Photorealism", "2.5D Projections"], awards: "🏆 Digital Landscape Award 2026, 🏆 Environment Art Master 2025", experience: "4 years", bio: "Rohan creates photorealistic matte paintings and 2.5D set extensions using Photoshop and Nuke." },
        "Simran Bisht": { contributions: ["FUI & Holographic Screen Interfaces: Designed diegetic HUDs, mobile screens, and futuristic UI graphics for cinema and web series.", "Interactive Data Visualization Graphics: Built clean on-screen motion interfaces tailored to narrative context."], role: "UI/UX Screen Designer", skills: ["Futuristic HUDs", "Holographic UI", "Data Visualization"], awards: "🏆 FUI Visionary 2026, 🏆 Sci-Fi Interface Design 2025", experience: "3 years", bio: "Simran designs futuristic HUDs, holographic screens, and Fictional User Interfaces (FUI) for cinema." },
        "Kunal Pandey": { contributions: ["Devanagari & Regional Script Calligraphy: Created bespoke Garhwali, Kumaoni, and Hindi theatrical title calligraphy.", "Regional Typography Stylebook: Authored FEA's display lettering standards for cinema and digital thumbnails."], role: "Cinematic Calligrapher", skills: ["Custom Fonts", "Regional Scripts", "Title Aesthetics"], awards: "🏆 Best Custom Typography 2026", experience: "4 years", bio: "Kunal crafts bespoke cinematic calligraphy and regional script title treatments." },
        "Kavita Rautela": { contributions: ["Shot-Blocking Storyboards & Animatics: Translated complex action and VFX scenes into frame-by-frame visual blueprints.", "Pre-Production Director Alignment: Enabled cinematographers and VFX leads to lock framing before shoot day."], role: "Storyboard Illustrator", skills: ["Pre-production Sketches", "Shot Blocking", "Animatics"], awards: "🏆 Shot Blocking Master 2026, 🏆 Visual Blueprint Award 2025", experience: "4 years", bio: "Kavita translates scripts into detailed shot-blocking storyboards and pre-production animatics." },
        "Amit Rajput": { contributions: ["PBR 3D Texturing & LookDev: Built realistic surface materials and weathered textures in Substance Painter for CG assets.", "Material Consistency Standards: Unified shader and texture maps across collaborative 3D production pipelines."], role: "Texture & LookDev Artist", skills: ["3D Asset Texturing", "Material Generation", "PBR Workflows"], awards: "🏆 Best Surface Artist 2026", experience: "3 years", bio: "Amit builds physically based 3D textures and surface materials in Substance Painter." },

        // AUDIO & SOUND DIRECTORATE (FEA-SD) PROFILES
        "Mallika Arora": { contributions: ["Audio & Sound Directorate Launch: Unified regional foley artists, dialogue editors, BGM composers, and surround mixing engineers under FEA-SD.", "Broadcast Loudness Standards: Instituted LUFS and theatrical surround mastering benchmarks for Uttarakhand films."],
            role: "Director of Audio & Sound",
            skills: ["Audio Mixing", "Foley Direction", "Dolby Atmos", "Sound Design"],
            awards: "🏆 Sonic Architect of the Year 2026, 🏆 Best Sound Design 2025, 🏆 Audio Excellence 2024",
            experience: "3+ years",
            bio: "Mallika leads the Audio & Sound Directorate (FEA-SD), uniting independent musicians, foley artists, dialogue editors, and mixing engineers across Uttarakhand under cinema-calibrated loudness and surround standards."
        },
        "Raghavendra Joshi": { contributions: ["Theatrical Soundscape Architecture: Designed layered ambient beds, cinematic impacts, and signature SFX for regional features.", "Pro Tools SFX Libraries: Built curated Himalayan environmental sound packs for FEA-SD members."],
            role: "Lead Sound Designer",
            skills: ["Pro Tools HD", "Cinematic SFX", "Ambience Layering"],
            awards: "🏆 Best Soundscape Architecture 2026",
            experience: "5 years",
            bio: "Raghavendra crafts bespoke theatrical soundscapes, atmospheric beds, and high-impact sonic transitions for Uttarakhand feature films and web originals."
        },
        "Devansh Nautiyal": { contributions: ["Organic Foley Staging & Acoustic Sync: Recorded frame-accurate footsteps, prop interactions, and natural mountain textures.", "Studio Foley Pit Standards: Elevated physical sonic realism across Uttarakhand post-production."],
            role: "Senior Foley Artist",
            skills: ["Organic Foley", "Prop Recording", "Acoustic Sync"],
            awards: "🏆 Precision Foley Craft 2026",
            experience: "4 years",
            bio: "Devansh brings physical realism to screen performances through frame-accurate footsteps, cloth movement, and natural Himalayan environmental foley."
        },
        "Shreya Semwal": { contributions: ["Location Dialogue Restoration & ADR: Cleaned outdoor wind/noise artifacts using iZotope RX and integrated seamless ADR loops.", "Vocal Clarity Standards: Preserved natural actor performances recorded across challenging outdoor terrains."],
            role: "Dialogue & ADR Editor",
            skills: ["iZotope RX", "ADR Looping", "Dialogue Restoration"],
            awards: "🏆 Acoustic Hygiene Excellence 2026",
            experience: "4 years",
            bio: "Shreya specializes in location dialogue cleanup, noise isolation, and seamless ADR lip-sync integration for outdoor shoots across challenging mountain terrain."
        },
        "Manish Kandari": { contributions: ["5.1 / 7.1 Theatrical Surround Mixing: Balanced dialogue, foley, SFX, and scores to -24 LKFS broadcast and cinema standards.", "Final Stem Mastering: Delivered multiplex-ready and OTT-compliant final audio mixes."],
            role: "Re-Recording & Surround Mixer",
            skills: ["5.1 / 7.1 Surround", "Final Mixdown", "Dynamic Balancing"],
            awards: "🏆 Theatrical Mix Master 2026",
            experience: "5 years",
            bio: "Manish balances dialogue, foley, SFX, and background scores into cohesive theatrical and OTT final mixes compliant with -24 LKFS broadcast standards."
        },
        "Aarav Uniyal": { contributions: ["Original Theatrical Background Scores: Composed orchestral and Garhwali-Kumaoni folk-hybrid scores for regional films.", "Independent Composer Onboarding: Helped unite regional music producers under FEA-SD."],
            role: "Background Score (BGM) Composer",
            skills: ["Orchestral Scoring", "Folk-Hybrid BGM", "Logic Pro"],
            awards: "🏆 Best Original Background Score 2026",
            experience: "4 years",
            bio: "Aarav composes emotionally resonant film scores blending modern orchestral arrangements with authentic Garhwali and Kumaoni acoustic instrumentation."
        },
        "Kanika Bahuguna": { contributions: ["Broadcast & OTT Loudness Mastering: Verified integrated LUFS, true-peak limits, and stem integrity for digital releases.", "Streaming Audio Compliance: Eliminated loudness rejection issues across YouTube cinema and OTT platforms."],
            role: "Audio Mastering Engineer",
            skills: ["LUFS Compliance", "Stem Mastering", "Streaming Specs"],
            awards: "🏆 Broadcast Mastering Seal 2026",
            experience: "4 years",
            bio: "Kanika executes final loudness mastering and stem verification for theatrical DCPs, YouTube cinema releases, and national OTT platforms."
        },
        "Siddharth Gairola": { contributions: ["Dolby Atmos & 3D Spatial Audio Mixing: Engineered object-based surround mixes and binaural headphone fold-downs.", "Next-Gen Spatial Workflows: Introduced immersive audio positioning to Uttarakhand studios."],
            role: "Spatial & Dolby Atmos Specialist",
            skills: ["Dolby Atmos", "3D Object Panning", "Binaural Mix"],
            awards: "🏆 Spatial Audio Pioneer 2026",
            experience: "4 years",
            bio: "Siddharth builds immersive 3D spatial audio environments and Dolby Atmos object mixes for next-generation theatrical and headphone listening."
        },
        "Yashika Dobhal": { contributions: ["Multi-Track Location Sound & Timecode Sync: Captured clean production dialogue and jammed timecode on set for zero-drift edits.", "Field Recording Protocols: Standardized on-set mic placement and sound report logs."],
            role: "Sync & Location Sound Lead",
            skills: ["Boom Operation", "Timecode Sync", "Field Recording"],
            awards: "🏆 Best Location Sound Capture 2026",
            experience: "3 years",
            bio: "Yashika captures clean production dialogue and multi-track timecode audio on set, ensuring zero sync drift during offline editorial handoffs."
        },

        // VFX, CGI & MOTION DIRECTORATE (FEA-VX) PROFILES
        "Sunita Dandriyal": { contributions: ["VFX & CGI Wing Architecture: Established standardized Nuke compositing, 3D matchmove, and AI visual workflow protocols across Uttarakhand.", "Regional VFX Mentorship: Trained emerging compositors and rotoscoping artists for theatrical and OTT deliverables."],
            role: "Director of VFX & CGI",
            skills: ["Nuke", "VFX Supervision", "Compositing", "Pipeline Architecture"],
            awards: "🏆 VFX Directorate Pioneer 2026, 🏆 Best Visual Effects 2025, 🏆 VFX Pioneer 2024",
            experience: "3+ years",
            bio: "Sunita spearheads the VFX, CGI & Motion Directorate (FEA-VX), establishing standardized node-based compositing, 3D integration, and AI visual workflow benchmarks across Uttarakhand."
        },
        "Prashant": { contributions: ["Theatrical Opening Title Animation: Directed high-impact 2D/3D title sequences and kinetic motion packages under FEA-VX.", "Keyframe Choreography Standards: Mentored motion artists on smooth graph-editor easing and visual rhythm."],
            role: "Lead Motion & Title Animator",
            skills: ["After Effects", "Title Sequences", "Kinetic Typography", "Keyframing"],
            awards: "🏆 Best Title Sequence 2026, 🏆 Best Keyframing 2025, 🏆 Smooth Transitions 2024",
            experience: "5+ years",
            bio: "Prashant leads theatrical opening title animation, dynamic motion packages, and fluid keyframe choreography within the VFX & Motion Directorate."
        },
        "Arjun Bisht": { contributions: ["3D CGI Asset & Environment Production: Built photorealistic 3D models, volumetric scenes, and CGI shots in Blender and Unreal.", "CGI Pipeline Mentorship: Trained regional artists in 3D scene optimization and rendering."],
            role: "Lead 3D & CGI Generalist",
            skills: ["Blender", "Cinema 4D", "Unreal Engine", "3D Modeling"],
            awards: "🏆 3D CGI Master 2026, 🏆 3D Innovator 2025, 🏆 Motion Excellence 2024",
            experience: "5+ years",
            bio: "Arjun creates photorealistic 3D assets, volumetric environments, and CGI sequences for regional features, teasers, and broadcast campaigns."
        },
        "Keshav Rawat": { contributions: ["Sub-Pixel 3D Camera Matchmove: Solved complex handheld camera tracks and planar inserts in SynthEyes and Mocha Pro.", "VFX Tracking Precision: Enabled seamless 3D CGI and set-extension locking on live-action plates."],
            role: "Camera Matchmove & Tracking Lead",
            skills: ["3D Camera Matchmove", "Planar Tracking", "SynthEyes & Mocha"],
            awards: "🏆 Precision Matchmove Award 2026, 🏆 VFX Tracking Lead 2025",
            experience: "4 years",
            bio: "Keshav solves complex handheld camera trajectories, object tracking, and planar surface inserts with sub-pixel accuracy for seamless CGI compositing."
        },
        "Vikrant Rawat": { contributions: ["Senior Nuke Node Compositing: Integrated multi-pass CG renders, chroma-key plates, and atmospheric depth into final shots.", "Compositing Quality Benchmarks: Standardized ACES color-managed Nuke scripts across FEA-VX."],
            role: "Senior Nuke Compositor",
            skills: ["NukeX", "Deep Compositing", "Green Screen Keying"],
            awards: "🏆 Seamless Compositing Honor 2026",
            experience: "5 years",
            bio: "Vikrant integrates multi-pass CGI renders, atmospheric set extensions, and complex chroma-key plates into photorealistic final film shots."
        },
        "Tanya Bisht": { contributions: ["Frame-Accurate Rotoscoping & Wire Removal: Led Silhouette roto mattes, rig clean-ups, and invisible clean-plate reconstruction.", "Clean-Plate Prep Workflows: Delivered hair-detail mattes for complex compositing shots."],
            role: "Rotoscoping & Clean-Up Lead",
            skills: ["Silhouette Roto", "Wire Removal", "Paint & Prep"],
            awards: "🏆 Invisible Clean-Plate Award 2026",
            experience: "4 years",
            bio: "Tanya leads frame-accurate rotoscoping, rig and wire removal, and invisible clean-plate reconstruction for high-stakes VFX sequences."
        },
        "Harshita Negi": { contributions: ["Ethical AI Visual & ComfyUI Workflows: Integrated neural upscaling, AI pre-viz, and assisted roto into modern VFX pipelines.", "AI Tool Benchmarking: Trained FEA-VX members on responsible generative visual tools."],
            role: "AI Visual Workflow Specialist",
            skills: ["Generative VFX", "AI Upscaling", "ComfyUI Pipelines"],
            awards: "🏆 AI Visual Innovation Seal 2026",
            experience: "3 years",
            bio: "Harshita integrates ethical generative AI pre-visualization, neural upscaling, and automated rotoscoping tools into Uttarakhand's modern VFX pipelines."
        },
        "Nitin Bhatt": { contributions: ["Procedural Houdini FX Simulations: Created realistic mountain mist, snow, fire, and particle simulations for cinema.", "Dynamic FX Caching: Optimized VDB simulation pipelines for studio workstations."],
            role: "FX & Houdini Simulation Artist",
            skills: ["Houdini FX", "Pyro & Smoke", "Particle Simulations"],
            awards: "🏆 Best FX Simulation 2026",
            experience: "4 years",
            bio: "Nitin builds procedural fire, mist, snow, and destruction simulations in Houdini tailored for Himalayan cinematic storytelling."
        },
        "Saurav Joshi": { contributions: ["HDRI CG Lighting & ACES LookDev: Matched on-set HDRI lighting probes with 3D renders for photorealistic integration.", "Render Pass Optimization: Streamlined multi-AOV lighting deliverables for Nuke compositors."],
            role: "CG Lighting & LookDev Lead",
            skills: ["HDRI Lighting", "ACES LookDev", "Render Optimization"],
            awards: "🏆 Photorealistic CG Lighting 2026",
            experience: "4 years",
            bio: "Saurav matches on-set HDRI lighting environments with 3D CGI renders so digital elements blend naturally into live-action footage."
        }
    };

    // 4. About Us Modal Logic
    const aboutTriggers = document.querySelectorAll('.about-trigger');
    const aboutModal = document.getElementById('about-modal');

    if (aboutTriggers.length > 0 && aboutModal) {
        const aboutData = {
            'intro': {
                title: 'History & Introduction',
                desc: 'Formed in 2021, the Film Editor\'s Association (FEA) of Uttarakhand stands as the premier collective representing the true backbone of the state\'s post-production industry. Born out of the critical necessity to unite isolated creative talents, the FEA serves as the unified voice for visual and sonic storytelling professionals—encompassing video editors, graphic designers, audio engineers, VFX artists, and colorists. Now boasting over 15,000+ members across Uttarakhand, the FEA enforces fair pay scales, conducts masterclasses, resolves contract disputes, and hosts the annual FEA Creative Awards.'
            },
            'mission': {
                title: 'Our Mission',
                desc: 'To empower post-production artists through unity, ensuring fair compensation, credit protection, and safe, professional working environments across Uttarakhand.'
            },
            'vision': {
                title: 'Our Vision',
                desc: 'To establish Uttarakhand as a premier hub for world-class post-production, sound design, VFX, and digital art by nurturing local talent and setting global industry benchmarks.'
            }
        };

        aboutTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const type = trigger.getAttribute('data-type');
                if (aboutData[type]) {
                    document.getElementById('about-modal-title').innerText = aboutData[type].title;
                    document.getElementById('about-modal-desc').innerHTML = aboutData[type].desc.replace(/\n\n/g, '<br><br>');
                    aboutModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        document.getElementById('close-about-modal')?.addEventListener('click', () => {
            aboutModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        aboutModal.addEventListener('click', (e) => {
            if (e.target === aboutModal) {
                aboutModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // 5. Profiles Modal Logic (Member ID + Conferred Titles + Verified Upto 2027 Badge)
    const profileModal = document.getElementById('profile-modal');

    const BACKBONE_13_ROLES = {
        "Shivani Joshi": { backboneRole: "Chairperson (Board of Directors)", boardId: "FEA-GD5786" },
        "Sarvesh Kushwaha": { backboneRole: "Managing Director (Board of Directors)", boardId: "FEA-ED2322" },
        "Narendra Negi": { backboneRole: "Founding Director & Board Member", boardId: "FEA-CC2951" },
        "Ronish": { backboneRole: "Director of Operations (Board of Directors)", boardId: "FEA-CC6234" },
        "Sunita Dandriyal": { backboneRole: "Board Director — VFX, CGI & Motion", boardId: "FEA-VX6577" },
        "Mallika Arora": { backboneRole: "Board Director — Audio & Sound", boardId: "FEA-SD2250" },
        "Sneha Rana": { backboneRole: "Board Director — Campaigns & Design Systems", boardId: "FEA-GD3190" },
        "Sumit": { backboneRole: "Board Director — Governance & Secretariat", boardId: "FEA-CC2681" },
        "Hemchand Pandey": { backboneRole: "Board Director — Regional Chapters", boardId: "FEA-CC9385" },
        "Priya Rawat": { backboneRole: "Board Director — Legal & Rights Governance", boardId: "FEA-CC9042" },
        "Rohit Chauhan": { backboneRole: "Board Director — Registry & Member Affairs", boardId: "FEA-CC8226" },
        "Vivek Singh": { backboneRole: "Board Director — Events & Gala Operations", boardId: "FEA-CC4931" },
        "Neha Karki": { backboneRole: "Board Director — Public Relations & Partnerships", boardId: "FEA-CC1041" }
    };

    function openProfileForMember(memberName, sectionId = "", overrideRole = "") {
        if (!profileModal) return;
        const cleanName = (memberName || "").trim();
        const data = memberProfiles[cleanName];
        if (!data) return;

        const isBackboneView = sectionId === "board" || Boolean(overrideRole);
        const backboneEntry = isBackboneView ? BACKBONE_13_ROLES[cleanName] : null;
        const record = findMemberRecord(cleanName, sectionId);
        const memberId = (backboneEntry && backboneEntry.boardId) || (record ? record.id : "FEA-MEMBER");
        const displayRole = isBackboneView
            ? (overrideRole || (backboneEntry && backboneEntry.backboneRole) || data.role)
            : ((record && record.role) || data.role);

        const idEl = document.getElementById('profile-modal-id');
        if (idEl) {
            idEl.style.display = 'inline-block';
            idEl.innerText = memberId;
        }

        const verBadge = document.getElementById('profile-modal-verified-badge');
        if (verBadge) {
            verBadge.style.display = 'inline-block';
            verBadge.innerText = record?.preVerified2027
                ? '✓ Verified Upto 2027 (New Wing)'
                : '✓ Verified Upto 2027';
        }

        document.getElementById('profile-modal-name').innerText = cleanName;
        document.getElementById('profile-modal-role').innerText = displayRole;
        document.getElementById('profile-modal-bio').innerText = data.bio;

        const expElement = document.getElementById('profile-modal-exp-val');
        if (expElement) {
            expElement.innerText = data.experience ? data.experience.replace(/[^0-9.]/g, '') + '+' : "N/A";
        }

        let status = "Pro";
        const roleString = data.role.toLowerCase();
        if (roleString.includes("director") || roleString.includes("president")) status = "Exec.";
        else if (roleString.includes("lead") || roleString.includes("supervisor") || roleString.includes("architect")) status = "Lead";
        document.getElementById('profile-modal-status').innerText = status;

        const skillsContainer = document.getElementById('profile-modal-skills');
        skillsContainer.innerHTML = '';
        data.skills.forEach(skill => {
            skillsContainer.innerHTML += `<span style="background: rgba(234, 179, 8, 0.1); border: 1px solid rgba(234, 179, 8, 0.2); color: var(--accent-gold); padding: 6px 14px; border-radius: 20px; font-size: 0.75rem; font-weight: bold; letter-spacing: 1px;">${skill.trim()}</span>`;
        });

        const contribWrap = document.getElementById('profile-modal-contrib-wrap');
        const contribBox = document.getElementById('profile-modal-contributions');
        if (contribWrap && contribBox) {
            if (Array.isArray(data.contributions) && data.contributions.length > 0) {
                contribBox.innerHTML = data.contributions.map(text => {
                    const [title, ...rest] = text.split(':');
                    return `<p style="color: var(--text-muted); font-size: 0.85rem; line-height: 1.5; margin: 0;">• <strong style="color: #fff;">${title}:</strong>${rest.join(':')}</p>`;
                }).join('');
                contribWrap.style.display = 'block';
            } else {
                contribWrap.style.display = 'none';
                contribBox.innerHTML = '';
            }
        }

        const awardsContainer = document.getElementById('profile-modal-awards');
        awardsContainer.innerHTML = '';
        if (data.awards) {
            data.awards.split(',').forEach(award => {
                const text = award.replace(/🏆/g, '').trim();
                if (text) {
                    awardsContainer.innerHTML += `
                    <div style="display: flex; align-items: center; gap: 10px; background: rgba(212, 175, 55, 0.08); border: 1px solid rgba(212, 175, 55, 0.25); padding: 6px 12px; border-radius: 8px;">
                        <span style="font-size: 1rem;">🏆</span>
                        <span style="color: #f8fafc; font-size: 0.82rem; font-weight: 600;">${text}</span>
                    </div>`;
                }
            });
        }

        profileModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    if (profileModal) {
        document.addEventListener('click', (e) => {
            const card = e.target.closest('.profile-trigger');
            if (!card) return;
            const memberName = card.getAttribute('data-member') || card.querySelector('p')?.innerText;
            const isBoardCard = Boolean(card.closest('#board-list')) || card.classList.contains('board-card');
            const sectionId = isBoardCard ? 'board' : (card.closest('section')?.id || '');
            const overrideRole = card.getAttribute('data-board-role') || '';
            openProfileForMember(memberName, sectionId, overrideRole);
        });

        const qrMemberId = new URLSearchParams(window.location.search).get('member');
        if (qrMemberId) {
            const matchedRecord = memberRegistry.find(m => m.id === qrMemberId.trim().toUpperCase());
            if (matchedRecord) {
                openProfileForMember(matchedRecord.name);
            }
        }

        document.getElementById('close-profile-modal')?.addEventListener('click', () => {
            profileModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        profileModal.addEventListener('click', (e) => {
            if (e.target === profileModal) {
                profileModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // 6. Join Modal Logic
    const joinModal = document.getElementById('join-modal');
    if (joinModal) {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.join-trigger')) {
                e.preventDefault();
                joinModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });

        document.getElementById('close-join-modal')?.addEventListener('click', () => {
            joinModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        joinModal.addEventListener('click', (e) => {
            if (e.target === joinModal) {
                joinModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.active').forEach(modal => modal.classList.remove('active'));
            document.body.style.overflow = 'auto';
        }
    });

    // 7. Mobile Navigation Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navContainer = document.querySelector('.nav-container');
    if (mobileMenu && navContainer) {
        mobileMenu.addEventListener('click', () => navContainer.classList.toggle('active'));
        navContainer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navContainer.classList.remove('active'));
        });
    }

    // 8. Corner Crop Marks, Avatars & Member ID Pills on Cards
    function getInitials(name) {
        return name.trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    }

    function addCornerMarks(el) {
        if (el.querySelector('.corner-mark')) return;
        const tl = document.createElement('span');
        tl.className = 'corner-mark tl';
        const br = document.createElement('span');
        br.className = 'corner-mark br';
        el.appendChild(tl);
        el.appendChild(br);
    }

    document.querySelectorAll('.about-box, .spotlight-card, .cert-card').forEach(addCornerMarks);

    document.querySelectorAll('.card.profile-trigger:not(.spotlight-card)').forEach(card => {
        addCornerMarks(card);
        const roleEl = card.querySelector('h3');
        const nameEl = card.querySelector('p');
        if (roleEl && nameEl && !card.querySelector('.card-identity')) {
            const nameText = nameEl.innerText.trim();
            const roleText = roleEl.innerText.trim();
            const sectionId = card.closest('section')?.id || '';
            const memberId = findMemberId(nameText, sectionId);
            card.innerHTML = `
                <span class="corner-mark tl"></span>
                <span class="corner-mark br"></span>
                <div class="card-identity">
                    <div class="nominee-avatar">${getInitials(nameText)}</div>
                    <div>
                        <h3>${roleText}</h3>
                        <p>${nameText}</p>
                    </div>
                </div>
                <div class="card-footer-cta">
                    <span class="member-id-pill">${memberId}</span>
                    <span>View Dossier ↗</span>
                </div>
            `;
        }
    });

    // 9. Interactive Stats Counter on Home
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'), 10);
                const suffix = el.getAttribute('data-suffix') || '';
                const duration = 1200;
                const startTime = performance.now();

                function updateCount(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    const current = Math.floor(progress * target);
                    el.innerText = (target >= 10000 ? current.toLocaleString('en-IN') : current) + suffix;
                    if (progress < 1) requestAnimationFrame(updateCount);
                    else el.innerText = (target >= 10000 ? target.toLocaleString('en-IN') : target) + suffix;
                }
                requestAnimationFrame(updateCount);
                observer.unobserve(el);
            });
        }, { threshold: 0.3 });

        statNumbers.forEach(num => statsObserver.observe(num));
    }

    // 10. Back-to-Top Floating Button
    const topBtn = document.createElement('button');
    topBtn.className = 'back-to-top';
    topBtn.setAttribute('aria-label', 'Back to top');
    topBtn.innerHTML = '↑';
    document.body.appendChild(topBtn);

    window.addEventListener('scroll', () => {
        topBtn.classList.toggle('show', window.scrollY > 350);
    });

    topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 11. Auto-Apply Page-Specific Theme
    const currentPage = window.location.pathname.split('/').pop().toLowerCase();
    const pageThemeMap = {
        'notices.html': 'theme-notices',
        'voting.html': 'theme-voting',
        'certifications.html': 'theme-certifications',
        'admin.html': 'theme-admin',
        'board.html': 'theme-board'
    };
    if (pageThemeMap[currentPage]) {
        document.body.classList.add(pageThemeMap[currentPage]);
    }

    // 12. Home Vault Directorate Filter + Scoped Live Search
    // - No search text + Directorate click => Keep full page visible & smooth-scroll to that directorate
    // - Search text active + Directorate selected => Show ONLY matching people in that selected directorate
    const homeDirSearch = document.getElementById('home-directory-search');
    const homeDirCount = document.getElementById('home-directory-count');
    const homeDirEmpty = document.getElementById('home-directory-empty');
    const vaultPills = document.querySelectorAll('#home-vault-filters .wing-pill[data-section]');

    if (homeDirSearch || vaultPills.length > 0) {
        const dirSectionIds = ['committee', 'video-editing', 'graphic-design', 'audio-sound', 'vfx-motion'];
        const dirSections = dirSectionIds
            .map(id => document.getElementById(id))
            .filter(Boolean);

        let selectedDirectorate = 'all';

        function applyVaultSearchAndFilter(scrollToSelected = false) {
            const q = (homeDirSearch?.value || '').trim().toLowerCase();

            // CASE 1: No search text -> Keep full page intact, scroll smoothly to selected directorate
            if (!q) {
                dirSections.forEach(sec => {
                    sec.style.display = '';
                    sec.querySelectorAll('.card.profile-trigger').forEach(card => {
                        card.style.display = '';
                    });
                });

                if (homeDirCount) homeDirCount.style.display = 'none';
                if (homeDirEmpty) homeDirEmpty.style.display = 'none';

                if (scrollToSelected && selectedDirectorate !== 'all') {
                    const targetSec = document.getElementById(selectedDirectorate);
                    if (targetSec) {
                        const y = targetSec.getBoundingClientRect().top + window.scrollY - 90;
                        window.scrollTo({ top: y, behavior: 'smooth' });
                    }
                }
                return;
            }

            // CASE 2: Search active -> Show ONLY matching people inside selected directorate (hide other directorates)
            let totalMatched = 0;

            dirSections.forEach(sec => {
                const isTargetSection = selectedDirectorate === 'all' || sec.id === selectedDirectorate;
                if (!isTargetSection) {
                    sec.style.display = 'none';
                    return;
                }

                const cards = sec.querySelectorAll('.card.profile-trigger');
                let secMatched = 0;
                cards.forEach(card => {
                    const match = card.innerText.toLowerCase().includes(q);
                    card.style.display = match ? '' : 'none';
                    if (match) {
                        secMatched++;
                        totalMatched++;
                    }
                });

                sec.style.display = secMatched > 0 ? '' : 'none';
            });

            if (homeDirCount) {
                homeDirCount.style.display = 'inline-block';
                homeDirCount.innerText = `${totalMatched} Found`;
            }
            if (homeDirEmpty) {
                homeDirEmpty.style.display = totalMatched === 0 ? 'block' : 'none';
            }
        }

        vaultPills.forEach(btn => {
            btn.addEventListener('click', () => {
                vaultPills.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedDirectorate = btn.getAttribute('data-section') || 'all';
                applyVaultSearchAndFilter(true);
            });
        });

        homeDirSearch?.addEventListener('input', () => {
            applyVaultSearchAndFilter(false);
        });
    }

    // 13. Shared Firebase-Synced Hybrid Live Traffic Counter (Consistent Across Devices + 14,676 to 35,967 + Real Active Users)
    const trafficEl = document.getElementById('live-traffic-count');
    if (trafficEl) {
        const MIN_TRAFFIC = 14676;
        const MAX_TRAFFIC = 35967;
        let baseTraffic = 15420;
        let realActiveUsers = 0;

        function clampTraffic(val) {
            return Math.max(MIN_TRAFFIC, Math.min(MAX_TRAFFIC, Math.round(val)));
        }

        function renderTraffic() {
            const total = clampTraffic(baseTraffic + realActiveUsers);
            trafficEl.innerText = total.toLocaleString('en-IN');
        }
        renderTraffic();

        (async function initSharedLivePresence() {
            try {
                const { initializeApp, getApps, getApp } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js");
                const { getDatabase, ref, onValue, push, set, runTransaction, onDisconnect, serverTimestamp } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js");

                const firebaseConfig = {
                    apiKey: "AIzaSyC7iCcElQL-XNuaGh6DRWVhc3phR-BYpV4",
                    authDomain: "fea-voting2026.firebaseapp.com",
                    databaseURL: "https://fea-voting2026-default-rtdb.asia-southeast1.firebasedatabase.app",
                    projectId: "fea-voting2026",
                    storageBucket: "fea-voting2026.firebasestorage.app",
                    messagingSenderId: "509840519426",
                    appId: "1:509840519426:web:1295c7f5f61f7afa61121b"
                };

                const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
                const db = getDatabase(app);
                const sharedBaseRef = ref(db, "fea_2026_live_traffic_base");
                const presenceListRef = ref(db, "fea_2026_live_presence");
                const connectedRef = ref(db, ".info/connected");

                await runTransaction(sharedBaseRef, (current) => {
                    if (current && typeof current.value === "number" && current.value >= MIN_TRAFFIC && current.value <= MAX_TRAFFIC) {
                        const elapsedSec = Math.max(0, Math.floor((Date.now() - (current.updatedAt || Date.now())) / 1000));
                        const drift = Math.floor((Math.random() * 80 - 25) * Math.min(1, elapsedSec / 90));
                        return {
                            value: clampTraffic(current.value + drift),
                            updatedAt: Date.now()
                        };
                    }
                    const initialSeed = MIN_TRAFFIC + Math.floor(Math.random() * 2400);
                    return {
                        value: clampTraffic(initialSeed),
                        updatedAt: Date.now()
                    };
                });

                onValue(sharedBaseRef, (snap) => {
                    const data = snap.val();
                    if (data && typeof data.value === "number") {
                        baseTraffic = clampTraffic(data.value);
                        renderTraffic();
                    }
                });

                onValue(connectedRef, (snap) => {
                    if (snap.val() === true) {
                        const mySessionRef = push(presenceListRef);
                        onDisconnect(mySessionRef).remove();
                        set(mySessionRef, { onlineAt: serverTimestamp() });
                    }
                });

                onValue(presenceListRef, (snap) => {
                    const activeObj = snap.val() || {};
                    realActiveUsers = Object.keys(activeObj).length;
                    renderTraffic();
                });

                function scheduleSharedTick() {
                    const delayMs = (Math.floor(Math.random() * 14) + 12) * 1000; // 12–25 sec slow natural pace
                    setTimeout(async () => {
                        const delta = Math.floor(Math.random() * 54) - 18; // -18 to +35 gentle swing
                        try {
                            await runTransaction(sharedBaseRef, (current) => {
                                const prev = (current && typeof current.value === "number") ? current.value : baseTraffic;
                                return {
                                    value: clampTraffic(prev + delta),
                                    updatedAt: Date.now()
                                };
                            });
                        } catch (e) {
                            baseTraffic = clampTraffic(baseTraffic + delta);
                            renderTraffic();
                        }
                        scheduleSharedTick();
                    }, delayMs);
                }
                scheduleSharedTick();
            } catch (e) {
                function scheduleLocalFallbackTick() {
                    const delayMs = (Math.floor(Math.random() * 14) + 12) * 1000;
                    setTimeout(() => {
                        const delta = Math.floor(Math.random() * 54) - 18;
                        baseTraffic = clampTraffic(baseTraffic + delta);
                        renderTraffic();
                        scheduleLocalFallbackTick();
                    }, delayMs);
                }
                scheduleLocalFallbackTick();
            }
        })();
    }

});
                    }
                });

                onValue(presenceListRef, (snap) => {
                    const activeObj = snap.val() || {};
                    realActiveUsers = Object.keys(activeObj).length;
                    renderTraffic();
                });
            } catch (e) {}
        })();
    }
});
