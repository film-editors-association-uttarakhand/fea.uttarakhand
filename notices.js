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
    const defaultNotices = [
        {
            "id": "sys_38",
            "badge": "Circular",
            "isLive": true,
            "date": "08 DEC 2026",
            "title": "Induction of Audio & Sound (FEA-SD) and VFX, CGI & Motion (FEA-VX) Directorates",
            "body": "Issued by the Core Committee Secretariat, Film Editor's Association (FEA), Uttarakhand:\n\nTo formally represent sound professionals, independent musicians, compositors, 3D/CGI artists, and AI visual workflow specialists across Uttarakhand, two dedicated technical directorates have been inducted into FEA Uttarakhand effective immediately:\n\n1. Audio & Sound Directorate (FEA-SD)\n• Led by Mallika Arora (Director of Audio & Sound — FEA-SD2250)\n• Covers Sound Designers, Foley Artists, Dialogue/ADR Editors, Re-Recording Mixers, BGM Composers, Mastering Engineers, Dolby Atmos Specialists, and Location Sound Leads.\n\n2. VFX, CGI & Motion Directorate (FEA-VX)\n• Led by Sunita Dandriyal (Director of VFX & CGI — FEA-VX6577)\n• Covers Motion & Title Animators, 3D/CGI Generalists, Matchmove & Tracking Leads, Nuke Compositors, Rotoscoping/Clean-Up Leads, AI Visual Workflow Specialists, FX/Houdini Artists, and CG Lighting Leads.\n\nAll newly inducted FEA-SD and FEA-VX members are pre-verified through 31 December 2027. Transferred members retain their original 4-digit member serial numbers under their new directorate prefixes.",
            "postedBy": "Sarvesh Kushwaha",
            "designation": "Secretary & Executive Director",
            "adminType": "Core Committee",
            "linkUrl": "index.html#audio-sound",
            "linkLabel": "View New Directorates ↗",
            "timestamp": 1765180000000
        },
        {
            "id": "sys_37",
            "badge": "Open",
            "isLive": true,
            "date": "06 DEC 2026",
            "title": "Official Gala Passes Available Now — 5th Annual FEA Awards Gala 2026",
            "body": "Official VIP Gala Passes and Formal Invitation Letters for the 5th Annual FEA Uttarakhand Awards Gala scheduled on 10 December 2026 in Dehradun are now live and available for download.\n\nAll registered members, 2026 Title Winners, and Directorate leads are requested to generate their personalized Gala Pass using their verified FEA Member ID through the Gala Portal. Entry to the red-carpet showreel screening and official title conferment ceremony requires a valid digital or printed Gala Pass at the venue gate.\n\nFor pass verification or venue logistics assistance, contact the Dehradun Secretariat at fea.uttarakhand@gmail.com.",
            "postedBy": "Vivek Singh",
            "designation": "Event Logistics Head",
            "adminType": "Core Committee",
            "linkUrl": "gala.html",
            "linkLabel": "Get Gala Pass ↗",
            "timestamp": 1765010000000
        },
        {
            "id": "sys_36",
            "badge": "Circular",
            "isLive": true,
            "date": "04 DEC 2026",
            "title": "Official 2027 Directorate Expansion & New Technical Designations",
            "body": "Issued from the Office of the Vice President, Film Editor's Association (FEA), Uttarakhand:\n\nTo accommodate the growing scale of regional cinema, HDR post-production, and virtual set workflows across Uttarakhand for the 2027 operational cycle, the Core Committee has formally instituted eight (8) specialized designations across our two primary directorates:\n\nEditorial Directorate Additions:\n• Deputy Executive Director — Raghavendra Negi\n• Chief Grading Architect — Tanmay Pant\n• Motion Tracking Specialist — Keshav Rawat\n• Junior Colorist — Ritika Bisht\n\nCreative Directorate Restructuring & Additions:\n• Creative Director — Shivani Joshi\n• Deputy Creative Director — Sneha Rana\n• Shader Artist — Harshit Kandpal\n• Layout Designer — Ananya Nautiyal\n• Virtual Set Designer — Devendra Joshi\n\nAll newly appointed office bearers are inducted into the official FEA Registry with immediate effect. General Membership intake remains open across all 13 districts of Uttarakhand via the Join FEA portal.",
            "postedBy": "Ronish",
            "designation": "Vice President",
            "adminType": "Core Committee",
            "linkUrl": "index.html#video-editing",
            "linkLabel": "View Updated Directorates ↗",
            "timestamp": 1764840000000
        },
        {
            "id": "sys_01",
            "badge": "Mandatory",
            "isLive": true,
            "date": "27 NOV 2026",
            "title": "Mandatory Annual Registry & Member ID Verification — Deadline: 5 DEC 2026",
            "body": "As part of the 2026–27 Annual Secretariat Audit, all registered members across the Core Committee, Editorial Directorate, and Creative Directorate are directed to verify their official FEA Member IDs on the Verification Portal on or before 5 DEC 2026 (11:59 PM IST).\n\nKey Compliance Requirements:\n• Confirm your assigned ID prefix: FEA-CC### (Core Committee), FEA-ED### (Editorial Directorate), or FEA-GD### (Creative Directorate).\n• Verify that your legal name, active designation, and years of experience match official association records.\n• Report any spelling errors, missing designations, or dual-wing discrepancies to fea.uttarakhand@gmail.com with the subject line 'ID Audit Correction'.\n\nNon-Compliance Notice:\nProfiles remaining unverified after 5 DEC 2026 will be placed on temporary administrative hold, pausing access to the FEA Cloud Asset Drive, legal contract backing, and 2026 Awards Gala e-invites until manual re-verification is completed.",
            "postedBy": "Sarvesh Kushwaha",
            "designation": "Secretary",
            "adminType": "Core Committee",
            "linkUrl": "verify.html",
            "linkLabel": "Verify Member ID ↗",
            "timestamp": 1764280000000
        },
        {
            "id": "sys_02",
            "badge": "Circular",
            "isLive": true,
            "date": "25 NOV 2026",
            "title": "Editorial Directorate Q4 Pipeline & DaVinci Resolve HDR Standards",
            "body": "To maintain uniform theatrical and OTT delivery quality across Uttarakhand's regional cinema ecosystem, the Editorial Directorate is enforcing updated Q4 2026 post-production and color pipeline standards effective immediately.\n\nMandatory Technical Specifications:\n• Color Pipeline: All feature and commercial timelines must use ACEScct or DaVinci Wide Gamut intermediate color spaces before final Rec.709 / HDR10 deliverables.\n• Proxy Naming: Follow standardized reel-and-timecode conventions (PROJ_SCENE_TAKE_CAM_PROXY.mov) to prevent media-offline errors during XML/AAF roundtrips.\n• Audio Sync & Stems: Deliver separated Dialogue (DX), Music (MX), and Effects (FX) stems at 48 kHz / 24-bit WAV alongside reference picture-lock exports.\n• Archive Backups: Maintain a 3-2-1 project file backup (local NVMe, studio NAS, and FEA encrypted cloud snapshot) prior to picture lock.\n\nSupervisors and lead editors are requested to brief their assistant teams before onboarding December 2026 production slates.",
            "postedBy": "Sarvesh Kushwaha",
            "designation": "Executive Director",
            "adminType": "Editorial Directorate",
            "linkUrl": "certifications.html",
            "linkLabel": "View Technical Tracks ↗",
            "timestamp": 1764100000000
        },
        {
            "id": "sys_03",
            "badge": "Active",
            "isLive": true,
            "date": "24 NOV 2026",
            "title": "FEA Titles 2026 — Live Voting Open Across All 34 Categories",
            "body": "Official public and member voting for the FEA Uttarakhand Titles 2026 is now live. This year's ballot honors excellence across 19 Editorial Directorate categories and 15 Creative Directorate categories.\n\nBallot Rules & Transparency Guidelines:\n• Eligibility: Each voter may cast exactly one (1) vote per category across all 34 directorate titles.\n• Live Standings: Vote counts and percentage bars update in real time directly on the Voting 2026 portal.\n• Fair Play Policy: Automated scripts, bot traffic, or coordinated ballot manipulation will trigger immediate disqualification of suspicious vote clusters upon IT audit.\n• Direct Sharing: Nominees may share direct category ballot links (?cat=...) across social media to mobilize genuine community support.\n\nFinal certified results will be sealed by the Core Committee and announced live at the Annual FEA Creative Awards Gala in Dehradun.",
            "postedBy": "Narendra Negi",
            "designation": "President",
            "adminType": "Core Committee",
            "linkUrl": "voting.html",
            "linkLabel": "Enter Voting Portal ↗",
            "timestamp": 1764000000000
        },
        {
            "id": "sys_04",
            "badge": "Circular",
            "isLive": false,
            "date": "22 NOV 2026",
            "title": "Annual FEA Uttarakhand Creative Awards Gala 2026 — Dehradun",
            "body": "The Event Logistics Wing is pleased to announce that the 5th Annual FEA Uttarakhand Creative Awards Gala will be hosted in Dehradun in late December 2026.\n\nEvent Highlights & Attendance Protocol:\n• Red Carpet & Showreel Screening: Doors open at 4:30 PM IST with a 4K projection of the 2026 Uttarakhand Post-Production Showcase.\n• Title Conferment: Official trophies and signed FEA master certificates will be presented to all 34 category winners and Core Committee honorees.\n• Pass Issuance: Verified nominees and registered members will receive QR-coded e-invites at their registered email addresses once ID verification closes on 5 DEC 2026.\n• Outstation Support: Travel coordination desks will operate from Dehradun ISBT and Dehradun Railway Station for members arriving from Kumaon and Garhwal districts.\n\nFormal dress code (Black / Charcoal / Gold accents) is recommended for all award recipients.",
            "postedBy": "Vivek Singh",
            "designation": "Event Logistics Head",
            "adminType": "Core Committee",
            "linkUrl": "awards.html",
            "linkLabel": "View Titles Directory ↗",
            "timestamp": 1763820000000
        },
        {
            "id": "sys_05",
            "badge": "Circular",
            "isLive": false,
            "date": "20 NOV 2026",
            "title": "Key Art, Poster & Theatrical Billing Block Guidelines 2026–27",
            "body": "To elevate the visual identity of Uttarakhand cinema across theatrical hoardings, festival catalogs, and streaming thumbnails, the Creative Directorate has issued revised key-art specifications for 2026–27.\n\nDesign & Pre-Press Directives:\n• Print Specifications: All theatrical one-sheets (27x40 inches) must be supplied in CMYK (300 DPI) with 0.25-inch bleed and outlined vector fonts.\n• Billing Block Integrity: Post-production leads—including Lead Editor, Colorist, VFX Supervisor, and Key Art Designer—must be credited in the official billing block at standard aspect ratios.\n• FEA Emblem Usage: Official FEA Uttarakhand seals must maintain clear-space margins equal to 25% of the emblem diameter and must not be stretched or recolored outside approved monochrome/gold variants.\n• OTT Safe Zones: Keep primary titles and faces inside the central 16:9 and 2:3 title-safe boundaries to prevent platform UI overlap.",
            "postedBy": "Sneha Rana",
            "designation": "Creative Director",
            "adminType": "Graphic Designer",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1763650000000
        },
        {
            "id": "sys_06",
            "badge": "Mandatory",
            "isLive": false,
            "date": "18 NOV 2026",
            "title": "Updated Freelance Contract & Credit Protection Charter (2026)",
            "body": "Following feedback from independent editors and designers across the state, the Chief Legal Advisory Wing has published the 2026 Standardized Freelance Post-Production Agreement.\n\nCore Protections Included:\n• Milestone Payments: Mandatory 30% booking advance, 40% on rough-cut/draft approval, and 30% prior to final master/high-res file handover.\n• Revision Caps: Standard contracts now cap complimentary rounds at two (2) consolidated feedback passes; additional changes are billed at the FEA hourly rate card.\n• Credit Guarantee: Production houses cannot remove on-screen or promotional credits of any editor, colorist, or graphic artist without documented written consent.\n• Dispute Redressal: Verified members facing non-payment beyond 30 days may file a formal grievance with the FEA Legal Desk for mediation and studio blacklisting review.",
            "postedBy": "Priya Rawat",
            "designation": "Chief Legal Advisor",
            "adminType": "Core Committee",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1763480000000
        },
        {
            "id": "sys_07",
            "badge": "Workshop",
            "isLive": true,
            "date": "15 NOV 2026",
            "title": "8K RAW Proxy Workflow & Multi-Editor Server Clinic",
            "body": "The Editorial Directorate is hosting an intensive live technical clinic on managing heavy 6K/8K RAW camera originals (RED R3D, ARRI LogC4, Sony X-OCN) on mid-range and studio workstations.\n\nSession Curriculum:\n• Automated batch proxy generation (ProRes Proxy / DNxHR LB) with burnt-in source timecode.\n• Configuring shared PostgreSQL / DaVinci Resolve Project Servers for simultaneous multi-editor collaboration.\n• Diagnosing and repairing corrupted timelines, dropped frames, and audio-sample drift during conform.\n• Live Q&A and real-time troubleshooting of member-submitted project bottlenecks.\n\nSchedule: Hybrid session (Dehradun Studio Hub + Live Stream) — Free for all verified FEA Editorial members.",
            "postedBy": "Deepak",
            "designation": "Post-Production Supervisor",
            "adminType": "Editorial Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1763220000000
        },
        {
            "id": "sys_08",
            "badge": "Workshop",
            "isLive": false,
            "date": "12 NOV 2026",
            "title": "Kinetic Typography & 3D Title Sequence Masterclass",
            "body": "Registration is open for a two-day weekend masterclass tailored for Graphic Designers and Motion Artists looking to craft theatrical opening credit sequences.\n\nWhat You Will Build:\n• Precision speed-graph and value-graph easing curves in Adobe After Effects for silky kinetic typography.\n• Extruding custom metallic 3D title cards in Blender and Cinema 4D with realistic volumetric fog and rim lighting.\n• Integrating optical lens flares, film halation, and sound-synced impact cuts into title reveals.\n\nParticipants who complete the final 15-second title assignment will receive an official FEA Workshop Completion Badge toward their Motion Typography certification.",
            "postedBy": "Prashant",
            "designation": "Lead Motion & Title Animator",
            "adminType": "VFX, CGI & Motion Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1762960000000
        },
        {
            "id": "sys_09",
            "badge": "Circular",
            "isLive": false,
            "date": "10 NOV 2026",
            "title": "FEA Cloud Asset Drive & Plugin Vault — Infrastructure Upgrade",
            "body": "Our Dehradun digital infrastructure team is upgrading the FEA Cloud Asset Drive and member verification servers to handle higher concurrent download speeds across Kumaon and Garhwal.\n\nUpgrade Details:\n• Bandwidth Expansion: Upgrading mirror nodes to 10 Gbps throughput for faster LUT packs, Foley libraries, and 4K film-grain downloads.\n• Security Hardening: Enforcing TLS 1.3 encryption and tokenized access links to protect unreleased member workprints from unauthorized sharing.\n• Maintenance Window: Scheduled for Sunday from 02:00 AM to 04:00 AM IST. Public website pages and Voting 2026 will remain unaffected.\n\nIf you encounter download errors post-maintenance, clear your browser cache or contact the IT Helpdesk.",
            "postedBy": "Pankaj Sharma",
            "designation": "CTO / IT Head",
            "adminType": "Core Committee",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1762780000000
        },
        {
            "id": "sys_10",
            "badge": "Open",
            "isLive": true,
            "date": "08 NOV 2026",
            "title": "Call for Showreels: FEA Uttarakhand Official 2026 Showcase",
            "body": "The PR & Communications Wing is curating the official 'FEA Uttarakhand 2026 Master Showreel', which will be screened at the Annual Gala and distributed to partner production houses in Mumbai, Delhi NCR, and Dehradun.\n\nSubmission Guidelines:\n• Length & Resolution: 45 to 60 seconds, 4K UHD (3840x2160) or 1080p MP4 (H.264 / ProRes 422), 24/25 fps.\n• Eligible Work: Narrative film cuts, commercial edits, VFX before/after breakdowns, color-grade wipes, motion titles, and key-art reels produced in 2025–26.\n• Credit Slate: Include a clean 3-second opening slate with your Full Name, FEA Member ID, and primary specialization.\n\nEmail your Google Drive / Vimeo download link to fea.uttarakhand@gmail.com with the subject '2026 Official Showreel Submission'.",
            "postedBy": "Neha Karki",
            "designation": "PR & Communications Head",
            "adminType": "Core Committee",
            "linkUrl": "mailto:fea.uttarakhand@gmail.com",
            "linkLabel": "Submit Showreel ↗",
            "timestamp": 1762610000000
        },
        {
            "id": "sys_11",
            "badge": "Circular",
            "isLive": false,
            "date": "05 NOV 2026",
            "title": "Kumaon & Garhwal Regional Chapter Meetups — Winter 2026",
            "body": "To ensure independent artists outside Dehradun have equal access to mentorship, legal backing, and studio referrals, the Joint Secretariat has scheduled regional chapter meetups across Uttarakhand.\n\nConfirmed Regional Hubs:\n• Kumaon Chapter (Haldwani & Rudrapur): Portfolio reviews, local studio tie-ups, and freelance grievance desk.\n• Garhwal Chapter (Kotdwar & Pauri): Student-editor onboarding, software clinic, and regional film collaboration mixer.\n• Dehradun HQ: Open townhall with Core Committee leads and technical supervisors.\n\nExact venue addresses and time slots will be emailed to registered members in each district 7 days prior to the meetup.",
            "postedBy": "Hemchand Pandey",
            "designation": "Joint Secretary",
            "adminType": "Core Committee",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1762350000000
        },
        {
            "id": "sys_12",
            "badge": "Mandatory",
            "isLive": true,
            "date": "03 NOV 2026",
            "title": "Official Member ID Verification Portal Live — Verify by 5 DEC 2026",
            "body": "The Membership Directorate has launched the public FEA Member ID Verification Portal so production houses, clients, and institutions can instantly authenticate official FEA Uttarakhand credentials.\n\nAction Required Before 5 DEC 2026:\n• Visit verify.html and enter your dedicated ID (e.g., FEA-CC001, FEA-ED001, FEA-GD001).\n• Confirm that your Active (2026) status badge, Directorate name, and experience tier display accurately.\n• Share your direct verification URL (verify.html?id=YOUR_ID) on resumes, LinkedIn profiles, and client proposals.\n\nAll active members must complete this verification check no later than 5 DEC 2026.",
            "postedBy": "Rohit Chauhan",
            "designation": "Membership Director",
            "adminType": "Core Committee",
            "linkUrl": "verify.html",
            "linkLabel": "Verify Member ID ↗",
            "timestamp": 1762180000000
        },
        {
            "id": "sys_13",
            "badge": "Open",
            "isLive": true,
            "date": "01 NOV 2026",
            "title": "New Membership & Directorate Intake (2026–27 Cycle)",
            "body": "The Film Editor's Association, Uttarakhand is officially accepting applications for the 2026–27 Membership and Directorate Intake across all 13 districts.\n\nAvailable Tracks:\n• General Membership: Open to aspiring editors, designers, film students, and content creators across Uttarakhand.\n• Editorial Directorate: Video Editing, Color Grading (DI), VFX Compositing, and Sound Design (requires verified portfolio/experience).\n• Creative Directorate: Graphic Design, Key Art, Concept Art, Motion Graphics, and 3D Title Design (requires verified portfolio/experience).\n\nApproved applicants receive an official FEA Member ID, access to regional workshops, legal contract templates, and inclusion in our state-wide hiring directory.",
            "postedBy": "Ronish",
            "designation": "Vice President",
            "adminType": "Core Committee",
            "linkUrl": "#join",
            "linkLabel": "Apply for Membership ↗",
            "timestamp": 1762000000000
        },
        {
            "id": "sys_14",
            "badge": "Urgent",
            "isLive": true,
            "date": "30 OCT 2026",
            "title": "Final Cutoff for 2026 Certification Portfolio Assessments",
            "body": "Members seeking official FEA Uttarakhand Master, Expert, or Specialist Certifications for the Winter 2026 cohort must submit their assessment dossiers before 10 DEC 2026.\n\nAssessment Dossier Requirements:\n• Select up to two (2) certification tracks from the Official Certifications Directory (Elite Master, Video Editing, Graphic Design, or VFX/Audio/Tech).\n• Submit unwatermarked project breakdowns, timeline screenshots or node-tree exports, and final rendered deliverables.\n• Include a brief technical statement explaining your workflow, software stack, and problem-solving approach.\n\nEvaluations are conducted blind by a three-member review panel from the respective Directorate.",
            "postedBy": "Sumit",
            "designation": "General Secretary",
            "adminType": "Core Committee",
            "linkUrl": "certifications.html",
            "linkLabel": "View Certifications ↗",
            "timestamp": 1761820000000
        },
        {
            "id": "sys_15",
            "badge": "Circular",
            "isLive": false,
            "date": "28 OCT 2026",
            "title": "Standardized OTT & Theatrical DCP Mastering Checklist",
            "body": "To reduce costly mastering rejections from multiplex chains and streaming aggregators, the Conform & Finishing Desk has issued the 2026 DCP & IMF Delivery Checklist.\n\nMandatory Pre-Master Checks:\n• Frame Rate & Cadence: True 24.000 fps for theatrical DCPs; 24/25 fps progressive with zero interlacing artifacts for OTT.\n• Color Space: XYZ 12-bit JPEG2000 for DCP; verified Rec.709 / P3-D65 metadata tags for digital masters.\n• Audio Loudness: Integrated loudness locked to -24 LKFS (±1 LU) for broadcast/OTT and calibrated cinema dynamics for 5.1 theatrical mixes.\n• Subtitles & Forced Narratives: Burn-in or timed-text SMPTE XML checked for spelling, reading speed, and safe margins.",
            "postedBy": "Abhishek Yadav",
            "designation": "Master Conform & Finishing Supervisor",
            "adminType": "Editorial Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1761650000000
        },
        {
            "id": "sys_16",
            "badge": "Workshop",
            "isLive": false,
            "date": "26 OCT 2026",
            "title": "Photorealistic Set Extensions & 2.5D Matte Painting Lab",
            "body": "The Creative Directorate invites concept artists, matte painters, and VFX compositors to a hands-on lab focused on seamless Himalayan environment extensions.\n\nLab Modules:\n• Sky replacement, mountain-ridge extensions, and atmospheric depth matching using real Uttarakhand location plates.\n• Exporting layered Photoshop PSD projections into Nuke and Blender for moving-camera 2.5D parallax.\n• Matching lens distortion, chromatic aberration, and natural shadow falloff so digital extensions remain completely invisible.\n\nAll registered attendees will receive practice raw plates and custom cloud/fog brush packs.",
            "postedBy": "Rohan Mishra",
            "designation": "Lead Matte Painter",
            "adminType": "Graphic Designer",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1761480000000
        },
        {
            "id": "sys_17",
            "badge": "Circular",
            "isLive": false,
            "date": "24 OCT 2026",
            "title": "Q4 Financial Transparency & Bulk Plugin Licensing Update",
            "body": "In line with our commitment to transparent governance, the Treasury has published the Q4 2026 allocation summary covering educational workshops, cloud storage hosting, and awards gala reserves.\n\nMember Benefit Updates:\n• Subsidized Plugin Bundles: Group-rate renewals for color, audio cleanup, and motion-graphics plugin suites are now active for verified 2026 members.\n• Workshop Funding: All official FEA technical clinics for Winter 2026 remain 100% free of charge for active members.\n• Audit Access: Core Committee and Directorate leads may review the full itemized Q4 ledger during the December review session.",
            "postedBy": "Inder Singh",
            "designation": "Treasurer",
            "adminType": "Core Committee",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1761300000000
        },
        {
            "id": "sys_18",
            "badge": "Workshop",
            "isLive": false,
            "date": "22 OCT 2026",
            "title": "Dolby Atmos & Spatial Soundscape Mixing Briefing",
            "body": "Sound defines half the cinematic experience. The SFX Supervision Wing is conducting a specialized technical briefing on building theatrical-grade mixes from challenging location audio.\n\nTopics Covered:\n• Dialogue restoration: Removing wind rumble, generator hum, and room reverb without introducing robotic artifacts.\n• Layering organic Foley (footsteps, cloth rustle, mountain ambience) to anchor cutaways and montage sequences.\n• Routing object-based beds for 5.1 surround and Dolby Atmos binaural fold-downs.\n\nRecommended for SFX Supervisors, Associate Editors, and independent filmmakers handling their own final mix.",
            "postedBy": "Mallika Arora",
            "designation": "Director of Audio & Sound",
            "adminType": "Audio & Sound Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1761130000000
        },
        {
            "id": "sys_19",
            "badge": "Circular",
            "isLive": false,
            "date": "20 OCT 2026",
            "title": "Regional Script Calligraphy & Opening Title Typography Standards",
            "body": "To preserve cultural authenticity in Uttarakhand cinema, the Creative Directorate has released a curated typography stylebook for Devanagari, Garhwali, and Kumaoni film titles.\n\nKey Recommendations:\n• Prioritize custom brush/vector calligraphy over overused default system fonts for primary theatrical title treatments.\n• Maintain clear legibility at mobile thumbnail scale (320px width) as well as 40-foot cinema projection.\n• Always archive editable vector outlines (.AI / .SVG) alongside high-resolution transparent PNGs for the editorial team.\n\nTwelve new custom Devanagari display ligature sheets have been added to the FEA Design Vault.",
            "postedBy": "Kunal Pandey",
            "designation": "Cinematic Calligrapher",
            "adminType": "Graphic Designer",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1760960000000
        },
        {
            "id": "sys_20",
            "badge": "Mandatory",
            "isLive": false,
            "date": "18 OCT 2026",
            "title": "Zero-Artifact QC Audit Policy for Regional Film Submissions",
            "body": "Effective Q4 2026, every feature film, short film, or documentary submitted to national festivals under FEA Uttarakhand endorsement must clear our Zero-Artifact Quality Control (QC) Audit.\n\nAutomated & Manual QC Checkpoints:\n• Video Integrity: Zero flash frames, black frames, macro-blocking, dead pixels, or illegal broadcast chroma spikes.\n• Audio-Video Sync: Lip-sync drift strictly within ±0.5 frames across the entire runtime.\n• Metadata & Slates: Clean head/tail leaders, accurate aspect-ratio matting, and verified end-credit spelling.\n\nSubmit test screeners at least 72 hours prior to festival deadlines for priority QC sign-off.",
            "postedBy": "Ritu Srivastava",
            "designation": "QC & Delivery Supervisor",
            "adminType": "Editorial Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1760780000000
        },
        {
            "id": "sys_21",
            "badge": "Circular",
            "isLive": false,
            "date": "16 OCT 2026",
            "title": "Updated Freelance Rate Card & Project Budgeting Guide (2026–27)",
            "body": "To combat unfair pricing and undercutting in the regional post-production market, the Joint Treasury has issued the 2026–27 Recommended Freelance Rate Card.\n\nWhat the Guide Covers:\n• Baseline per-day and per-project brackets for Assistant Editors, Lead Editors, Colorists, VFX Artists, and Graphic Designers.\n• Rush-fee multipliers (25%–50%) for overnight turnarounds and weekend emergency deliveries.\n• Hardware, render-time, and licensed stock-asset pass-through billing clauses.\n\nAll members are encouraged to reference this benchmark during client negotiations and pair it with the FEA Legal Contract Charter.",
            "postedBy": "Manish Tiwari",
            "designation": "Joint Treasurer",
            "adminType": "Core Committee",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1760610000000
        },
        {
            "id": "sys_22",
            "badge": "Workshop",
            "isLive": false,
            "date": "14 OCT 2026",
            "title": "AI-Assisted Rotoscoping & Clean-Plate VFX Clinic",
            "body": "Modern invisible VFX requires speed without sacrificing edge fidelity. Join the VFX Supervision team for a focused clinic on hybrid neural-plus-manual compositing.\n\nKey Techniques Covered:\n• Combining AI matte extraction with manual Bezier edge refinement for hair, motion blur, and semi-transparent fabrics.\n• Rapid boom-mic, crew-reflection, and safety-wire removal using temporal clean-plate patching in Nuke and After Effects.\n• 3D planar and camera tracking for screen replacements and signage swaps.\n\nOpen to all Editorial Directorate members and intermediate editors looking to expand into VFX.",
            "postedBy": "Sunita Dandriyal",
            "designation": "Director of VFX & CGI",
            "adminType": "VFX, CGI & Motion Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1760440000000
        },
        {
            "id": "sys_23",
            "badge": "Open",
            "isLive": false,
            "date": "12 OCT 2026",
            "title": "Design Vault Expansion: 500+ New Textures, Overlays & LUT Packs",
            "body": "The FEA Graphic Design & Post-Production Resource Library has been expanded with over 500 royalty-free, commercial-grade assets curated specifically for regional filmmakers and designers.\n\nNew Additions Now Available:\n• 35mm & 16mm real scanned film grain, halation overlays, and subtle dust/scratch plates in 4K.\n• Authentic Himalayan mist, deodar forest silhouettes, and atmospheric fog PNG/VDB elements.\n• Print-ready theatrical poster grid templates, festival laurel packs, and billing-block presets.\n\nVerified members can request direct download credentials through their Directorate Resource Person.",
            "postedBy": "Devika Bora",
            "designation": "Post-Production Designer",
            "adminType": "Graphic Designer",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1760260000000
        },
        {
            "id": "sys_24",
            "badge": "Circular",
            "isLive": false,
            "date": "10 OCT 2026",
            "title": "High-Retention Trailer & Teaser Pacing Guidelines (2026)",
            "body": "Promotional cuts make or break theatrical openings and digital releases. The Trailer & Promo Editorial Desk has compiled structural guidelines for cutting high-impact teasers.\n\nEditorial Principles:\n• Three-Act Micro-Arc: Establish the world in the first 15 seconds, escalate conflict with rhythmic sound risers, and peak with a clean signature hook.\n• Spoiler Discipline: Never reveal Act-3 twists or climax resolutions in primary theatrical trailers.\n• Dual-Format Delivery: Prepare native 16:9 cinema cuts alongside reframed 9:16 vertical cuts (with dedicated mobile-readable title cards) for Instagram Reels and YouTube Shorts.",
            "postedBy": "Anurag Shukla",
            "designation": "Trailer & Promo Supervisor",
            "adminType": "Editorial Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1760090000000
        },
        {
            "id": "sys_25",
            "badge": "Workshop",
            "isLive": false,
            "date": "08 OCT 2026",
            "title": "Pre-Production Storyboarding & Shot-Blocking Seminar",
            "body": "Great edits begin before cameras roll. This joint Creative and Editorial seminar focuses on translating complex scripts into actionable visual blueprints.\n\nSeminar Agenda:\n• Breaking down action and VFX-heavy scenes into clear shot-blocking frames with camera movement arrows.\n• Timing rough storyboard panels into edited 2D animatics with temp sound effects to test pacing before shoot day.\n• Aligning Directors, Cinematographers, and VFX Supervisors on lens choices and eyeline continuity.\n\nStoryboard artists and lead editors are encouraged to attend together.",
            "postedBy": "Kavita Rautela",
            "designation": "Storyboard Illustrator",
            "adminType": "Graphic Designer",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1759920000000
        },
        {
            "id": "sys_26",
            "badge": "Circular",
            "isLive": false,
            "date": "05 OCT 2026",
            "title": "Himalayan Archival & Documentary Restoration Initiative",
            "body": "FEA Uttarakhand has launched a long-term cultural preservation drive to digitize, clean, and restore aging VHS, BetaCam, and celluloid reels documenting Uttarakhand's cinema and folk heritage.\n\nHow Members Can Contribute:\n• Volunteer restoration hours for deflickering, stabilization, scratch removal, and AI-assisted upscaling.\n• Help catalog historical interviews and regional stage recordings with structured metadata and timecoded transcripts.\n• Contributors earn verified hours toward the prestigious 'Regional Cinema Preservationist (FEA-M10)' Master Credential.\n\nWrite to the Archival Desk via fea.uttarakhand@gmail.com to join the restoration roster.",
            "postedBy": "Meenakshi Bhatt",
            "designation": "Archival & Documentary Lead Editor",
            "adminType": "Editorial Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1759660000000
        },
        {
            "id": "sys_27",
            "badge": "Circular",
            "isLive": false,
            "date": "03 OCT 2026",
            "title": "FUI & Holographic Screen Design Showcase Submissions",
            "body": "The Creative Directorate is spotlighting Fictional User Interfaces (FUI), tactical HUDs, and on-screen mobile/computer graphics designed for films, web series, and music videos.\n\nSubmission Criteria:\n• Submit high-resolution motion clips or still breakdowns showing both the standalone UI design and the final composited shot.\n• Works demonstrating clean typography, believable data visualization, and diegetic lighting integration will be featured in the Q4 FEA Design Digest.\n• Selected designers will be invited to host a 20-minute breakdown during our December Creative Showcase.",
            "postedBy": "Simran Bisht",
            "designation": "UI/UX Screen Designer",
            "adminType": "Graphic Designer",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1759480000000
        },
        {
            "id": "sys_28",
            "badge": "Mandatory",
            "isLive": false,
            "date": "01 OCT 2026",
            "title": "Post-Production Scheduling & Anti-Burnout Working Hours Protocol",
            "body": "Sustainable creativity requires healthy edit-bay discipline. All FEA-affiliated studios and independent post-producers are advised to implement the 2026 Anti-Burnout Scheduling Protocol.\n\nStandard Shift Guidelines:\n• Maximum 10-hour standard edit-bay shift (including a mandatory 1-hour meal/eye-rest break) with at least 12 hours turnaround between consecutive days.\n• Consolidated Feedback Windows: Clients and directors must submit timecoded notes in single batches rather than fragmented midnight messages.\n• Overtime Compensation: Any work extending beyond standard hours or on declared public holidays must be pre-approved with overtime pay.\n\nMembers experiencing coercive scheduling practices may report confidentially to the Core Committee.",
            "postedBy": "Payal Rawat",
            "designation": "Post-Producer",
            "adminType": "Editorial Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1759310000000
        },
        {
            "id": "sys_29",
            "badge": "Active",
            "isLive": true,
            "date": "28 NOV 2026",
            "title": "Live Now: Member Recognition Directory & 2022–2026 Association Titles",
            "body": "The updated Member Recognition Directory is now live on the Titles portal, showcasing all honored Core Committee, Editorial Directorate, and Creative Directorate members from 2022 to the present.\n\nWhat You Can Do on the Titles Portal:\n• Filter honored members by Core Committee, Video Editing, or Graphic Design tracks.\n• Search by member name, role, or specific title award across 45+ honored profiles.\n• Cross-check your displayed FEA Member ID badge alongside your career titles.\n\nIf any awarded title from 2024–2026 is missing from your profile, email fea.uttarakhand@gmail.com with your certificate copy for inclusion.",
            "postedBy": "Sarvesh Kushwaha",
            "designation": "Secretary",
            "adminType": "Core Committee",
            "linkUrl": "awards.html",
            "linkLabel": "Explore Titles Directory ↗",
            "timestamp": 1764320000000
        },
        {
            "id": "sys_30",
            "badge": "Active",
            "isLive": true,
            "date": "28 NOV 2026",
            "title": "Live Now: 650+ Official FEA Accreditations & Certifications Open for Review",
            "body": "The complete Official FEA Accreditations & Certifications archive is live on the Certifications tab, featuring 650 verified institutional credentials across Governance, Editorial, and Creative Directorates.\n\nAvailable Archive Divisions:\n• Governance & Guild Leadership (200 Credentials): Including the 15,000+ Network Unification Honor spearheaded by Sarvesh Kushwaha.\n• Editorial & Post Directorate (250 Credentials): Offline assembly, 8K timeline optimization, HDR grading, VFX, and conform.\n• Creative & Design Directorate (200 Credentials): Theatrical key art, matte painting, 3D titles, calligraphy, and UI/UX screen design.\n\nUse the Archive Filter Vault on the Certifications page to inspect full 3:4 portrait citations.",
            "postedBy": "Sarvesh Kushwaha",
            "designation": "Executive Director",
            "adminType": "Editorial Directorate",
            "linkUrl": "certifications.html",
            "linkLabel": "Browse Certifications ↗",
            "timestamp": 1764310000000
        },
        {
            "id": "sys_31",
            "badge": "Active",
            "isLive": true,
            "date": "26 NOV 2026",
            "title": "The Masterminds & Full Member Dossiers Now Live on Home Portal",
            "body": "Interactive Member Dossiers and the 10-member Masterminds Spotlight are now live on the official FEA Uttarakhand Home portal.\n\nPortal Features:\n• Click any Core Committee, Editorial Directorate, or Creative Directorate card to open their full 2-column dossier with Member ID, core expertise, career milestones, and years of experience.\n• Explore The Masterminds section honoring the foundational leadership behind FEA Uttarakhand.\n• Share your verified profile directly with studios and production houses during project pitching.",
            "postedBy": "Neha Karki",
            "designation": "PR & Communications Head",
            "adminType": "Core Committee",
            "linkUrl": "index.html#masterminds",
            "linkLabel": "View The Masterminds ↗",
            "timestamp": 1764190000000
        },
        {
            "id": "sys_32",
            "badge": "Open",
            "isLive": true,
            "date": "23 NOV 2026",
            "title": "Expanded Join FEA Portal: District Chapters & Software Tagging Live",
            "body": "The upgraded Join FEA membership application is now live across all website tabs with district-level chapter mapping and primary software selection.\n\nNew Application Enhancements:\n• Select from all 13 Uttarakhand districts for direct Garhwal and Kumaon chapter onboarding.\n• Tag your primary tools (Premiere Pro, DaVinci Resolve, After Effects, Nuke, Photoshop, Illustrator, Blender) for faster project referrals.\n• Note: All Directorate and Specialist tiers (except General Member) require up to 3 years of verified experience.",
            "postedBy": "Rohit Chauhan",
            "designation": "Membership Director",
            "adminType": "Core Committee",
            "linkUrl": "#join",
            "linkLabel": "Open Join FEA Form ↗",
            "timestamp": 1763910000000
        },
        {
            "id": "sys_33",
            "badge": "Workshop",
            "isLive": false,
            "date": "29 SEP 2026",
            "title": "Unreal Engine LED Volume & Virtual Production Orientation",
            "body": "The VFX and 3D Motion wings are hosting an introductory orientation on real-time virtual production environments using Unreal Engine 5 and Blender.\n\nOrientation Highlights:\n• Building lightweight Himalayan exterior and studio interior stages for indie virtual shoots.\n• Camera frustum tracking basics and matching real-world key lights to LED wall reflections.\n• Asset optimization techniques for maintaining 24 fps real-time playback on single-GPU workstations.",
            "postedBy": "Arjun Bisht",
            "designation": "Lead 3D & CGI Generalist",
            "adminType": "VFX, CGI & Motion Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1759140000000
        },
        {
            "id": "sys_34",
            "badge": "Circular",
            "isLive": false,
            "date": "25 SEP 2026",
            "title": "Multi-Cam Live Concert & Cultural Stage Syncing Protocol",
            "body": "With the winter cultural festival season approaching across Uttarakhand, the Multi-Cam Editorial Desk has released standardized timecode and audio-sync guidelines for live stage productions.\n\nRecommended Field & Edit Practices:\n• Lock all cameras to matching frame rates (25 fps or 50 fps) and record a clean board feed alongside ambient audience mics.\n• Use slate claps or timecode generators at the start of every act to streamline Premiere Pro / DaVinci Resolve multi-cam bin syncing.\n• Deliver master archive cuts with clean lower-third safe zones for regional broadcast syndication.",
            "postedBy": "Saurabh Panwar",
            "designation": "Multi-Cam Editorial Lead",
            "adminType": "Editorial Directorate",
            "linkUrl": "",
            "linkLabel": "",
            "timestamp": 1758790000000
        },
        {
            "id": "sys_35",
            "badge": "Open",
            "isLive": false,
            "date": "20 SEP 2026",
            "title": "Partner Studio & Production House Hiring Directory Registration",
            "body": "Regional studios, ad agencies, and independent production houses operating in Uttarakhand can now register as Studio Affiliates to hire verified FEA editors, colorists, and graphic designers.\n\nAffiliate Benefits:\n• Direct access to pre-vetted Editorial (FEA-ED) and Creative (FEA-GD) portfolios.\n• Standardized FEA contract templates and transparent project rate benchmarks.\n• Priority listing for project openings and internship drives across our 15,000+ member network.",
            "postedBy": "Ronish",
            "designation": "Vice President",
            "adminType": "Core Committee",
            "linkUrl": "#join",
            "linkLabel": "Register as Studio Affiliate ↗",
            "timestamp": 1758360000000
        }
    ];

    /* =========================================================
       3. STATE, DOM REFERENCES & HELPERS
       ========================================================= */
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
            { name: "Shivani Joshi", role: "Chairperson (Board of Directors)" },
            { name: "Sarvesh Kushwaha", role: "Managing Director (Board of Directors)" },
            { name: "Narendra Negi", role: "Founding Director & Board Member" },
            { name: "Ronish", role: "Director of Operations (Board of Directors)" },
            { name: "Sunita Dandriyal", role: "Board Director — VFX, CGI & Motion" },
            { name: "Mallika Arora", role: "Board Director — Audio & Sound" },
            { name: "Sneha Rana", role: "Board Director — Campaigns & Design Systems" },
            { name: "Sumit", role: "Board Director — Governance & Secretariat" },
            { name: "Hemchand Pandey", role: "Board Director — Regional Chapters" },
            { name: "Priya Rawat", role: "Board Director — Legal & Rights Governance" },
            { name: "Rohit Chauhan", role: "Board Director — Registry & Member Affairs" },
            { name: "Vivek Singh", role: "Board Director — Events & Gala Operations" },
            { name: "Neha Karki", role: "Board Director — Public Relations & Partnerships" }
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

    function getActiveWingRoster(wingOverride = null) {
        const wing = wingOverride || currentAdmin?.wing || "Core Committee";
        return WING_OFFICIAL_ROSTER[wing] || [];
    }

    function populateWingRosterUI(wingOverride = null, prefillName = "", prefillRole = "") {
        const nameSelect = document.getElementById("notice-poster-name");
        const titleSelect = document.getElementById("notice-poster-title");
        if (!nameSelect || !titleSelect) return;

        const roster = getActiveWingRoster(wingOverride);
        const uniqueNames = [...new Set(roster.map(r => r.name))];
        const uniqueRoles = [...new Set(roster.map(r => r.role))];

        if (prefillName && !uniqueNames.includes(prefillName)) uniqueNames.unshift(prefillName);
        if (prefillRole && !uniqueRoles.includes(prefillRole)) uniqueRoles.unshift(prefillRole);

        nameSelect.innerHTML =
            `<option value="" disabled ${prefillName ? "" : "selected"}>Select Full Name</option>` +
            uniqueNames.map(n => `<option value="${escapeHTML(n)}" ${n === prefillName ? "selected" : ""}>${escapeHTML(n)}</option>`).join("");

        titleSelect.innerHTML =
            `<option value="" disabled ${prefillRole ? "" : "selected"}>Select Designation / Post</option>` +
            uniqueRoles.map(r => `<option value="${escapeHTML(r)}" ${r === prefillRole ? "selected" : ""}>${escapeHTML(r)}</option>`).join("");
    }

    function setupTwoWayRosterSync() {
        const nameSelect = document.getElementById("notice-poster-name");
        const titleSelect = document.getElementById("notice-poster-title");
        if (!nameSelect || !titleSelect) return;

        // Name selected -> Auto-select matching Post
        nameSelect.addEventListener("change", () => {
            const val = nameSelect.value.trim().toLowerCase();
            if (!val) return;
            const roster = getActiveWingRoster(editingNotice ? editingNotice.adminType : null);
            const match = roster.find(r => r.name.toLowerCase() === val);
            if (match) {
                titleSelect.value = match.role;
            }
        });

        // Post selected -> Auto-select matching Name (Vice Versa, Post shows ONLY post title)
        titleSelect.addEventListener("change", () => {
            const val = titleSelect.value.trim().toLowerCase();
            if (!val) return;
            const roster = getActiveWingRoster(editingNotice ? editingNotice.adminType : null);
            const match = roster.find(r => r.role.toLowerCase() === val);
            if (match) {
                nameSelect.value = match.name;
            }
        });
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

    function formatTodayDate() {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, "0");
        const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
        return `${day} ${months[now.getMonth()]} ${now.getFullYear()}`;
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
                        if (!val) return;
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

        return [...mergedCustom, ...mergedDefaults].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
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
            descEl.innerHTML = `Issued by <strong>${escapeHTML(featuredNotice.postedBy)}${roleText}</strong> • ${escapeHTML(featuredNotice.adminType)} — Click to read full circular & access portal links.`;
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
        if (emptyStateEl) emptyStateEl.style.display = filtered.length === 0 ? "block" : "none";

        if (pageIndicatorEl) pageIndicatorEl.innerText = `Page ${currentPage} of ${totalPages}`;
        if (prevPageBtn) prevPageBtn.disabled = currentPage <= 1;
        if (nextPageBtn) nextPageBtn.disabled = currentPage >= totalPages;

        gridEl.innerHTML = "";

        pageItems.forEach(notice => {
            const slug = getBadgeSlug(notice.badge);
            const card = document.createElement("div");
            card.className = `reg-card type-${slug}`;

            const noticeKey = notice.isDefault ? notice.id : (notice.firebaseKey || notice.id);
            card.setAttribute("data-key", noticeKey);
            card.setAttribute("data-default", notice.isDefault ? "1" : "0");

            const snippet = (notice.body || "").replace(/\s+/g, " ").trim();

            const adminControlsHtml = canManageNotice(notice)
                ? `<div class="notice-admin-btns" style="margin-top: 4px;">
                        <button class="notice-edit-btn" data-key="${escapeHTML(noticeKey)}" data-default="${notice.isDefault ? "1" : "0"}" title="Edit Notice">Edit</button>
                        <button class="notice-delete-btn" data-key="${escapeHTML(noticeKey)}" data-default="${notice.isDefault ? "1" : "0"}" title="Delete Notice">Delete</button>
                   </div>`
                : "";

            card.innerHTML = `
                <div class="reg-top">
                    <span class="notice-type-pill badge-${slug}">${escapeHTML(notice.badge || "Circular")}</span>
                    <span class="reg-year-tag">${escapeHTML(notice.date)}</span>
                </div>

                <div class="reg-center-block">
                    <div class="reg-div-label">${escapeHTML(notice.adminType)}</div>
                    <h4>${escapeHTML(notice.title)}</h4>
                    <p class="reg-sub">${escapeHTML(snippet)}</p>
                </div>

                <div class="reg-bottom">
                    <div class="reg-led">${escapeHTML(notice.postedBy)}</div>
                    <div class="reg-action-row">
                        ${notice.designation ? `<span>${escapeHTML(notice.designation)}</span>` : ""}
                        <span class="reg-arrow">Read Circular ↗</span>
                    </div>
                    ${adminControlsHtml}
                </div>
            `;
            gridEl.appendChild(card);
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
                    c.style.gridTemplateColumns = isMobile ? "1fr" : "165px 1fr 195px";
                    c.style.width = "100%";
                    c.style.minWidth = "0";
                });
            }
        }

        applyMobileVaultStack();
        window.addEventListener("resize", applyMobileVaultStack);
        });
    }

    /* =========================================================
       6. FULL NOTICE READER MODAL (WHITE CARD)
       ========================================================= */
    function openViewModal(notice) {
        if (!viewModal || !notice) return;
        const slug = getBadgeSlug(notice.badge);
        const noticeKey = notice.isDefault ? notice.id : (notice.firebaseKey || notice.id);

        const badgeEl = document.getElementById("view-notice-badge");
        badgeEl.innerText = notice.badge || "Circular";
        badgeEl.className = `notice-type-pill badge-${slug}`;

        document.getElementById("view-notice-date").innerText = notice.date || "";
        document.getElementById("view-notice-title").innerText = notice.title || "";
        document.getElementById("view-notice-body").innerText = notice.body || "";
        document.getElementById("view-notice-wing").innerText = notice.adminType || "";
        document.getElementById("view-notice-issuer").innerHTML = `
            Issued by: <strong>${escapeHTML(notice.postedBy)}</strong>
            ${notice.designation ? `<span class="notice-issuer-role">(${escapeHTML(notice.designation)})</span>` : ""}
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
        if (publisherWingBadge) publisherWingBadge.innerText = `Authorized Wing: ${currentAdmin.wing}`;
        populateWingRosterUI();
        postModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function openEditModal(notice) {
        if (!currentAdmin || !canManageNotice(notice)) return;
        editingNotice = notice;

        populateWingRosterUI(notice.adminType, notice.postedBy || "", notice.designation || "");
        document.getElementById("notice-badge-select").value = notice.badge || "Circular";
        document.getElementById("notice-title-input").value = notice.title || "";
        document.getElementById("notice-body-input").value = notice.body || "";
        document.getElementById("notice-link-url").value = notice.linkUrl || "";
        document.getElementById("notice-link-label").value = notice.linkLabel || "";

        if (postModalHeading) postModalHeading.innerText = "Edit Official Notice";
        if (postModalSubmitBtn) postModalSubmitBtn.innerText = "Save Notice Changes";
        if (publisherWingBadge) {
            publisherWingBadge.innerText = `Editing (${notice.adminType}) • Logged in as ${currentAdmin.wing}`;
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
            if (sessionLabelEl) sessionLabelEl.innerText = `Admin: ${currentAdmin.wing}`;
            if (openLoginBtn) openLoginBtn.style.display = "none";
            if (openPostBtn) openPostBtn.style.display = "inline-block";
            if (logoutBtn) logoutBtn.style.display = "inline-block";
            if (publisherWingBadge) publisherWingBadge.innerText = `Authorized Wing: ${currentAdmin.wing}`;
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

        const posterName = document.getElementById("notice-poster-name").value.trim();
        const posterTitle = document.getElementById("notice-poster-title").value.trim();
        const badge = document.getElementById("notice-badge-select").value;
        const title = document.getElementById("notice-title-input").value.trim();
        const body = document.getElementById("notice-body-input").value.trim();
        const linkUrl = document.getElementById("notice-link-url").value.trim();
        const linkLabel = document.getElementById("notice-link-label").value.trim();

        if (!posterName || !title || !body) return;

        // EDIT EXISTING NOTICE
        if (editingNotice) {
            if (!canManageNotice(editingNotice)) {
                showToast("You do not have permission to edit this notice");
                return;
            }

            const updatedNotice = {
                id: editingNotice.id,
                badge,
                isLive: ["Active", "Urgent", "Mandatory", "Open"].includes(badge),
                date: editingNotice.date,
                title,
                body,
                postedBy: posterName,
                designation: posterTitle,
                adminType: editingNotice.adminType,
                linkUrl,
                linkLabel,
                timestamp: editingNotice.timestamp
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
        const newNotice = {
            id: "notice_" + Date.now(),
            badge,
            isLive: ["Active", "Urgent", "Mandatory", "Open"].includes(badge),
            date: formatTodayDate(),
            title,
            body,
            postedBy: posterName,
            designation: posterTitle,
            adminType: currentAdmin.wing,
            linkUrl,
            linkLabel,
            timestamp: Date.now()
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
        showToast(`Notice Published by ${posterName} (${currentAdmin.wing})`);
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
    setupTwoWayRosterSync();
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
});