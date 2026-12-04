// script.js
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

    // 2. Complete Member ID Registry (Core: CC, Editorial: ED, Creative: GD)
    const memberRegistry = [
        // Core Committee
        { id: "FEA-CC2951", name: "Narendra Negi", role: "President", directorate: "Core Committee", exp: "15+ Years" },
        { id: "FEA-CC6234", name: "Ronish", role: "Vice President", directorate: "Core Committee", exp: "10+ Years" },
        { id: "FEA-CC9233", name: "Sarvesh Kushwaha", role: "Secretary & Executive Director", directorate: "Core Committee / Editorial", exp: "5+ Years" },
        { id: "FEA-CC9385", name: "Hemchand Pandey", role: "Joint Secretary", directorate: "Core Committee", exp: "7+ Years" },
        { id: "FEA-CC2681", name: "Sumit", role: "General Secretary", directorate: "Core Committee", exp: "8+ Years" },
        { id: "FEA-CC4658", name: "Inder Singh", role: "Treasurer", directorate: "Core Committee", exp: "7+ Years" },
        { id: "FEA-CC7891", name: "Pankaj Sharma", role: "CTO / IT Head", directorate: "Core Committee", exp: "8+ Years" },
        { id: "FEA-CC9975", name: "Manish Tiwari", role: "Joint Treasurer", directorate: "Core Committee", exp: "4 Years" },
        { id: "FEA-CC9042", name: "Priya Rawat", role: "Chief Legal Advisor", directorate: "Core Committee", exp: "3.5 Years" },
        { id: "FEA-CC8226", name: "Rohit Chauhan", role: "Membership Director", directorate: "Core Committee", exp: "3 Years" },
        { id: "FEA-CC4931", name: "Vivek Singh", role: "Event Logistics Head", directorate: "Core Committee", exp: "4 Years" },
        { id: "FEA-CC1041", name: "Neha Karki", role: "PR & Communications Head", directorate: "Core Committee", exp: "3 Years" },

        // Editorial Directorate (Including 4 New 2027 Designations — 3 to 5 Years Exp)
        { id: "FEA-ED2322", name: "Sarvesh Kushwaha", role: "Executive Director & Secretary", directorate: "Editorial Directorate", exp: "5+ Years" },
        { id: "FEA-ED4109", name: "Raghavendra Negi", role: "Deputy Executive Director", directorate: "Editorial Directorate", exp: "5 Years" },
        { id: "FEA-ED2814", name: "Deepak", role: "Post-Production Supervisor", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED5294", name: "Tanmay Pant", role: "Chief Grading Architect", directorate: "Editorial Directorate", exp: "4.5 Years" },
        { id: "FEA-ED5706", name: "Ankit Khanduri", role: "Lead Narrative Assembly Editor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED2606", name: "Anurag Shukla", role: "Trailer & Promo Editorial Supervisor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED8367", name: "Meenakshi Bhatt", role: "Archival & Documentary Lead Editor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED1188", name: "Abhishek Yadav", role: "Master Conform & Finishing Supervisor", directorate: "Editorial Directorate", exp: "3 Years" },
        { id: "FEA-ED9032", name: "Saurabh Panwar", role: "Multi-Cam Editorial Lead", directorate: "Editorial Directorate", exp: "3.5 Years" },
        { id: "FEA-ED6148", name: "Ritu Srivastava", role: "QC & Delivery Supervisor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED4444", name: "Niharika", role: "Associate Editor", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED7508", name: "Payal Rawat", role: "Post-Producer", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED5120", name: "Varun", role: "Project Coordinator", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED6696", name: "Pranit Bisht", role: "Resource Person", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED6843", name: "Prerna", role: "Colorist / DI", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED7492", name: "Ritika Bisht", role: "Junior Colorist", directorate: "Editorial Directorate", exp: "3 Years" },
        { id: "FEA-ED7166", name: "Sarthak", role: "Cinematics Supervisor", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED9414", name: "Aryan", role: "GFX Supervisor", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED2250", name: "Mallika Arora", role: "SFX Supervisor", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED6577", name: "Sunita Dandriyal", role: "VFX Supervisor", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED6381", name: "Keshav Rawat", role: "Motion Tracking Specialist", directorate: "Editorial Directorate", exp: "3.5 Years" },
        { id: "FEA-ED2469", name: "Nandini Nautiyal", role: "Supervising Editor", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED9815", name: "Neha Sharma", role: "Assistant Editor", directorate: "Editorial Directorate", exp: "2+ Years" },

        // Creative / Graphic Design Directorate (Shivani Joshi + Sneha Rana + 3 New Posts)
        { id: "FEA-GD5786", name: "Shivani Joshi", role: "Creative Director", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD3190", name: "Sneha Rana", role: "Deputy Creative Director", directorate: "Creative Directorate", exp: "5 Years" },
        { id: "FEA-GD5712", name: "Prashant", role: "Motion Graphic Designer", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD8494", name: "Sachin", role: "Production Artist", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD3308", name: "Devika Bora", role: "Post-Production Designer", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD6062", name: "Arjun Bisht", role: "3D Motion Artist", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD1405", name: "Priyanshi Joshi", role: "Concept Artist", directorate: "Creative Directorate", exp: "4+ Years" },
        { id: "FEA-GD7043", name: "Udit Sharma", role: "Post-Concept Artist", directorate: "Creative Directorate", exp: "4+ Years" },
        { id: "FEA-GD6956", name: "Divyansh", role: "Visualizer", directorate: "Creative Directorate", exp: "3+ Years" },
        { id: "FEA-GD8554", name: "Sanyam", role: "Associate Graphic Designer", directorate: "Creative Directorate", exp: "3+ Years" },
        { id: "FEA-GD7917", name: "Shailendra Singh", role: "Assistant Graphic Designer", directorate: "Creative Directorate", exp: "3+ Years" },
        { id: "FEA-GD2485", name: "Rohan Mishra", role: "Lead Matte Painter", directorate: "Creative Directorate", exp: "4 Years" },
        { id: "FEA-GD7533", name: "Simran Bisht", role: "UI/UX Screen Designer", directorate: "Creative Directorate", exp: "3 Years" },
        { id: "FEA-GD9166", name: "Kunal Pandey", role: "Cinematic Calligrapher", directorate: "Creative Directorate", exp: "3.5 Years" },
        { id: "FEA-GD2907", name: "Kavita Rautela", role: "Storyboard Illustrator", directorate: "Creative Directorate", exp: "4 Years" },
        { id: "FEA-GD7970", name: "Amit Rajput", role: "Texture & LookDev Artist", directorate: "Creative Directorate", exp: "3 Years" },
        { id: "FEA-GD4825", name: "Harshit Kandpal", role: "Shader Artist", directorate: "Creative Directorate", exp: "3.5 Years" },
        { id: "FEA-GD6147", name: "Ananya Nautiyal", role: "Layout Designer", directorate: "Creative Directorate", exp: "3 Years" },
        { id: "FEA-GD8293", name: "Devendra Joshi", role: "Virtual Set Designer", directorate: "Creative Directorate", exp: "4 Years" }
    ];
    window.FEA_MEMBER_REGISTRY = memberRegistry;

    function findMemberId(memberName, sectionId = "") {
        const cleanName = (memberName || "").trim();
        let prefix = "";
        if (sectionId === "committee") prefix = "FEA-CC";
        else if (sectionId === "video-editing") prefix = "FEA-ED";
        else if (sectionId === "graphic-design") prefix = "FEA-GD";

        if (prefix) {
            const exact = memberRegistry.find(m => m.name === cleanName && m.id.startsWith(prefix));
            if (exact) return exact.id;
        }
        const fallback = memberRegistry.find(m => m.name === cleanName);
        return fallback ? fallback.id : "FEA-MEMBER";
    }

    // 3. Complete Dossier Profiles (All Existing + New 2027 Members with 3-5 Years Exp)
    const memberProfiles = {
        "Narendra Negi": {
            role: "President",
            skills: ["Leadership", "Strategy", "Directing"],
            awards: "🏆 Best Leadership 2025, 🏆 Best Leadership 2024, 🏆 Creative Mindset 2023, 🏆 Visionary Founder 2022, 🏆 State Cinema Guardian 2021, 🏆 Lifetime Achievement in Cinema 2020, 🏆 Master Director of the Decade 2019, 🏆 Excellence in Regional Filmmaking 2016",
            experience: "15+ years",
            bio: "With over 15 years of relentless dedication to regional and national cinema, Narendra has been the ultimate guiding force behind the Uttarakhand film industry. Recognizing the fractured nature of post-production work in the state, he founded the FEA with a singular vision: to unite isolated artists, secure their fundamental workplace rights, and establish a thriving creative ecosystem."
        },
        "Ronish": {
            role: "Vice President",
            skills: ["Studio Management", "Operations", "Client Relations"],
            awards: "🏆 Operational Excellence 2025, 🏆 Excellence in Management 2024, 🏆 Studio Strategist 2023, 🏆 Master of Operations 2022, 🏆 Commercial Producer of the Year 2020, 🏆 Regional Production Pioneer 2018, 🏆 Breakthrough Studio Manager 2015",
            experience: "10+ years",
            bio: "Ronish is a strategic powerhouse with a comprehensive background in commercial video production, agency relations, and studio management. He oversees the complex operational framework of FEA, ensuring that our massive freelance community has access to fair, standardized contracts and baseline pay scales."
        },
        "Sumit": {
            role: "General Secretary",
            skills: ["Administration", "Coordination", "Policy"],
            awards: "🏆 Outstanding Contribution 2025, 🏆 Administrative Pillar 2024, 🏆 Master Administrator 2023, 🏆 Core Framework Builder 2022, 🏆 Best Production Coordinator 2020, 🏆 Independent Cinema Advocate 2019",
            experience: "8+ years",
            bio: "Sumit is the administrative pillar of the association, managing all core member communications, internal policy drafting, and large-scale event coordination across Uttarakhand."
        },
        "Hemchand Pandey": {
            role: "Joint Secretary",
            skills: ["Coordination", "Outreach", "Member Relations"],
            awards: "🏆 Regional Leadership 2025, 🏆 Community Outreach 2024, 🏆 Grassroots Networker 2023, 🏆 Regional Pioneer 2022, 🏆 Kumaon Arts Catalyst 2020, 🏆 Emerging Cultural Leader 2018",
            experience: "7+ years",
            bio: "Hemchand operates as the vital right hand to the Secretary, managing state-wide communications, fast-tracking membership approvals, and overseeing regional creative hubs in Kumaon and Garhwal."
        },
        "Inder Singh": {
            role: "Treasurer",
            skills: ["Finance", "Budgeting", "Logistics"],
            awards: "🏆 Financial Excellence 2025, 🏆 Transparency Award 2024, 🏆 Budget Architect 2023, 🏆 Financial Strategist 2022",
            experience: "7+ years",
            bio: "Inder handled financial logistics, workshop budgets, and bulk software licensing programs for FEA Uttarakhand."
        },
        "Pankaj Sharma": {
            role: "CTO / IT Head",
            skills: ["Cloud Architecture", "Server Pipelines", "IT Security"],
            awards: "🏆 Tech Innovator 2025, 🏆 Digital Excellence 2024, 🏆 Cloud Systems Pioneer 2023",
            experience: "8+ years",
            bio: "Pankaj architected cloud storage pipelines and secure server infrastructure for collaborative editing across Uttarakhand."
        },
        "Manish Tiwari": {
            role: "Joint Treasurer",
            skills: ["Budget Allocation", "Event Funding", "Auditing"],
            awards: "🏆 Financial Integrity Award 2026, 🏆 Best Budget Strategist 2025",
            experience: "4 years",
            bio: "Manish tracked workshop sponsorships, membership allocations, and operational budgets at the Dehradun headquarters."
        },
        "Sarvesh Kushwaha": {
            role: "Executive Director & Secretary",
            skills: ["Film Editing", "VFX Supervision", "Cinematics", "Supervising Leader"],
            awards: "🏆 Best Video Editor 2025, 🏆 Master of VFX 2025, 🏆 Best Video Editor 2024, 🏆 Community Builder 2026, 🏆 Supervising Leader 2026",
            experience: "5+ years",
            bio: "Sarvesh stands as the senior-most video editor of the Film Editor's Association, bringing unparalleled expertise and creative vision to the post-production industry of Uttarakhand. As Executive Director of the Editorial Directorate and Secretary, he oversees technical workflows, mentors emerging editors, and ensures every major project meets global industry standards."
        },
        "Raghavendra Negi": {
            role: "Deputy Executive Director",
            skills: ["Editorial Operations", "Post-Pipeline Strategy", "Team Leadership"],
            awards: "🏆 Editorial Leadership 2026, 🏆 Senior Pipeline Architect 2025, 🏆 Feature Assembly Excellence 2024",
            experience: "5 years",
            bio: "Raghavendra serves as the Deputy Executive Director of the Editorial Directorate, working alongside the Executive Director to oversee studio workflows, multi-editor project coordination, and technical quality benchmarks across Uttarakhand. Over five years in narrative and commercial post-production, he has streamlined collaborative edit-bay pipelines and mentored emerging editors across Garhwal and Kumaon."
        },
        "Tanmay Pant": {
            role: "Chief Grading Architect",
            skills: ["ACES Color Science", "Dolby Vision HDR", "Look Development"],
            awards: "🏆 Master Color Scientist 2026, 🏆 Best HDR DI Grade 2025",
            experience: "4.5 years",
            bio: "Tanmay architects end-to-end ACEScct and HDR color pipelines for theatrical features, music videos, and streaming originals. With 4.5 years of specialized color-science experience, he masters multi-camera sensor matching across ARRI, RED, and Sony RAW formats while building custom show LUTs for regional productions."
        },
        "Keshav Rawat": {
            role: "Motion Tracking Specialist",
            skills: ["3D Camera Matchmove", "Planar Tracking", "Lens Distortion"],
            awards: "🏆 Precision Matchmove Award 2026, 🏆 VFX Tracking Lead 2025",
            experience: "3.5 years",
            bio: "Keshav specializes in solving complex handheld camera trajectories, object tracking, and planar surface inserts using SynthEyes, PFTrack, and Mocha Pro. Over 3.5 years on regional VFX slates, his sub-pixel matchmove accuracy has enabled seamless 3D CGI integration and set extensions."
        },
        "Ritika Bisht": {
            role: "Junior Colorist",
            skills: ["Shot Matching", "Skin Tone Isolation", "Rec.709 Grading"],
            awards: "🏆 Emerging Colorist 2026",
            experience: "3 years",
            bio: "Ritika handles primary exposure balancing, multi-camera color matching, and vectorscope skin-tone isolation under the Senior DI team. With three years of hands-on DaVinci Resolve experience, she ensures consistent tonal continuity across commercial and narrative timelines."
        },
        "Deepak": { role: "Post-Production Supervisor", skills: ["Workflow Design", "Troubleshooting", "Data Management"], awards: "🏆 Best Supervisor 2025, 🏆 Workflow Master 2024", experience: "4+ years", bio: "Deepak is the ultimate technical troubleshooter, ensuring flawless workflows between the editing, VFX, and audio mixing departments across Dehradun studios." },
        "Payal Rawat": { role: "Post-Producer", skills: ["Scheduling", "Budgeting", "Producing"], awards: "🏆 Schedule Master 2025, 🏆 Outstanding Producer 2024", experience: "4+ years", bio: "Payal is the master of timelines, client deliverables, and post-production budgets, shielding the creative team from external pressures while hitting release deadlines." },
        "Varun": { role: "Project Coordinator", skills: ["Timeline Versioning", "Logistics", "Client Logs"], awards: "🏆 Timeline Manager 2025, 🏆 Workflow Coordination 2024", experience: "4+ years", bio: "Varun handles daily timeline versioning, complex handoffs between the editing and VFX departments, and meticulous client review logs." },
        "Pranit Bisht": { role: "Resource Person", skills: ["Asset Management", "Tech Support", "Plugins"], awards: "🏆 Resourcefulness Award 2025, 🏆 Tech Guru 2024", experience: "3+ years", bio: "Pranit acquires, benchmarks, and distributes high-quality digital assets, industry-standard plugins, and AI editing workflows to FEA members." },
        "Prerna": { role: "Colorist / DI", skills: ["DaVinci Resolve", "HDR", "Look Development"], awards: "🏆 Best Color Grade 2025, 🏆 DI Specialist of the Year 2024", experience: "3+ years", bio: "An absolute master of DaVinci Resolve, Prerna crafts the final visual mood and emotional tone of the region's top films using advanced node trees." },
        "Sarthak": { role: "Cinematics Supervisor", skills: ["Composition", "Cinematography", "Visual Flow"], awards: "🏆 Visual Storyteller 2025, 🏆 Best Cinematic Eye 2024", experience: "3+ years", bio: "Sarthak ensures that visual framing, shot composition, and cinematic language remain consistent from camera capture to final render." },
        "Aryan": { role: "GFX Supervisor", skills: ["After Effects", "Title Sequences", "Motion Design"], awards: "🏆 Best Motion Graphics 2025, 🏆 Creative Tech Award 2024", experience: "3+ years", bio: "Aryan oversees dynamic motion graphics, complex title sequences, and kinetic typography for regional cinema and commercial campaigns." },
        "Mallika Arora": { role: "SFX Supervisor", skills: ["Audio Mixing", "Foley", "Sound Design"], awards: "🏆 Best Sound Design 2025, 🏆 Audio Excellence 2024", experience: "3+ years", bio: "Mallika builds immersive soundscapes, handling dialogue cleanup, Foley recording, and spatial audio mixdowns." },
        "Sunita Dandriyal": { role: "VFX Supervisor", skills: ["Nuke", "Compositing", "Tracking"], awards: "🏆 Best Visual Effects 2025, 🏆 VFX Pioneer 2024", experience: "3+ years", bio: "Sunita leads the visual effects team, specializing in Nuke node-based compositing, wire-removals, and seamless CGI integration." },
        "Nandini Nautiyal": { role: "Supervising Editor", skills: ["Continuity", "Narrative Structure", "Supervision"], awards: "🏆 Top Supervising Editor 2025, 🏆 Continuity Award 2024", experience: "4+ years", bio: "Nandini oversees macro-level editorial timelines, ensuring narrative continuity and emotional pacing across feature-length projects." },
        "Niharika": { role: "Associate Editor", skills: ["Commercials", "Assembly", "Detail Oriented"], awards: "🏆 Rising Star Editor 2025, 🏆 Best Assistant Edit 2024", experience: "4+ years", bio: "Niharika brings fresh, modern pacing styles to commercial edits and narrative assemblies while mentoring younger FEA members." },
        "Neha Sharma": { role: "Assistant Editor", skills: ["Media Management", "Proxies", "Assembly Cuts"], awards: "🏆 Dedication in Editing 2025, 🏆 Fast Pacer Award 2024", experience: "2+ years", bio: "Neha handles project ingestion, metadata organization, proxy generation, and multi-cam audio syncing for the senior editing team." },
        "Shivani Joshi": {
            role: "Creative Director",
            skills: ["Brand Identity", "Typography", "Creative Direction"],
            awards: "🏆 Creative Design Excellence 2025, 🏆 Best Brand Identity 2024, 🏆 Master Designer 2023",
            experience: "5+ years",
            bio: "Shivani leads the Creative Directorate of the FEA, setting the ultimate standard for cinematic posters, digital campaigns, and full-scale brand identities. She possesses a razor-sharp, modern aesthetic that has redefined how Uttarakhand films are marketed to the public."
        },
        "Sneha Rana": {
            role: "Deputy Creative Director",
            skills: ["Campaign Architecture", "Visual Systems", "Art Direction"],
            awards: "🏆 Deputy Design Leadership 2026, 🏆 Visual Campaign Excellence 2025, 🏆 Master Art Director 2024",
            experience: "5 years",
            bio: "Sneha serves as the Deputy Creative Director of the FEA, co-leading multi-platform theatrical campaigns, design governance, and creative mentorship across the Creative Directorate. With five years of studio branding and key-art experience, she translates complex script themes into unified poster series, title systems, and festival lookbooks."
        },
        "Harshit Kandpal": {
            role: "Shader Artist",
            skills: ["PBR Materials", "Procedural Nodes", "Octane & Cycles"],
            awards: "🏆 Best Procedural Shader 2026, 🏆 3D Surface Excellence 2025",
            experience: "3.5 years",
            bio: "Harshit builds physically accurate procedural shaders, weathered surface textures, and photorealistic lighting materials in Blender, Substance, and Octane. Over 3.5 years in 3D look development, his node-based material libraries have brought tactile realism to 3D title sequences and VFX assets."
        },
        "Ananya Nautiyal": {
            role: "Layout Designer",
            skills: ["Editorial Grids", "Pitch Decks", "Typography Systems"],
            awards: "🏆 Best Editorial Layout 2026",
            experience: "3 years",
            bio: "Ananya crafts structured Swiss-grid film pitch decks, festival lookbooks, theatrical billing blocks, and multi-page visual treatments. With three years of editorial layout experience, her precision with typographic hierarchy ensures complex production presentations read effortlessly."
        },
        "Devendra Joshi": {
            role: "Virtual Set Designer",
            skills: ["Unreal Engine 5", "LED Volume Stages", "3D Environments"],
            awards: "🏆 Virtual Production Pioneer 2026, 🏆 Best 3D Stage Design 2025",
            experience: "4 years",
            bio: "Devendra designs real-time 3D architectural interiors and Himalayan exterior environments in Unreal Engine 5 for LED volume virtual production and pre-visualization. Over four years in virtual stagecraft, his optimized 3D sets have enabled directors to shoot complex locations inside Dehradun studios."
        },
        "Prashant": { role: "Motion Graphic Designer", skills: ["Animation", "Keyframing", "Dynamic Motion"], awards: "🏆 Best Keyframing 2025, 🏆 Smooth Transitions 2024", experience: "5+ years", bio: "Prashant brings static designs to explosive life through advanced keyframing, dynamic motion, and fluid transitions." },
        "Arjun Bisht": { role: "3D Motion Artist", skills: ["Cinema 4D", "Blender", "3D Motion Graphics"], awards: "🏆 3D Innovator 2025, 🏆 Motion Excellence 2024", experience: "5+ years", bio: "Arjun utilizes Cinema 4D, Blender, and Unreal Engine to create custom 3D title cards, broadcast graphics, and holographic HUD elements." },
        "Sachin": { role: "Production Artist", skills: ["Print Optimization", "Vector Art", "Layouts"], awards: "🏆 Print Excellence 2025, 🏆 Best Output Art 2024", experience: "5+ years", bio: "Sachin ensures all digital designs—from highway billboards to theatrical packaging—are optimized in CMYK for flawless physical print." },
        "Devika Bora": { role: "Resource Person / Post-Production", skills: ["Asset Curation", "Final Polish", "Tool Mastery"], awards: "🏆 Design Educator 2025, 🏆 Tool Master 2024", experience: "5+ years", bio: "Devika manages the FEA design asset library and applies final cinematic polish to major post-production artwork." },
        "Priyanshi Joshi": { role: "Concept Artist", skills: ["Digital Painting", "Character Design", "Storyboarding"], awards: "🏆 Original Concept 2025, 🏆 Digital Canvas Award 2024", experience: "4+ years", bio: "Priyanshi turns raw script pages into vivid digital sketches, lighting studies, and character concepts." },
        "Udit Sharma": { role: "Concept Artist", skills: ["Environment Art", "World Building", "Matte Painting"], awards: "🏆 Best Environment Art 2025, 🏆 Concept Visionary 2024", experience: "4+ years", bio: "Udit builds expansive, detailed environments and world designs using advanced matte painting techniques." },
        "Divyansh": { role: "Visualizer", skills: ["Pre-Viz", "Animatics", "3D Mockups"], awards: "🏆 Best Pre-Viz 2025, 🏆 Idea Generator 2024", experience: "3+ years", bio: "Divyansh generates dynamic 3D pre-visualization animatics and camera mockups before production crews arrive on set." },
        "Sanyam": { role: "Associate Graphic Designer", skills: ["Social Media Assets", "Layouts", "Typography"], awards: "🏆 Promising Designer 2025, 🏆 Best Typography 2024", experience: "3+ years", bio: "Sanyam creates high-impact promotional graphics, social media assets, and custom typography treatments." },
        "Shailendra Singh": { role: "Assistant Graphic Designer", skills: ["Retouching", "Masking", "Vector Cleanup"], awards: "🏆 Outstanding Support 2025, 🏆 Vector Art Award 2024", experience: "3+ years", bio: "Shailendra executes high-end photo retouching, complex subject masking, and vector cleanups for the Creative Directorate." },
        "Priya Rawat": { role: "Chief Legal Advisor", skills: ["Freelance Contracts", "Copyright Law", "Dispute Resolution"], awards: "🏆 Legal Shield Award 2026, 🏆 Freelance Advocate 2025, 🏆 Contract Master 2024", experience: "3.5 years", bio: "Priya protects FEA members with standardized entertainment contracts, copyright enforcement, and payment dispute resolution." },
        "Rohit Chauhan": { role: "Membership Director", skills: ["Member Onboarding", "Grievance Redressal", "Regional Outreach"], awards: "🏆 Community Builder 2026, 🏆 Top Regional Networker 2025", experience: "3 years", bio: "Rohit manages member onboarding across all 13 districts of Uttarakhand, connecting rural artists with Dehradun studios." },
        "Vivek Singh": { role: "Event Logistics Head", skills: ["Venue Management", "Hardware Procurement", "Gala Logistics"], awards: "🏆 Master of Logistics 2026, 🏆 Best Event Coordinator 2025", experience: "4 years", bio: "Vivek orchestrates venue management, hardware procurement, and red-carpet logistics for FEA workshops and the Annual Awards Gala." },
        "Neha Karki": { role: "PR & Communications Head", skills: ["Press Releases", "Studio Partnerships", "Media Strategy"], awards: "🏆 Top Media Strategist 2026, 🏆 PR Campaign of the Year 2025", experience: "3 years", bio: "Neha leads press releases, studio partnerships, and national media outreach for FEA Uttarakhand." },
        "Ankit Khanduri": { role: "Lead Narrative Assembly Editor", skills: ["Narrative Film Editing", "Offline Assembly", "Scene Pacing"], awards: "🏆 Master of Narrative Flow 2026, 🏆 Assembly Editor of the Year 2025", experience: "4 years", bio: "Ankit shapes raw production takes into emotionally resonant offline narrative assemblies." },
        "Anurag Shukla": { role: "Trailer & Promo Editorial Supervisor", skills: ["Theatrical Trailers", "High-Retention Teasers", "Promotional Dynamics"], awards: "🏆 Best Trailer Cut 2026, 🏆 Teaser Architect Award 2025", experience: "4 years", bio: "Anurag crafts high-energy theatrical trailers and rhythmic promotional teasers." },
        "Meenakshi Bhatt": { role: "Archival & Documentary Lead Editor", skills: ["Long-Form Non-Fiction", "Archival Restoration", "Unscripted Structuring"], awards: "🏆 Documentary Storyteller 2026", experience: "4 years", bio: "Meenakshi shapes long-form documentary footage and archival Himalayan media into compelling non-fiction stories." },
        "Abhishek Yadav": { role: "Master Conform & Finishing Supervisor", skills: ["Online Conform", "DCP Mastering", "XML/EDL Roundtripping"], awards: "🏆 Picture Lock Excellence 2026, 🏆 Technical Conform Master 2025", experience: "3 years", bio: "Abhishek handles online RAW conform, VFX plate handoffs, and theatrical DCP mastering." },
        "Saurabh Panwar": { role: "Multi-Cam & Live Production Editorial Lead", skills: ["Multi-Camera Syncing", "Live Concert Editing", "Timecode Routing"], awards: "🏆 Multi-Cam Sync Specialist 2025", experience: "3.5 years", bio: "Saurabh leads multi-camera timecode syncing and live concert/event editorial workflows." },
        "Ritu Srivastava": { role: "QC & Delivery Supervisor", skills: ["Broadcast Standards", "Sync Drift Auditing", "Codec Architecture"], awards: "🏆 Zero-Artifact QC Lead 2026, 🏆 Pipeline Integrity Award 2025", experience: "4 years", bio: "Ritu enforces broadcast and OTT delivery compliance, color-space tagging, and frame-accurate QC audits." },
        "Rohan Mishra": { role: "Lead Matte Painter", skills: ["Set Extensions", "Photorealism", "2.5D Projections"], awards: "🏆 Digital Landscape Award 2026, 🏆 Environment Art Master 2025", experience: "4 years", bio: "Rohan creates photorealistic matte paintings and 2.5D set extensions using Photoshop and Nuke." },
        "Simran Bisht": { role: "UI/UX Screen Designer", skills: ["Futuristic HUDs", "Holographic UI", "Data Visualization"], awards: "🏆 FUI Visionary 2026, 🏆 Sci-Fi Interface Design 2025", experience: "3 years", bio: "Simran designs futuristic HUDs, holographic screens, and Fictional User Interfaces (FUI) for cinema." },
        "Kunal Pandey": { role: "Cinematic Calligrapher", skills: ["Custom Fonts", "Regional Scripts", "Title Aesthetics"], awards: "🏆 Best Custom Typography 2026", experience: "3.5 years", bio: "Kunal crafts bespoke cinematic calligraphy and regional script title treatments." },
        "Kavita Rautela": { role: "Storyboard Illustrator", skills: ["Pre-production Sketches", "Shot Blocking", "Animatics"], awards: "🏆 Shot Blocking Master 2026, 🏆 Visual Blueprint Award 2025", experience: "4 years", bio: "Kavita translates scripts into detailed shot-blocking storyboards and pre-production animatics." },
        "Amit Rajput": { role: "Texture & LookDev Artist", skills: ["3D Asset Texturing", "Material Generation", "PBR Workflows"], awards: "🏆 Best Surface Artist 2026", experience: "3 years", bio: "Amit builds physically based 3D textures and surface materials in Substance Painter." }
    };

    // 4. About Us Modal Logic
    const aboutTriggers = document.querySelectorAll('.about-trigger');
    const aboutModal = document.getElementById('about-modal');

    if (aboutTriggers.length > 0 && aboutModal) {
        const aboutData = {
            'intro': {
                title: 'History & Introduction',
                desc: 'Formed in 2021, the Film Editor\'s Association (FEA) of Uttarakhand stands as the premier collective representing the true backbone of the state\'s post-production industry. Born out of the critical necessity to unite isolated creative talents, the FEA serves as the unified voice for visual storytelling professionals, encompassing video editors, graphic designers, VFX artists, concept artists, and colorists. Now boasting over 15,000+ members across Uttarakhand, the FEA enforces fair pay scales, conducts masterclasses, resolves contract disputes, and hosts the annual FEA Creative Awards.'
            },
            'mission': {
                title: 'Our Mission',
                desc: 'To empower post-production artists through unity, ensuring fair compensation, credit protection, and safe, professional working environments across Uttarakhand.'
            },
            'vision': {
                title: 'Our Vision',
                desc: 'To establish Uttarakhand as a premier hub for world-class post-production and digital art by nurturing local talent and setting global industry benchmarks.'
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

    // 5. Profiles Modal Logic (Event Delegation + Member ID Visible)
    const profileModal = document.getElementById('profile-modal');

    function openProfileForMember(memberName, sectionId = "") {
        if (!profileModal) return;
        const cleanName = (memberName || "").trim();
        const data = memberProfiles[cleanName];
        if (!data) return;

        const memberId = findMemberId(cleanName, sectionId);
        const idEl = document.getElementById('profile-modal-id');
        if (idEl) {
            idEl.style.display = 'inline-block';
            idEl.innerText = memberId;
        }

        document.getElementById('profile-modal-name').innerText = cleanName;
        document.getElementById('profile-modal-role').innerText = data.role;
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

        const awardsContainer = document.getElementById('profile-modal-awards');
        awardsContainer.innerHTML = '';
        if (data.awards) {
            data.awards.split(',').forEach(award => {
                const text = award.replace(/🏆/g, '').trim();
                if (text) {
                    awardsContainer.innerHTML += `
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <span style="font-size: 1.1rem; filter: drop-shadow(0 0 5px rgba(234,179,8,0.5));">🏆</span>
                        <p style="color: var(--text-muted); font-size: 0.9rem; margin: 0;">${text}</p>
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
            const sectionId = card.closest('section')?.id || '';
            openProfileForMember(memberName, sectionId);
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

    // 9. Titles (awards.html)
    const awardCards = document.querySelectorAll('.member-award-card');
    if (awardCards.length > 0) {
        const committeeRoles = [
            'president', 'vice president', 'general secretary', 'joint secretary',
            'treasurer', 'cto', 'it head', 'legal advisor', 'membership director',
            'logistics head', 'pr & communications'
        ];
        const designRoles = [
            'creative director', 'deputy creative director', 'matte painter', 'ui/ux', 'calligrapher',
            'storyboard', 'texture', 'shader artist', 'layout designer', 'virtual set designer',
            'motion graphic', '3d motion', 'production artist', 'concept artist', 'visualizer',
            'graphic designer', 'resource person / post-production'
        ];

        let totalTags = 0;

        awardCards.forEach(card => {
            addCornerMarks(card);
            const nameEl = card.querySelector('h4');
            const roleEl = card.querySelector('.role');
            const tags = card.querySelectorAll('.tag');
            totalTags += tags.length;

            if (nameEl && roleEl && !card.querySelector('.award-card-head')) {
                const nameText = nameEl.innerText.trim();
                const roleText = roleEl.innerText.trim();
                const roleLower = roleText.toLowerCase();
                let group = 'Editorial Directorate';
                let secHint = 'video-editing';

                if (roleLower.includes('executive director')) {
                    group = 'Editorial Directorate';
                    secHint = 'video-editing';
                } else if (committeeRoles.some(r => roleLower.includes(r))) {
                    group = 'Core Committee';
                    secHint = 'committee';
                } else if (designRoles.some(r => roleLower.includes(r))) {
                    group = 'Creative Directorate';
                    secHint = 'graphic-design';
                }

                card.setAttribute('data-group', group);
                const memberId = findMemberId(nameText, secHint);

                const head = document.createElement('div');
                head.className = 'award-card-head';
                head.innerHTML = `
                    <div class="nominee-avatar">${getInitials(nameText)}</div>
                    <div>
                        <p class="role">${roleText}</p>
                        <h4>${nameText}</h4>
                        <span class="member-id-pill" style="margin-top: 6px;">${memberId}</span>
                    </div>
                `;
                nameEl.remove();
                roleEl.remove();
                card.prepend(head);
            }
        });

        const totalMembersEl = document.getElementById('awards-total-members');
        const totalTitlesEl = document.getElementById('awards-total-titles');
        const awardsEmptyEl = document.getElementById('awards-empty-state');
        if (totalMembersEl) totalMembersEl.innerText = awardCards.length;
        if (totalTitlesEl) totalTitlesEl.innerText = totalTags;

        let activeAwardGroup = 'all';
        let awardQuery = '';

        function filterAwards() {
            let visibleCount = 0;
            awardCards.forEach(card => {
                const matchGroup = activeAwardGroup === 'all' || card.getAttribute('data-group') === activeAwardGroup;
                const matchText = !awardQuery || card.innerText.toLowerCase().includes(awardQuery);
                const show = matchGroup && matchText;
                card.style.display = show ? '' : 'none';
                if (show) visibleCount++;
            });
            if (awardsEmptyEl) awardsEmptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
        }

        document.querySelectorAll('#awards-filters .filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#awards-filters .filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeAwardGroup = btn.getAttribute('data-group');
                filterAwards();
            });
        });

        const awardsSearch = document.getElementById('awards-search');
        if (awardsSearch) {
            awardsSearch.addEventListener('input', e => {
                awardQuery = e.target.value.trim().toLowerCase();
                filterAwards();
            });
        }
    }

    // 10. Interactive Stats Counter on Home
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

    // 11. Back-to-Top Floating Button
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

    // 12. Auto-Apply Page-Specific Theme
    const currentPage = window.location.pathname.split('/').pop().toLowerCase();
    const pageThemeMap = {
        'notices.html': 'theme-notices',
        'awards.html': 'theme-awards',
        'voting.html': 'theme-voting',
        'certifications.html': 'theme-certifications',
        'admin.html': 'theme-admin'
    };
    if (pageThemeMap[currentPage]) {
        document.body.classList.add(pageThemeMap[currentPage]);
    }

    // 13. Home Directory Live Search (index.html)
    const homeDirSearch = document.getElementById('home-directory-search');
    const homeDirCount = document.getElementById('home-directory-count');
    const homeDirEmpty = document.getElementById('home-directory-empty');
    if (homeDirSearch) {
        const dirSections = ['committee', 'video-editing', 'graphic-design', 'masterminds']
            .map(id => document.getElementById(id))
            .filter(Boolean);

        homeDirSearch.addEventListener('input', (e) => {
            const q = e.target.value.trim().toLowerCase();
            let totalMatched = 0;

            dirSections.forEach(sec => {
                const cards = sec.querySelectorAll('.card.profile-trigger');
                let secMatched = 0;
                cards.forEach(card => {
                    const match = !q || card.innerText.toLowerCase().includes(q);
                    card.style.display = match ? '' : 'none';
                    if (match) {
                        secMatched++;
                        totalMatched++;
                    }
                });
                sec.style.display = secMatched > 0 ? '' : 'none';
            });

            if (homeDirCount) {
                homeDirCount.style.display = q ? 'inline-block' : 'none';
                homeDirCount.innerText = `${totalMatched} Found`;
            }
            if (homeDirEmpty) {
                homeDirEmpty.style.display = q && totalMatched === 0 ? 'block' : 'none';
            }
        });
    }
});
