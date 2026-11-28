// certifications.js — 430 Official FEA Uttarakhand Certifications + Interactive Detail Modal
document.addEventListener("DOMContentLoaded", () => {
    const CERTIFICATIONS = [
  {
    "id": "FEA-M01",
    "track": "elite",
    "title": "Master Post-Production Architect",
    "level": "Master",
    "desc": "Validates complete mastery over the entire post-production pipeline, from proxy generation to final theatrical DCP delivery."
  },
  {
    "id": "FEA-M02",
    "track": "elite",
    "title": "Grandmaster of Visual Arts",
    "level": "Master",
    "desc": "The ultimate credential for creative direction, verifying unparalleled skill in cinematic branding, typography, and concept art."
  },
  {
    "id": "FEA-M03",
    "track": "elite",
    "title": "Certified Studio Lead",
    "level": "Master",
    "desc": "Authorizes the holder to manage and supervise multi-editor server environments and massive studio budgets."
  },
  {
    "id": "FEA-M04",
    "track": "elite",
    "title": "Cinematic Storytelling Fellow",
    "level": "Master",
    "desc": "An honorary certification proving exceptional ability to restructure narrative acts and save failing films in the edit bay."
  },
  {
    "id": "FEA-M05",
    "track": "elite",
    "title": "Workflow & Pipeline Innovator",
    "level": "Master",
    "desc": "Recognizes the ability to code custom scripts, build complex server nodes, and drastically reduce rendering bottlenecks."
  },
  {
    "id": "FEA-M06",
    "track": "elite",
    "title": "Certified Digital Imaging Technician",
    "level": "Master",
    "desc": "The crucial bridge between set and suite. Verifies flawless on-set data wrangling, live grading, and secure proxy generation."
  },
  {
    "id": "FEA-M07",
    "track": "elite",
    "title": "Dolby Atmos Mixing Master",
    "level": "Master",
    "desc": "Authorizes the holder to build immersive, object-based spatial audio beds required by top-tier streaming platforms and theatrical releases."
  },
  {
    "id": "FEA-M08",
    "track": "elite",
    "title": "Master of CGI Integration",
    "level": "Master",
    "desc": "Highest clearance for visual effects supervisors who seamlessly blend heavy 3D assets, lighting geometry, and live-action plates."
  },
  {
    "id": "FEA-M09",
    "track": "elite",
    "title": "Broadcast Standards Specialist",
    "level": "Master",
    "desc": "Certifies expertise in legal color gamuts, EBU R128 audio loudness limits, and strict network delivery specifications."
  },
  {
    "id": "FEA-M10",
    "track": "elite",
    "title": "Regional Cinema Preservationist",
    "level": "Master",
    "desc": "A highly specialized credential for restoring, upscaling, and digitizing degraded historical celluloid footage of Uttarakhand."
  },
  {
    "id": "FEA-M11",
    "track": "elite",
    "title": "Senior Color Science Architect",
    "level": "Master",
    "desc": "Mastery over complex color space transformations (ACES), LUT building, and matching raw profiles across different camera sensors."
  },
  {
    "id": "FEA-M12",
    "track": "elite",
    "title": "Authorized Foley Grandmaster",
    "level": "Master",
    "desc": "Recognizes unparalleled artistic ability in recording, syncing, and layering custom physical sound textures into the cinematic mix."
  },
  {
    "id": "FEA-M13",
    "track": "elite",
    "title": "Advanced Motion Typography Fellow",
    "level": "Master",
    "desc": "Awarded to designers pushing the boundaries of kinetic text, fluid transitions, and dynamic pacing in opening credit sequences."
  },
  {
    "id": "FEA-M14",
    "track": "elite",
    "title": "Digital Asset Management Specialist",
    "level": "Master",
    "desc": "Validates the ability to organize, secure, and route petabytes of raw metadata within massive, multi-editor studio server networks."
  },
  {
    "id": "FEA-M15",
    "track": "elite",
    "title": "Master of Unscripted Narrative",
    "level": "Master",
    "desc": "The highest editorial credential for documentary filmmakers who craft profound story arcs from hundreds of hours of raw, unstructured media."
  },
  {
    "id": "FEA-M16",
    "track": "elite",
    "title": "Master of Subtextual Editing",
    "level": "Master",
    "desc": "Unparalleled ability to cut scenes based purely on subtext and unspoken emotion."
  },
  {
    "id": "FEA-M17",
    "track": "elite",
    "title": "Grandmaster of Color Psychology",
    "level": "Master",
    "desc": "Authorizes the holder to architect the entire emotional color palette of a studio film."
  },
  {
    "id": "FEA-M18",
    "track": "elite",
    "title": "Master Visual Ethos Designer",
    "level": "Master",
    "desc": "Highest clearance for designing a franchise's complete visual and philosophical identity."
  },
  {
    "id": "FEA-M19",
    "track": "elite",
    "title": "Chief Render Architect",
    "level": "Master",
    "desc": "Mastery over massive render farms and distributed cloud processing for 8K VFX."
  },
  {
    "id": "FEA-M20",
    "track": "elite",
    "title": "Master of Generative AI Integration",
    "level": "Master",
    "desc": "Seamlessly blending neural-generated assets with practical live-action plates."
  },
  {
    "id": "FEA-M21",
    "track": "elite",
    "title": "Pioneer of Spatial Narrative",
    "level": "Master",
    "desc": "Editing mastery for VR, XR, and 360-degree immersive storytelling environments."
  },
  {
    "id": "FEA-M22",
    "track": "elite",
    "title": "Cinema Verite Fellow",
    "level": "Master",
    "desc": "Expertise in hyper-realistic, raw documentary editing with minimal manipulation."
  },
  {
    "id": "FEA-M23",
    "track": "elite",
    "title": "Master of Rhythmic Montage",
    "level": "Master",
    "desc": "Cutting sequences with mathematical precision to audio and psychological beats."
  },
  {
    "id": "FEA-M24",
    "track": "elite",
    "title": "Avant-Garde Structure Master",
    "level": "Master",
    "desc": "Certified to dismantle and successfully rebuild non-chronological narratives."
  },
  {
    "id": "FEA-M25",
    "track": "elite",
    "title": "Master Set Extension Artist",
    "level": "Master",
    "desc": "Flawless 2.5D integration of digital matte paintings into moving camera shots."
  },
  {
    "id": "FEA-M26",
    "track": "elite",
    "title": "Chief Holographic Designer",
    "level": "Master",
    "desc": "Designing interactive, light-emitting FUI (Fictional User Interfaces) for sci-fi."
  },
  {
    "id": "FEA-M27",
    "track": "elite",
    "title": "Grandmaster of Light Mapping",
    "level": "Master",
    "desc": "Perfect CGI shadow and global illumination matching to practical on-set lighting."
  },
  {
    "id": "FEA-M28",
    "track": "elite",
    "title": "Master of Immersive Soundscapes",
    "level": "Master",
    "desc": "Building sub-frequency tension beds and spatial audio for psychological thrillers."
  },
  {
    "id": "FEA-M29",
    "track": "elite",
    "title": "Worldbuilding Lore Master",
    "level": "Master",
    "desc": "Translating complex script lore into accurate, highly detailed digital concept art."
  },
  {
    "id": "FEA-M30",
    "track": "elite",
    "title": "Advanced Pixel Architect",
    "level": "Master",
    "desc": "Micro-level retouching and manipulation at the absolute pixel level."
  },
  {
    "id": "FEA-M31",
    "track": "elite",
    "title": "Virtual Production Grandmaster",
    "level": "Master",
    "desc": "Directing real-time rendering environments on massive LED volumes (Unreal Engine)."
  },
  {
    "id": "FEA-M32",
    "track": "elite",
    "title": "Quantum Rendering Specialist",
    "level": "Master",
    "desc": "Optimizing node-based networks for zero-latency playback of heavy visual effects."
  },
  {
    "id": "FEA-M33",
    "track": "elite",
    "title": "Master of Atmospheric Depth",
    "level": "Master",
    "desc": "Perfectly layering fog, dust, and particulate matter into deep Z-space composites."
  },
  {
    "id": "FEA-M34",
    "track": "elite",
    "title": "Master Aesthetician",
    "level": "Master",
    "desc": "Total command over the visual rhythm and typographic identity of title sequences."
  },
  {
    "id": "FEA-M35",
    "track": "elite",
    "title": "Certified Cinematic Illusionist",
    "level": "Master",
    "desc": "Executing flawless invisible effects that audiences never realize were digitally altered."
  },
  {
    "id": "FEA-M36",
    "track": "elite",
    "title": "Master of IMAX Mastering & Aspect Ratios",
    "level": "Master",
    "desc": "Certifies mastery in preparing 1.43:1 and 1.90:1 large-format theatrical exhibition masters."
  },
  {
    "id": "FEA-M37",
    "track": "elite",
    "title": "Grandmaster of ACES Color Pipelines",
    "level": "Master",
    "desc": "Validates end-to-end Academy Color Encoding System architecture across multi-vendor studio productions."
  },
  {
    "id": "FEA-M38",
    "track": "elite",
    "title": "Chief Post-Production Security Auditor",
    "level": "Master",
    "desc": "Authorizes MPA/TPN-grade content security audits for unreleased theatrical and OTT dailies."
  },
  {
    "id": "FEA-M39",
    "track": "elite",
    "title": "Master of Anamorphic Optical Matching",
    "level": "Master",
    "desc": "Certifies flawless matching of CGI elements to vintage anamorphic lens breathing, bokeh, and flares."
  },
  {
    "id": "FEA-M40",
    "track": "elite",
    "title": "Senior Theatrical DCP Packaging Fellow",
    "level": "Master",
    "desc": "Highest clearance for KDM encryption, multi-reel SMPTE DCP mastering, and multiplex QC sign-off."
  },
  {
    "id": "FEA-M41",
    "track": "elite",
    "title": "Master of OTT IMF Delivery Architecture",
    "level": "Master",
    "desc": "Certifies Netflix, Prime Video, and Apple TV+ Interoperable Master Format packaging and supplemental updates."
  },
  {
    "id": "FEA-M42",
    "track": "elite",
    "title": "Grandmaster of Film Emulation Science",
    "level": "Master",
    "desc": "Mastery over photochemical halation, dye-cloud grain modeling, and print-stock emulation curves."
  },
  {
    "id": "FEA-M43",
    "track": "elite",
    "title": "Master of Multi-Language Dubbing Direction",
    "level": "Master",
    "desc": "Validates lip-sync precision, tonal continuity, and multi-territory theatrical audio localization."
  },
  {
    "id": "FEA-M44",
    "track": "elite",
    "title": "Chief Cloud Post-Production Architect",
    "level": "Master",
    "desc": "Certifies designing zero-latency remote editing workstations and global media-sync clusters."
  },
  {
    "id": "FEA-M45",
    "track": "elite",
    "title": "Master of High-Frame-Rate Cinema",
    "level": "Master",
    "desc": "Expertise in 48fps, 60fps, and 120fps motion cadence management and optical-flow shutter synthesis."
  },
  {
    "id": "FEA-M46",
    "track": "elite",
    "title": "Grandmaster of Theatrical Trailer Strategy",
    "level": "Master",
    "desc": "Validates crafting globally competitive theatrical campaign trailers, teasers, and international spots."
  },
  {
    "id": "FEA-M47",
    "track": "elite",
    "title": "Master of Archival Nitrate & Celluloid Scanning",
    "level": "Master",
    "desc": "Specialized clearance for handling fragile 16mm/35mm film reels, wet-gate scanning, and color recovery."
  },
  {
    "id": "FEA-M48",
    "track": "elite",
    "title": "Senior Broadcast Live-Event Director",
    "level": "Master",
    "desc": "Certifies real-time editorial switching, instant replay orchestration, and satellite uplink QC."
  },
  {
    "id": "FEA-M49",
    "track": "elite",
    "title": "Master of Procedural World Generation",
    "level": "Master",
    "desc": "Highest credential for Houdini and Unreal Engine procedural terrains, cities, and ecosystems."
  },
  {
    "id": "FEA-M50",
    "track": "elite",
    "title": "Grandmaster of Digital Human Realism",
    "level": "Master",
    "desc": "Validates photorealistic skin shading, micro-expression blendshapes, and uncanny-valley elimination."
  },
  {
    "id": "FEA-M51",
    "track": "elite",
    "title": "Master of Acoustic Foley Architecture",
    "level": "Master",
    "desc": "Certifies designing custom theatrical Foley stages and signature sonic motifs for genre films."
  },
  {
    "id": "FEA-M52",
    "track": "elite",
    "title": "Chief Color Grading Suite Designer",
    "level": "Master",
    "desc": "Authorizes calibrating reference OLED monitors, D65 bias lighting, and theatrical projection grading rooms."
  },
  {
    "id": "FEA-M53",
    "track": "elite",
    "title": "Master of Stereoscopic 3D Finishing",
    "level": "Master",
    "desc": "Validates depth-budget planning, stereo window violations repair, and theatrical 3D mastering."
  },
  {
    "id": "FEA-M54",
    "track": "elite",
    "title": "Grandmaster of Long-Take Stitch Editing",
    "level": "Master",
    "desc": "Certifies executing undetectable hidden cuts to construct feature-length continuous-shot illusions."
  },
  {
    "id": "FEA-M55",
    "track": "elite",
    "title": "Master of Studio Post-Budgeting & Incentives",
    "level": "Master",
    "desc": "Expertise in structuring multi-crore post-production budgets, tax rebates, and vendor bidding."
  },
  {
    "id": "FEA-M56",
    "track": "elite",
    "title": "Senior Episodic Showrunner's Editor",
    "level": "Master",
    "desc": "Validates overseeing multi-editor web-series seasons while maintaining unified pacing and visual tone."
  },
  {
    "id": "FEA-M57",
    "track": "elite",
    "title": "Master of Musical & Concert Film Editing",
    "level": "Master",
    "desc": "Certifies beat-accurate multi-cam rhythmic cutting and multi-track stem mastering for live performances."
  },
  {
    "id": "FEA-M58",
    "track": "elite",
    "title": "Grandmaster of Creature VFX Supervision",
    "level": "Master",
    "desc": "Highest clearance for anatomical rigging, muscle simulation, and photorealistic creature integration."
  },
  {
    "id": "FEA-M59",
    "track": "elite",
    "title": "Master of Historical Period LookDev",
    "level": "Master",
    "desc": "Validates authentic era-accurate typography, props, color palettes, and optical lens recreation."
  },
  {
    "id": "FEA-M60",
    "track": "elite",
    "title": "Chief Real-Time Compositing Architect",
    "level": "Master",
    "desc": "Certifies live in-camera VFX compositing on virtual production LED stages."
  },
  {
    "id": "FEA-M61",
    "track": "elite",
    "title": "Master of Documentary Investigative Structuring",
    "level": "Master",
    "desc": "Validates building legally sound, emotionally gripping investigative narratives from massive evidence archives."
  },
  {
    "id": "FEA-M62",
    "track": "elite",
    "title": "Grandmaster of Sound-First Narrative Design",
    "level": "Master",
    "desc": "Certifies structuring entire sequences around diegetic sound bridges, silence, and acoustic tension."
  },
  {
    "id": "FEA-M63",
    "track": "elite",
    "title": "Master of HDR10+ & Dolby Vision Trim Passes",
    "level": "Master",
    "desc": "Validates manual SDR/HDR trim passes preserving director's intent across mobile, TV, and cinema displays."
  },
  {
    "id": "FEA-M64",
    "track": "elite",
    "title": "Senior Post-Production Legal & Clearance Fellow",
    "level": "Master",
    "desc": "Expertise in E&O insurance, music licensing, archival rights, and theatrical credit arbitration."
  },
  {
    "id": "FEA-M65",
    "track": "elite",
    "title": "Master of Action Continuity & Stunt Safety VFX",
    "level": "Master",
    "desc": "Certifies invisible rig removal, impact enhancement, and seamless stunt-double face replacements."
  },
  {
    "id": "FEA-M66",
    "track": "elite",
    "title": "Grandmaster of Stop-Motion & Mixed-Media Post",
    "level": "Master",
    "desc": "Validates wire removal, frame-rate blending, and tactile compositing for hybrid animation films."
  },
  {
    "id": "FEA-M67",
    "track": "elite",
    "title": "Master of Regional Folk & Heritage Cinema",
    "level": "Master",
    "desc": "Honorary master credential for elevating Garhwali, Kumaoni, and Himalayan storytelling to global festivals."
  },
  {
    "id": "FEA-M68",
    "track": "elite",
    "title": "Chief Post-Production AI Ethics & Workflow Lead",
    "level": "Master",
    "desc": "Certifies responsible, copyright-safe integration of machine learning tools in studio pipelines."
  },
  {
    "id": "FEA-M69",
    "track": "elite",
    "title": "Master of Theatrical Title & End-Crawl Architecture",
    "level": "Master",
    "desc": "Validates guild-compliant main-on-end title sequences and flicker-free theatrical credit crawls."
  },
  {
    "id": "FEA-M70",
    "track": "elite",
    "title": "Grandmaster of Psychological Horror Pacing",
    "level": "Master",
    "desc": "Certifies surgical control of dread, jump-scare timing, and disorienting editorial geometry."
  },
  {
    "id": "FEA-M71",
    "track": "elite",
    "title": "Master of Sports Broadcast & Highlight Storytelling",
    "level": "Master",
    "desc": "Validates rapid-turnaround tournament storytelling, slow-motion forensics, and broadcast graphics."
  },
  {
    "id": "FEA-M72",
    "track": "elite",
    "title": "Senior VFX Bidding & Vendor Supervision Fellow",
    "level": "Master",
    "desc": "Expertise in breaking down scripts into VFX shot lists, turnaround schedules, and global vendor bids."
  },
  {
    "id": "FEA-M73",
    "track": "elite",
    "title": "Master of Biopic & Docudrama Integration",
    "level": "Master",
    "desc": "Certifies blending real archival newsreel footage seamlessly with modern dramatic cinematography."
  },
  {
    "id": "FEA-M74",
    "track": "elite",
    "title": "Grandmaster of Underwater & Aerial Color Science",
    "level": "Master",
    "desc": "Validates restoring cyan-shifted underwater plates and high-altitude atmospheric haze balancing."
  },
  {
    "id": "FEA-M75",
    "track": "elite",
    "title": "Master of Interactive & Branching Cinema",
    "level": "Master",
    "desc": "Certifies non-linear state-machine editing and seamless audio transitions for interactive streaming films."
  },
  {
    "id": "FEA-M76",
    "track": "elite",
    "title": "Chief Studio Media Preservation Architect",
    "level": "Master",
    "desc": "Validates LTO tape archiving, checksum verification, and 50-year cold-storage studio vaulting."
  },
  {
    "id": "FEA-M77",
    "track": "elite",
    "title": "Master of Comedy Timing & Beat Calibration",
    "level": "Master",
    "desc": "Certifies frame-accurate comedic rhythm, deadpan hold durations, and audience-laughter pacing."
  },
  {
    "id": "FEA-M78",
    "track": "elite",
    "title": "Grandmaster of Sci-Fi & Fantasy Visual Lore",
    "level": "Master",
    "desc": "Validates cohesive visual language across HUDs, alien typography, energy FX, and world aesthetics."
  },
  {
    "id": "FEA-M79",
    "track": "elite",
    "title": "Master of Automotive & Commercial Finishing",
    "level": "Master",
    "desc": "Certifies flawless paint reflections, rig removals, and high-speed Phantom Flex4K grading."
  },
  {
    "id": "FEA-M80",
    "track": "elite",
    "title": "Senior Festival Distribution & Print Traffic Lead",
    "level": "Master",
    "desc": "Expertise in preparing global film festival deliverables, subtitles, press kits, and DCP logistics."
  },
  {
    "id": "FEA-M81",
    "track": "elite",
    "title": "Master of Hybrid Analog-Digital Workflows",
    "level": "Master",
    "desc": "Certifies shooting on film or printing digital masters back to 35mm celluloid for authentic texture."
  },
  {
    "id": "FEA-M82",
    "track": "elite",
    "title": "Grandmaster of Crowd Replication & Simulation",
    "level": "Master",
    "desc": "Validates stadium-scale digital crowd agents, clothing variation, and naturalistic motion cycles."
  },
  {
    "id": "FEA-M83",
    "track": "elite",
    "title": "Master of Acoustic Restoration & Forensic Audio",
    "level": "Master",
    "desc": "Certifies salvaging severely distorted location recordings for theatrical and documentary release."
  },
  {
    "id": "FEA-M84",
    "track": "elite",
    "title": "Chief Editorial Mentorship & Curriculum Fellow",
    "level": "Master",
    "desc": "Recognizes senior leaders training the next generation of post-production professionals in Uttarakhand."
  },
  {
    "id": "FEA-M85",
    "track": "elite",
    "title": "Master of Micro-Budget Feature Finishing",
    "level": "Master",
    "desc": "Validates achieving studio-grade color, sound, and VFX polish within tight independent budgets."
  },
  {
    "id": "FEA-M86",
    "track": "elite",
    "title": "Grandmaster of Pyro, Destruction & RBD Simulation",
    "level": "Master",
    "desc": "Certifies large-scale rigid-body collapse, debris fields, and volumetric smoke integration."
  },
  {
    "id": "FEA-M87",
    "track": "elite",
    "title": "Master of Stylized Animation Compositing",
    "level": "Master",
    "desc": "Validates 2D/3D painterly shaders, halftones, and stepped-frame compositing workflows."
  },
  {
    "id": "FEA-M88",
    "track": "elite",
    "title": "Senior Multi-Vendor Pipeline Technical Director",
    "level": "Master",
    "desc": "Certifies USD (Universal Scene Description) asset exchange across Maya, Houdini, Blender, and Nuke."
  },
  {
    "id": "FEA-M89",
    "track": "elite",
    "title": "Master of Theatrical Acoustic Calibration",
    "level": "Master",
    "desc": "Validates verifying X-curve room acoustics and 7.1/Atmos dynamic translation in mixing theaters."
  },
  {
    "id": "FEA-M90",
    "track": "elite",
    "title": "Grandmaster of Dramatic Monologue Editing",
    "level": "Master",
    "desc": "Certifies invisible performance sculpting, breath pacing, and emotional intensification in single-actor scenes."
  },
  {
    "id": "FEA-M91",
    "track": "elite",
    "title": "Master of Fashion & Luxury Film Finishing",
    "level": "Master",
    "desc": "Validates editorial beauty retouching, fabric color accuracy, and tactile rhythmic cutting."
  },
  {
    "id": "FEA-M92",
    "track": "elite",
    "title": "Chief Post-Production Crisis Recovery Specialist",
    "level": "Master",
    "desc": "Authorizes emergency intervention for delayed studio features facing imminent release lock deadlines."
  },
  {
    "id": "FEA-M93",
    "track": "elite",
    "title": "Master of Aerial Drone & Mountain Cinematography Post",
    "level": "Master",
    "desc": "Specialized Himalayan post-production mastery for stabilizing and grading high-altitude alpine footage."
  },
  {
    "id": "FEA-M94",
    "track": "elite",
    "title": "Grandmaster of Abstract Experimental Cinema",
    "level": "Master",
    "desc": "Recognizes visionary non-traditional editing, optical printing aesthetics, and avant-garde soundscapes."
  },
  {
    "id": "FEA-M95",
    "track": "elite",
    "title": "Master of Multi-Screen Museum & Dome Installations",
    "level": "Master",
    "desc": "Certifies ultra-wide projection mapping, 8K dome mastering, and synchronized multi-channel playback."
  },
  {
    "id": "FEA-M96",
    "track": "elite",
    "title": "Senior Color-Managed VFX Finishing Lead",
    "level": "Master",
    "desc": "Validates maintaining unbroken linear EXR color fidelity from camera raw through VFX to final DI."
  },
  {
    "id": "FEA-M97",
    "track": "elite",
    "title": "Master of Episodic Pilot Assembly",
    "level": "Master",
    "desc": "Certifies establishing the foundational visual grammar, tempo, and structural template for new series."
  },
  {
    "id": "FEA-M98",
    "track": "elite",
    "title": "Grandmaster of Matte-to-3D Projection Architecture",
    "level": "Master",
    "desc": "Validates complex camera moves through multi-layered 3D photogrammetry and matte-painted worlds."
  },
  {
    "id": "FEA-M99",
    "track": "elite",
    "title": "Master of Musical Score Spotting & Temp Tracking",
    "level": "Master",
    "desc": "Certifies collaborating with composers using frame-accurate temp scores and emotional cue sheets."
  },
  {
    "id": "FEA-M100",
    "track": "elite",
    "title": "Chief Broadcast Accessibility & Audio Description Lead",
    "level": "Master",
    "desc": "Validates cinema-grade closed captioning, SDH subtitling, and descriptive audio tracks."
  },
  {
    "id": "FEA-M101",
    "track": "elite",
    "title": "Master of Global Co-Production Post Pipelines",
    "level": "Master",
    "desc": "Certifies coordinating remote editorial, grading, and VFX hubs across international time zones."
  },
  {
    "id": "FEA-M102",
    "track": "elite",
    "title": "Grandmaster of Invisible Continuity Repair",
    "level": "Master",
    "desc": "Validates split-screen performance blending, digital wardrobe fixes, and seamless ADR timing."
  },
  {
    "id": "FEA-M103",
    "track": "elite",
    "title": "Master of Theatrical Key Art Campaign Direction",
    "level": "Master",
    "desc": "Certifies leading full 360-degree film visual campaigns from teaser poster to global OTT banners."
  },
  {
    "id": "FEA-M104",
    "track": "elite",
    "title": "Senior Real-Time Raytracing LookDev Architect",
    "level": "Master",
    "desc": "Validates cinematic lighting and physically accurate materials in real-time Unreal Engine 5 pipelines."
  },
  {
    "id": "FEA-M105",
    "track": "elite",
    "title": "Master of Wildlife & Nature Documentary Post",
    "level": "Master",
    "desc": "Certifies patience-driven behavioral editing, natural soundscape layering, and low-light denoising."
  },
  {
    "id": "FEA-M106",
    "track": "elite",
    "title": "Grandmaster of Optical Compositing & Lens Physics",
    "level": "Master",
    "desc": "Validates physically accurate depth-of-field bokeh, chromatic dispersion, and sensor noise matching."
  },
  {
    "id": "FEA-M107",
    "track": "elite",
    "title": "Master of Studio Post-Production Operations",
    "level": "Master",
    "desc": "Certifies executive oversight of multi-room edit facilities, staffing, and client SLA delivery."
  },
  {
    "id": "FEA-M108",
    "track": "elite",
    "title": "Chief Creative Franchise Visual Custodian",
    "level": "Master",
    "desc": "Authorizes maintaining strict visual and editorial continuity across multi-film cinematic universes."
  },
  {
    "id": "FEA-M109",
    "track": "elite",
    "title": "Master of High-Impact Political & Cultural Docs",
    "level": "Master",
    "desc": "Validates balanced, fair-use compliant, high-stakes editorial storytelling for public-interest cinema."
  },
  {
    "id": "FEA-M110",
    "track": "elite",
    "title": "Grandmaster of Post-Production Innovation",
    "level": "Master",
    "desc": "FEA's pinnacle honor for inventing original tools, techniques, or workflows adopted across the industry."
  },
  {
    "id": "FEA-V001",
    "track": "video",
    "title": "Certified Offline Editor",
    "level": "Core",
    "desc": "Mastery of rough assemblies and proxy workflows."
  },
  {
    "id": "FEA-V002",
    "track": "video",
    "title": "Advanced Timeline Optimization",
    "level": "Advanced",
    "desc": "Managing 8K raw files without hardware stutter."
  },
  {
    "id": "FEA-V003",
    "track": "video",
    "title": "Multi-Cam Sync Specialist",
    "level": "Core",
    "desc": "Flawless syncing of complex multi-camera and external audio shoots."
  },
  {
    "id": "FEA-V004",
    "track": "video",
    "title": "Narrative Pacing & Rhythm",
    "level": "Advanced",
    "desc": "Psychological frame manipulation for emotional impact."
  },
  {
    "id": "FEA-V005",
    "track": "video",
    "title": "DaVinci Resolve: HDR Grading",
    "level": "Expert",
    "desc": "Advanced node trees, color spaces, and Dolby Vision delivery."
  },
  {
    "id": "FEA-V006",
    "track": "video",
    "title": "Documentary Structure",
    "level": "Advanced",
    "desc": "Building cohesive narratives from hundreds of hours of unscripted footage."
  },
  {
    "id": "FEA-V007",
    "track": "video",
    "title": "Commercial & Short-Form",
    "level": "Core",
    "desc": "High-retention editing strategies for digital advertising."
  },
  {
    "id": "FEA-V008",
    "track": "video",
    "title": "Trailer & Teaser Dynamics",
    "level": "Expert",
    "desc": "Designing fast-paced, high-tension promotional cuts."
  },
  {
    "id": "FEA-V009",
    "track": "video",
    "title": "Archival Restoration Technician",
    "level": "Specialist",
    "desc": "Digitizing, upscaling, and cleaning vintage celluloid footage."
  },
  {
    "id": "FEA-V010",
    "track": "video",
    "title": "Conform & Mastering Lead",
    "level": "Expert",
    "desc": "Final technical checks, XML roundtripping, and absolute picture lock."
  },
  {
    "id": "FEA-V011",
    "track": "video",
    "title": "Non-Linear Pacing Specialist",
    "level": "Expert",
    "desc": "Crafting fluid transitions across multiple distinct timeframes."
  },
  {
    "id": "FEA-V012",
    "track": "video",
    "title": "Parallel Editing Architect",
    "level": "Advanced",
    "desc": "Building extreme tension through intercutting simultaneous events."
  },
  {
    "id": "FEA-V013",
    "track": "video",
    "title": "Advanced Dialogue Rhythm",
    "level": "Core",
    "desc": "Mastery of conversational micro-pauses and reaction shots."
  },
  {
    "id": "FEA-V014",
    "track": "video",
    "title": "Visual Match-Cut Master",
    "level": "Expert",
    "desc": "Seamlessly transitioning scenes using identical geometry and motion."
  },
  {
    "id": "FEA-V015",
    "track": "video",
    "title": "Invisible Edit Specialist",
    "level": "Advanced",
    "desc": "Hiding cuts within whip pans, object wipes, and shadow passes."
  },
  {
    "id": "FEA-V016",
    "track": "video",
    "title": "Micro-Expression Cutter",
    "level": "Core",
    "desc": "Selecting takes based on fractional changes in actor eye movement."
  },
  {
    "id": "FEA-V017",
    "track": "video",
    "title": "Emotional Arc Editor",
    "level": "Expert",
    "desc": "Structuring the timeline strictly around character psychological growth."
  },
  {
    "id": "FEA-V018",
    "track": "video",
    "title": "Suspense & Tension Builder",
    "level": "Advanced",
    "desc": "Using prolonged shots and negative space to induce anxiety."
  },
  {
    "id": "FEA-V019",
    "track": "video",
    "title": "Action Sequence Choreographer",
    "level": "Expert",
    "desc": "Maintaining spatial geography during rapid, multi-angle combat edits."
  },
  {
    "id": "FEA-V020",
    "track": "video",
    "title": "Sizzle Reel Specialist",
    "level": "Core",
    "desc": "High-energy, high-retention cuts for studio pitch decks."
  },
  {
    "id": "FEA-V021",
    "track": "video",
    "title": "Macro-Level Restructurer",
    "level": "Expert",
    "desc": "Moving entire scenes across acts to repair broken film pacing."
  },
  {
    "id": "FEA-V022",
    "track": "video",
    "title": "J-Cut & L-Cut Innovator",
    "level": "Core",
    "desc": "Advanced audio-leading transitions for smoother scene progression."
  },
  {
    "id": "FEA-V023",
    "track": "video",
    "title": "Audio-Driven Cut Master",
    "level": "Advanced",
    "desc": "Syncing visual impacts flawlessly to low-frequency musical hits."
  },
  {
    "id": "FEA-V024",
    "track": "video",
    "title": "Flashback Sequence Designer",
    "level": "Core",
    "desc": "Using distinct visual language and frame rates for memory recall."
  },
  {
    "id": "FEA-V025",
    "track": "video",
    "title": "Dreamscape Edit Specialist",
    "level": "Advanced",
    "desc": "Crafting surreal, logic-defying continuity for psychological sequences."
  },
  {
    "id": "FEA-V026",
    "track": "video",
    "title": "Fast-Twitch Promo Editor",
    "level": "Expert",
    "desc": "Algorithmic-friendly pacing for modern social media teasers."
  },
  {
    "id": "FEA-V027",
    "track": "video",
    "title": "Real-Time Sync Virtuoso",
    "level": "Core",
    "desc": "Managing live line-cuts for multi-camera broadcasting."
  },
  {
    "id": "FEA-V028",
    "track": "video",
    "title": "Montage Tempo Specialist",
    "level": "Advanced",
    "desc": "Condensing long-form narratives into highly emotive musical sequences."
  },
  {
    "id": "FEA-V029",
    "track": "video",
    "title": "Split-Screen Architect",
    "level": "Expert",
    "desc": "Designing multi-perspective visual framing within a single canvas."
  },
  {
    "id": "FEA-V030",
    "track": "video",
    "title": "Kuleshov Effect Master",
    "level": "Advanced",
    "desc": "Manipulating audience perception through precise shot juxtaposition."
  },
  {
    "id": "FEA-V031",
    "track": "video",
    "title": "Premiere Pro Studio Workflow",
    "level": "Core",
    "desc": "End-to-end project setup, bins, proxies, and collaborative Team Projects in Adobe Premiere Pro."
  },
  {
    "id": "FEA-V032",
    "track": "video",
    "title": "Avid Media Composer Fundamentals",
    "level": "Core",
    "desc": "Mastering bin locking, trim modes, and broadcast-standard editorial workflows in Media Composer."
  },
  {
    "id": "FEA-V033",
    "track": "video",
    "title": "Final Cut Pro Magnetic Timeline",
    "level": "Core",
    "desc": "High-speed compound clips, roles-based audio organization, and optimized Apple Silicon workflows."
  },
  {
    "id": "FEA-V034",
    "track": "video",
    "title": "DaVinci Resolve Cut & Edit Page",
    "level": "Core",
    "desc": "Precision dual-timeline cutting, sync bins, and integrated roundtrip-free editing."
  },
  {
    "id": "FEA-V035",
    "track": "video",
    "title": "Dailies Sync & ScriptSync Logging",
    "level": "Core",
    "desc": "Organizing camera reports, slate markers, and script-lined takes for feature productions."
  },
  {
    "id": "FEA-V036",
    "track": "video",
    "title": "Feature Film Rough Cut Assembly",
    "level": "Advanced",
    "desc": "Translating full screenplay scenes into a cohesive first assembly cut with director notes."
  },
  {
    "id": "FEA-V037",
    "track": "video",
    "title": "Director's Cut Collaboration",
    "level": "Advanced",
    "desc": "Managing iterative creative feedback, alternate scene versions, and screening review sessions."
  },
  {
    "id": "FEA-V038",
    "track": "video",
    "title": "Picture Lock & Turnover Prep",
    "level": "Expert",
    "desc": "Preparing clean AAF, EDL, XML, and reference quicktimes for Sound, VFX, and DI turnovers."
  },
  {
    "id": "FEA-V039",
    "track": "video",
    "title": "Split-Screen Performance Compositing",
    "level": "Advanced",
    "desc": "Combining the best actor performances from different takes within the same locked shot."
  },
  {
    "id": "FEA-V040",
    "track": "video",
    "title": "Speed Ramping & Optical Flow",
    "level": "Core",
    "desc": "Crafting smooth variable-speed time remapping without ghosting or frame-interpolation artifacts."
  },
  {
    "id": "FEA-V041",
    "track": "video",
    "title": "Music Video Rhythmic Cutting",
    "level": "Advanced",
    "desc": "Syncing visual beats, lip-sync vocals, and dynamic transitions for commercial music videos."
  },
  {
    "id": "FEA-V042",
    "track": "video",
    "title": "Podcast & Multi-Host Video Editing",
    "level": "Core",
    "desc": "Automated speaker switching, dynamic reframing, and crisp conversational pacing for video podcasts."
  },
  {
    "id": "FEA-V043",
    "track": "video",
    "title": "YouTube Long-Form Retention Editing",
    "level": "Core",
    "desc": "Hook engineering, visual pattern interrupts, and narrative pacing for digital creator channels."
  },
  {
    "id": "FEA-V044",
    "track": "video",
    "title": "Vertical 9:16 Reels & Shorts Mastery",
    "level": "Core",
    "desc": "Dynamic auto-reframe, kinetic captions, and 3-second scroll-stopping hook construction."
  },
  {
    "id": "FEA-V045",
    "track": "video",
    "title": "Documentary Interview Sculpting",
    "level": "Advanced",
    "desc": "Removing filler words, bridging bites seamlessly, and preserving authentic speaker emotion."
  },
  {
    "id": "FEA-V046",
    "track": "video",
    "title": "B-Roll Visual Metaphor Layering",
    "level": "Core",
    "desc": "Elevating voiceover narratives with purposeful cutaways and thematic visual juxtaposition."
  },
  {
    "id": "FEA-V047",
    "track": "video",
    "title": "News & Broadcast Package Editing",
    "level": "Core",
    "desc": "Tight-deadline turnaround editing with lower-thirds, SOTs, and broadcast loudness compliance."
  },
  {
    "id": "FEA-V048",
    "track": "video",
    "title": "Corporate & Brand Film Storytelling",
    "level": "Core",
    "desc": "Crafting polished executive profiles, product launches, and brand heritage films."
  },
  {
    "id": "FEA-V049",
    "track": "video",
    "title": "Wedding & Luxury Event Cinema",
    "level": "Core",
    "desc": "Emotional multi-day event storytelling, speech weaving, and cinematic highlight pacing."
  },
  {
    "id": "FEA-V050",
    "track": "video",
    "title": "Real Estate & Architectural Editing",
    "level": "Core",
    "desc": "Smooth stabilized walkthrough pacing, speed-ramped drone transitions, and warm color continuity."
  },
  {
    "id": "FEA-V051",
    "track": "video",
    "title": "Travel & Adventure Montage Editing",
    "level": "Core",
    "desc": "High-energy whip transitions, ambient sound bridges, and sweeping landscape pacing."
  },
  {
    "id": "FEA-V052",
    "track": "video",
    "title": "Sports Highlight & Hype Reel Editing",
    "level": "Advanced",
    "desc": "Explosive beat-matched cuts, slow-motion impact peaks, and energetic crowd sound design."
  },
  {
    "id": "FEA-V053",
    "track": "video",
    "title": "Educational & E-Learning Video Post",
    "level": "Core",
    "desc": "Clean screen-capture integration, chapter pacing, and callout graphics for instructional media."
  },
  {
    "id": "FEA-V054",
    "track": "video",
    "title": "Color Correction & Shot Matching",
    "level": "Core",
    "desc": "Primary exposure balancing, white balance normalization, and multi-camera color matching."
  },
  {
    "id": "FEA-V055",
    "track": "video",
    "title": "Skin Tone Isolation & Qualifier Grading",
    "level": "Advanced",
    "desc": "Maintaining natural, flattering skin tones on the vectorscope across shifting lighting conditions."
  },
  {
    "id": "FEA-V056",
    "track": "video",
    "title": "Film Look & LUT Calibration",
    "level": "Advanced",
    "desc": "Building custom show LUTs, split-toning shadows/highlights, and subtle halation modeling."
  },
  {
    "id": "FEA-V057",
    "track": "video",
    "title": "RAW Camera Debayering (RED / ARRI / BRAW)",
    "level": "Expert",
    "desc": "Maximizing highlight roll-off and dynamic range directly from camera raw metadata."
  },
  {
    "id": "FEA-V058",
    "track": "video",
    "title": "Log-to-Rec.709 Color Management",
    "level": "Core",
    "desc": "Accurate CST transforms for S-Log3, C-Log2, V-Log, and Apple Log workflows."
  },
  {
    "id": "FEA-V059",
    "track": "video",
    "title": "Secondary Power Windows & Tracking",
    "level": "Advanced",
    "desc": "Relighting faces, darkening distracting backgrounds, and planar-tracking color adjustments."
  },
  {
    "id": "FEA-V060",
    "track": "video",
    "title": "Noise Reduction & Sharpening Discipline",
    "level": "Advanced",
    "desc": "Temporal and spatial denoising without creating plastic skin textures or detail loss."
  },
  {
    "id": "FEA-V061",
    "track": "video",
    "title": "Day-for-Night Grading Specialist",
    "level": "Expert",
    "desc": "Convincingly transforming daylight exteriors into moonlit nocturnal cinema through color science."
  },
  {
    "id": "FEA-V062",
    "track": "video",
    "title": "Low-Light Footage Salvage",
    "level": "Advanced",
    "desc": "Recovering shadow detail, removing chroma noise, and stabilizing dark handheld shoots."
  },
  {
    "id": "FEA-V063",
    "track": "video",
    "title": "Stabilization & Rolling Shutter Repair",
    "level": "Core",
    "desc": "Eliminating micro-jitters, jello-effect warps, and handheld shake without over-cropping."
  },
  {
    "id": "FEA-V064",
    "track": "video",
    "title": "Proxy Server & NAS Pipeline Setup",
    "level": "Advanced",
    "desc": "Configuring 10GbE shared storage and multi-seat project libraries for studio teams."
  },
  {
    "id": "FEA-V065",
    "track": "video",
    "title": "Shared Cloud Editing (Frame.io / Blackmagic Cloud)",
    "level": "Core",
    "desc": "Managing remote proxy sync, timecoded client review links, and cloud bin collaboration."
  },
  {
    "id": "FEA-V066",
    "track": "video",
    "title": "Metadata Tagging & Smart Bins",
    "level": "Core",
    "desc": "Accelerating massive documentary and feature searches using keyword ranges and shot metadata."
  },
  {
    "id": "FEA-V067",
    "track": "video",
    "title": "Subtitling, SRT & Burn-In Localization",
    "level": "Core",
    "desc": "Formatting readable, time-accurate multi-language captions for theatrical and OTT platforms."
  },
  {
    "id": "FEA-V068",
    "track": "video",
    "title": "Closed Captions (CEA-608 / 708) Compliance",
    "level": "Specialist",
    "desc": "Encoding broadcast-compliant accessibility captions with proper speaker positioning."
  },
  {
    "id": "FEA-V069",
    "track": "video",
    "title": "Aspect Ratio & Framing Adaptation",
    "level": "Core",
    "desc": "Adapting 2.39:1 Cinemascope masters cleanly into 16:9, 4:5, and 9:16 deliverables."
  },
  {
    "id": "FEA-V070",
    "track": "video",
    "title": "Broadcast Legalization & Gamut Limiting",
    "level": "Specialist",
    "desc": "Ensuring IRE luminance and chroma saturation remain strictly within EBU/ATSC broadcast limits."
  },
  {
    "id": "FEA-V071",
    "track": "video",
    "title": "Codec Optimization & Bitrate Engineering",
    "level": "Advanced",
    "desc": "Selecting optimal ProRes, DNxHR, H.265, and AV1 encoding settings for zero banding."
  },
  {
    "id": "FEA-V072",
    "track": "video",
    "title": "Timecode & Jam-Sync Troubleshooting",
    "level": "Advanced",
    "desc": "Diagnosing drop-frame vs. non-drop-frame mismatches and audio-drift offsets."
  },
  {
    "id": "FEA-V073",
    "track": "video",
    "title": "Live Concert Multi-Cam Directing",
    "level": "Advanced",
    "desc": "Cutting 8+ synchronized camera angles with dynamic crowd reaction timing and live stems."
  },
  {
    "id": "FEA-V074",
    "track": "video",
    "title": "Comedy Sketch & Sitcom Timing",
    "level": "Advanced",
    "desc": "Tightening punchline setups, reaction cutaways, and rhythmic comedic pauses."
  },
  {
    "id": "FEA-V075",
    "track": "video",
    "title": "Horror & Thriller Tension Editing",
    "level": "Expert",
    "desc": "Manipulating shot length, negative visual space, and sudden sonic cuts for suspense."
  },
  {
    "id": "FEA-V076",
    "track": "video",
    "title": "Romantic & Melodrama Emotional Pacing",
    "level": "Advanced",
    "desc": "Sustaining intimate eye-line exchanges, lingering close-ups, and musical swells."
  },
  {
    "id": "FEA-V077",
    "track": "video",
    "title": "Action Fight Scene Framing & Impact",
    "level": "Expert",
    "desc": "Trimming impact frames, hiding stunt misses, and preserving clear 180-degree spatial axes."
  },
  {
    "id": "FEA-V078",
    "track": "video",
    "title": "Chase Sequence Spatial Continuity",
    "level": "Expert",
    "desc": "Cutting high-speed vehicle and foot chases with clear screen direction and escalating tempo."
  },
  {
    "id": "FEA-V079",
    "track": "video",
    "title": "Sci-Fi & VFX Pre-Comp Assembly",
    "level": "Advanced",
    "desc": "Cutting temp green-screen comps and animatic placeholders into active editorial timelines."
  },
  {
    "id": "FEA-V080",
    "track": "video",
    "title": "Animation Storyreel & Animatic Editing",
    "level": "Advanced",
    "desc": "Timing hand-drawn storyboard panels with scratch dialogue to lock animated film pacing."
  },
  {
    "id": "FEA-V081",
    "track": "video",
    "title": "Stop-Motion Frame Cleanup & Timing",
    "level": "Specialist",
    "desc": "Adjusting twos vs. ones cadence and removing rig frames in stop-motion timelines."
  },
  {
    "id": "FEA-V082",
    "track": "video",
    "title": "Silent Film & Visual-Only Storytelling",
    "level": "Advanced",
    "desc": "Communicating complete plot arcs purely through shot juxtaposition without dialogue."
  },
  {
    "id": "FEA-V083",
    "track": "video",
    "title": "Voiceover-Led Essay & Explainer Editing",
    "level": "Core",
    "desc": "Pacing complex arguments with synchronized motion callouts and archival clips."
  },
  {
    "id": "FEA-V084",
    "track": "video",
    "title": "Case Study & Impact Film Editing",
    "level": "Core",
    "desc": "Structuring problem-solution narratives for NGOs, startups, and social campaigns."
  },
  {
    "id": "FEA-V085",
    "track": "video",
    "title": "Behind-the-Scenes & EPK Editing",
    "level": "Core",
    "desc": "Crafting engaging electronic press kits and making-of featurettes for film publicity."
  },
  {
    "id": "FEA-V086",
    "track": "video",
    "title": "Teaser & First-Look Reveal Editing",
    "level": "Advanced",
    "desc": "Building intrigue in 30–60 seconds with minimal footage and maximum atmospheric punch."
  },
  {
    "id": "FEA-V087",
    "track": "video",
    "title": "OTT Episode Recap & Next-On Editing",
    "level": "Core",
    "desc": "Condensing prior episode plot threads into crisp 45-second narrative refreshers."
  },
  {
    "id": "FEA-V088",
    "track": "video",
    "title": "Title Sequence Integration & Pacing",
    "level": "Advanced",
    "desc": "Seamlessly bridging cold-open scenes into opening credit sequences and Act 1."
  },
  {
    "id": "FEA-V089",
    "track": "video",
    "title": "Cold Open Hook Architecture",
    "level": "Advanced",
    "desc": "Engineering irresistible opening 2-minute sequences for web series and thrillers."
  },
  {
    "id": "FEA-V090",
    "track": "video",
    "title": "Act-Break & Cliffhanger Engineering",
    "level": "Expert",
    "desc": "Crafting high-tension episode endings and commercial-break cut points."
  },
  {
    "id": "FEA-V091",
    "track": "video",
    "title": "Cross-Cutting & Parallel Timeline Mastery",
    "level": "Expert",
    "desc": "Weaving 3+ simultaneous storylines toward a single synchronized dramatic climax."
  },
  {
    "id": "FEA-V092",
    "track": "video",
    "title": "Match-Action & Invisible Cut Mechanics",
    "level": "Advanced",
    "desc": "Cutting on peak kinetic motion so viewers perceive uninterrupted physical movement."
  },
  {
    "id": "FEA-V093",
    "track": "video",
    "title": "Eye-Trace & Gaze Continuity Editing",
    "level": "Expert",
    "desc": "Guiding viewer eye position across cuts to eliminate visual fatigue during rapid sequences."
  },
  {
    "id": "FEA-V094",
    "track": "video",
    "title": "Jump-Cut Stylistic Direction",
    "level": "Core",
    "desc": "Using intentional jump cuts for French New Wave energy, anxiety, or fast digital pacing."
  },
  {
    "id": "FEA-V095",
    "track": "video",
    "title": "Archival Newsreel & Stock Integration",
    "level": "Core",
    "desc": "Blending varied frame rates, aspect ratios, and film textures into modern timelines."
  },
  {
    "id": "FEA-V096",
    "track": "video",
    "title": "Screenlife & Desktop Cinema Editing",
    "level": "Specialist",
    "desc": "Telling entire stories through simulated computer desktops, chats, and video calls."
  },
  {
    "id": "FEA-V097",
    "track": "video",
    "title": "360° & VR Spherical Video Editing",
    "level": "Specialist",
    "desc": "Managing horizon leveling, spatial orientation cues, and viewer comfort in 360° timelines."
  },
  {
    "id": "FEA-V098",
    "track": "video",
    "title": "Drone & FPV Cinematics Editing",
    "level": "Core",
    "desc": "Smoothing aggressive FPV turns, pairing whoosh SFX, and pacing aerial reveals."
  },
  {
    "id": "FEA-V099",
    "track": "video",
    "title": "Time-Lapse & Hyper-Lapse Post-Processing",
    "level": "Core",
    "desc": "Deflickering raw image sequences, keyframing motion blur, and stabilizing hyper-lapses."
  },
  {
    "id": "FEA-V100",
    "track": "video",
    "title": "Macro & Product Tabletop Editing",
    "level": "Advanced",
    "desc": "Precision cutting of high-speed liquid splashes, robotic camera sweeps, and luxury reveals."
  },
  {
    "id": "FEA-V101",
    "track": "video",
    "title": "Food & Culinary Cinema Editing",
    "level": "Core",
    "desc": "Sensory-driven close-up pacing paired with crisp sizzle, chop, and pour sound design."
  },
  {
    "id": "FEA-V102",
    "track": "video",
    "title": "Automotive Commercial Pacing",
    "level": "Advanced",
    "desc": "Blending engine roar rhythms with sweeping tracking shots and crisp speed ramps."
  },
  {
    "id": "FEA-V103",
    "track": "video",
    "title": "Gaming Montage & Esports Broadcast Post",
    "level": "Core",
    "desc": "Syncing high-FPS gameplay captures, HUD overlays, and kinetic velocity edits."
  },
  {
    "id": "FEA-V104",
    "track": "video",
    "title": "Live Streaming VOD Repurposing",
    "level": "Core",
    "desc": "Extracting viral moments, multi-cam highlights, and structured chapters from long streams."
  },
  {
    "id": "FEA-V105",
    "track": "video",
    "title": "AI Transcription & Text-Based Editing",
    "level": "Core",
    "desc": "Accelerating documentary and interview rough cuts using transcript-driven timeline tools."
  },
  {
    "id": "FEA-V106",
    "track": "video",
    "title": "Automated Silence & Filler Removal",
    "level": "Core",
    "desc": "Fine-tuning smart audio-cut tools while preserving natural breathing and human cadence."
  },
  {
    "id": "FEA-V107",
    "track": "video",
    "title": "Client Review & Version Control Discipline",
    "level": "Core",
    "desc": "Maintaining clean v01–vFINAL naming, burn-in timecodes, and change logs."
  },
  {
    "id": "FEA-V108",
    "track": "video",
    "title": "Post-Production Assistant Readiness",
    "level": "Core",
    "desc": "Essential ingest, checksum verification, transcoding, and assistant-editor suite etiquette."
  },
  {
    "id": "FEA-V109",
    "track": "video",
    "title": "Multi-Editor Feature Collaboration",
    "level": "Advanced",
    "desc": "Dividing reels across lead and associate editors while preserving unified editorial voice."
  },
  {
    "id": "FEA-V110",
    "track": "video",
    "title": "Festival Screener & Watermark Security",
    "level": "Specialist",
    "desc": "Preparing visibly and forensically watermarked screeners for secure jury distribution."
  },
  {
    "id": "FEA-G001",
    "track": "design",
    "title": "Cinematic Key Art Design",
    "level": "Expert",
    "desc": "Creating theatrical movie posters and high-impact billing blocks."
  },
  {
    "id": "FEA-G002",
    "track": "design",
    "title": "Advanced Typographic Layouts",
    "level": "Advanced",
    "desc": "Custom font pairing and visual hierarchy for print and web."
  },
  {
    "id": "FEA-G003",
    "track": "design",
    "title": "Vector Cleanup & Pre-Press",
    "level": "Core",
    "desc": "Flawless CMYK conversions and print-ready bleeds."
  },
  {
    "id": "FEA-G004",
    "track": "design",
    "title": "Environment Concept Art",
    "level": "Expert",
    "desc": "Digital painting of expansive, world-building cinematic landscapes."
  },
  {
    "id": "FEA-G005",
    "track": "design",
    "title": "Photorealistic Matte Painting",
    "level": "Specialist",
    "desc": "Extending live-action set plates with photorealistic digital backgrounds."
  },
  {
    "id": "FEA-G006",
    "track": "design",
    "title": "3D Title Card Animation",
    "level": "Advanced",
    "desc": "Using Cinema 4D/Blender for dynamic opening credit sequences."
  },
  {
    "id": "FEA-G007",
    "track": "design",
    "title": "Brand Identity & Packaging",
    "level": "Expert",
    "desc": "Designing complete festival credentials, merchandise, and DVD box art."
  },
  {
    "id": "FEA-G008",
    "track": "design",
    "title": "Social Media Asset Optimization",
    "level": "Core",
    "desc": "Rapid turnaround graphics optimized for algorithmic retention."
  },
  {
    "id": "FEA-G009",
    "track": "design",
    "title": "Character Concept Drafting",
    "level": "Advanced",
    "desc": "Translating script descriptions into fully realized digital character models."
  },
  {
    "id": "FEA-G010",
    "track": "design",
    "title": "UI/UX for Portfolios",
    "level": "Core",
    "desc": "Designing sleek, interactive digital galleries for independent artists."
  },
  {
    "id": "FEA-G011",
    "track": "design",
    "title": "Advanced Neural Compositor",
    "level": "Expert",
    "desc": "Enhancing graphic art using AI upscaling and generative fill."
  },
  {
    "id": "FEA-G012",
    "track": "design",
    "title": "Cinematic Layout Architect",
    "level": "Advanced",
    "desc": "Golden ratio structuring for high-end theatrical posters."
  },
  {
    "id": "FEA-G013",
    "track": "design",
    "title": "Typeface Emotion Designer",
    "level": "Core",
    "desc": "Matching font weights and kerning to the genre's psychological tone."
  },
  {
    "id": "FEA-G014",
    "track": "design",
    "title": "Negative Space Master",
    "level": "Expert",
    "desc": "Utilizing emptiness to draw maximum focus to the key visual subject."
  },
  {
    "id": "FEA-G015",
    "track": "design",
    "title": "High-Contrast Poster Artist",
    "level": "Advanced",
    "desc": "Mastering extreme black and white point manipulation for thrillers."
  },
  {
    "id": "FEA-G016",
    "track": "design",
    "title": "Hero Image Manipulator",
    "level": "Core",
    "desc": "Flawlessly blending multiple character plates into one key art."
  },
  {
    "id": "FEA-G017",
    "track": "design",
    "title": "Digital Airbrush Specialist",
    "level": "Advanced",
    "desc": "High-end, non-destructive skin retouching for beauty and fashion."
  },
  {
    "id": "FEA-G018",
    "track": "design",
    "title": "Surrealist Composition Master",
    "level": "Expert",
    "desc": "Bending reality and perspective in promotional digital art."
  },
  {
    "id": "FEA-G019",
    "track": "design",
    "title": "Biomechanical Concept Artist",
    "level": "Advanced",
    "desc": "Designing intricate cybernetic and organic fusions for sci-fi."
  },
  {
    "id": "FEA-G020",
    "track": "design",
    "title": "Cyberpunk Aesthetic Lead",
    "level": "Core",
    "desc": "Mastery over neon-glow integration, chromatic aberration, and grit."
  },
  {
    "id": "FEA-G021",
    "track": "design",
    "title": "Minimalist Title Designer",
    "level": "Advanced",
    "desc": "Creating massive impact using only Swiss typography and strict grids."
  },
  {
    "id": "FEA-G022",
    "track": "design",
    "title": "Brutalist Graphic Artist",
    "level": "Core",
    "desc": "Designing raw, unpolished, and aggressive visuals for indie cinema."
  },
  {
    "id": "FEA-G023",
    "track": "design",
    "title": "Abstract Color Theorist",
    "level": "Expert",
    "desc": "Building palettes that trigger specific subconscious emotional responses."
  },
  {
    "id": "FEA-G024",
    "track": "design",
    "title": "Keyframe Interpolation Master",
    "level": "Advanced",
    "desc": "Silky smooth bezier curve manipulation in motion graphics."
  },
  {
    "id": "FEA-G025",
    "track": "design",
    "title": "Vector Geometry Specialist",
    "level": "Core",
    "desc": "Flawless, mathematically perfect logos and corporate identities."
  },
  {
    "id": "FEA-G026",
    "track": "design",
    "title": "Optical Illusion Designer",
    "level": "Expert",
    "desc": "Creating graphics that play with depth perception and impossible geometry."
  },
  {
    "id": "FEA-G027",
    "track": "design",
    "title": "Fractal Pattern Architect",
    "level": "Advanced",
    "desc": "Generating complex, repeating digital structures for surreal backgrounds."
  },
  {
    "id": "FEA-G028",
    "track": "design",
    "title": "Kinetic Typography Designer",
    "level": "Core",
    "desc": "Animating text to reflect the cadence and emotion of voiceovers."
  },
  {
    "id": "FEA-G029",
    "track": "design",
    "title": "High-Fidelity Mockup Artist",
    "level": "Advanced",
    "desc": "Placing 2D digital art perfectly into photorealistic 3D environments."
  },
  {
    "id": "FEA-G030",
    "track": "design",
    "title": "Cinematic Glow Specialist",
    "level": "Expert",
    "desc": "Mastering volumetric light scattering in 2D Photoshop compositions."
  },
  {
    "id": "FEA-G031",
    "track": "design",
    "title": "Photoshop Non-Destructive Compositing",
    "level": "Core",
    "desc": "Smart objects, luminosity masks, and layered adjustment workflows for cinema key art."
  },
  {
    "id": "FEA-G032",
    "track": "design",
    "title": "Illustrator Precision Vector Craft",
    "level": "Core",
    "desc": "Pen-tool bezier mastery, custom icon systems, and scalable studio emblems."
  },
  {
    "id": "FEA-G033",
    "track": "design",
    "title": "InDesign Editorial & Lookbook Publishing",
    "level": "Core",
    "desc": "Multi-page master grids, paragraph styles, and print-ready film pitch books."
  },
  {
    "id": "FEA-G034",
    "track": "design",
    "title": "Film Pitch Deck & Treatment Design",
    "level": "Advanced",
    "desc": "Designing investor-ready director treatments, mood boards, and visual bible decks."
  },
  {
    "id": "FEA-G035",
    "track": "design",
    "title": "OTT Thumbnail & Hero Banner Design",
    "level": "Core",
    "desc": "High-CTR streaming key art engineered for Netflix, Prime, and YouTube safe zones."
  },
  {
    "id": "FEA-G036",
    "track": "design",
    "title": "Movie Logo & Title Treatment Design",
    "level": "Expert",
    "desc": "Crafting iconic custom film wordmarks that carry the emotional DNA of a feature."
  },
  {
    "id": "FEA-G037",
    "track": "design",
    "title": "Devanagari & Regional Script Typography",
    "level": "Specialist",
    "desc": "Designing custom Hindi, Garhwali, and Kumaoni cinematic display lettering."
  },
  {
    "id": "FEA-G038",
    "track": "design",
    "title": "Billing Block & Theatrical Credits Layout",
    "level": "Core",
    "desc": "Industry-standard condensed credit blocks compliant with guild ratios and spacing."
  },
  {
    "id": "FEA-G039",
    "track": "design",
    "title": "Film Festival Laurel & Award Badge Design",
    "level": "Core",
    "desc": "Designing balanced festival selection layouts and official awards gala graphics."
  },
  {
    "id": "FEA-G040",
    "track": "design",
    "title": "Soundtrack & Album Cover Art Direction",
    "level": "Advanced",
    "desc": "Creating evocative square-format visual covers for film scores and indie singles."
  },
  {
    "id": "FEA-G041",
    "track": "design",
    "title": "Book & Poetry Manuscript Cover Design",
    "level": "Core",
    "desc": "Front, spine, and back-cover layout architecture for print-on-demand and retail publishing."
  },
  {
    "id": "FEA-G042",
    "track": "design",
    "title": "Packaging & Collector's Edition Box Art",
    "level": "Advanced",
    "desc": "Die-line engineering, spot UV, foil stamping, and tactile Blu-ray/merch packaging."
  },
  {
    "id": "FEA-G043",
    "track": "design",
    "title": "Event Signage & Red-Carpet Backdrop Design",
    "level": "Core",
    "desc": "Large-format step-and-repeat banners, stage LED graphics, and gala wayfinding."
  },
  {
    "id": "FEA-G044",
    "track": "design",
    "title": "Cinema Hoarding & Outdoor Billboard Art",
    "level": "Advanced",
    "desc": "High-legibility distance typography and massive-scale print prep for highway hoardings."
  },
  {
    "id": "FEA-G045",
    "track": "design",
    "title": "Broadcast Lower-Thirds & Ticker Systems",
    "level": "Core",
    "desc": "Clean, readable on-air graphic packages for news, sports, and live awards broadcasts."
  },
  {
    "id": "FEA-G046",
    "track": "design",
    "title": "End-Credit Design & Motion Layout",
    "level": "Advanced",
    "desc": "Designing custom illustrated and typographic end-credit sequences for feature films."
  },
  {
    "id": "FEA-G047",
    "track": "design",
    "title": "Color Palette & Brand Book Systems",
    "level": "Advanced",
    "desc": "Building comprehensive visual identity guidelines, color codes, and usage rules."
  },
  {
    "id": "FEA-G048",
    "track": "design",
    "title": "Studio & Production House Identity",
    "level": "Expert",
    "desc": "Designing memorable studio logos, animated vanity cards, and stationery suites."
  },
  {
    "id": "FEA-G049",
    "track": "design",
    "title": "Character Poster Series Architecture",
    "level": "Advanced",
    "desc": "Creating cohesive multi-character theatrical poster campaigns with unified lighting."
  },
  {
    "id": "FEA-G050",
    "track": "design",
    "title": "Teaser vs. Theatrical Poster Strategy",
    "level": "Advanced",
    "desc": "Balancing mystery-driven teaser minimalism against ensemble theatrical key art."
  },
  {
    "id": "FEA-G051",
    "track": "design",
    "title": "Double-Exposure & Symbolic Poster Art",
    "level": "Advanced",
    "desc": "Blending silhouettes, mountain landscapes, and portraits for poetic indie cinema."
  },
  {
    "id": "FEA-G052",
    "track": "design",
    "title": "Vintage & Retro Bollywood Poster Revival",
    "level": "Specialist",
    "desc": "Recreating hand-painted textures, halftone dots, and classic distressed print aesthetics."
  },
  {
    "id": "FEA-G053",
    "track": "design",
    "title": "Minimalist Swiss Grid Poster Design",
    "level": "Core",
    "desc": "Using strict mathematical grids and bold sans-serif hierarchy for festival cinema."
  },
  {
    "id": "FEA-G054",
    "track": "design",
    "title": "Horror & Thriller Key Art Atmosphere",
    "level": "Advanced",
    "desc": "Mastering chiaroscuro shadows, grit textures, and unsettling visual focal points."
  },
  {
    "id": "FEA-G055",
    "track": "design",
    "title": "Sci-Fi & Mecha Technical Illustration",
    "level": "Expert",
    "desc": "Designing intricate mechanical schematics, starship decals, and futuristic insignias."
  },
  {
    "id": "FEA-G056",
    "track": "design",
    "title": "Fantasy Map & World Lore Cartography",
    "level": "Specialist",
    "desc": "Illustrating aged parchment maps, heraldic crests, and mythical realm iconography."
  },
  {
    "id": "FEA-G057",
    "track": "design",
    "title": "Prop Graphics & In-World Print Design",
    "level": "Specialist",
    "desc": "Creating believable on-screen newspapers, ID cards, signage, and product labels for sets."
  },
  {
    "id": "FEA-G058",
    "track": "design",
    "title": "Fictional Brand & Signage Design",
    "level": "Specialist",
    "desc": "Designing fake storefronts, currency, and packaging that clear legal scrutiny on camera."
  },
  {
    "id": "FEA-G059",
    "track": "design",
    "title": "Mobile & Laptop On-Screen UI Mockups",
    "level": "Core",
    "desc": "Designing clean chat apps, OS windows, and web pages for screen-replacement VFX."
  },
  {
    "id": "FEA-G060",
    "track": "design",
    "title": "Tactical HUD & Sci-Fi Telemetry Graphics",
    "level": "Advanced",
    "desc": "Building vector radar grids, biometric readouts, and animated cockpit interfaces."
  },
  {
    "id": "FEA-G061",
    "track": "design",
    "title": "Storyboarding for Commercials & Ads",
    "level": "Core",
    "desc": "Rapid sequential sketching that communicates camera moves, framing, and product beats."
  },
  {
    "id": "FEA-G062",
    "track": "design",
    "title": "Color Script & Mood Painting",
    "level": "Expert",
    "desc": "Painting miniature sequential color keys mapping a film's emotional journey from Act 1 to 3."
  },
  {
    "id": "FEA-G063",
    "track": "design",
    "title": "Creature & Costume Concept Illustration",
    "level": "Expert",
    "desc": "Designing silhouette-strong wardrobe, armor, and creature turnarounds for production."
  },
  {
    "id": "FEA-G064",
    "track": "design",
    "title": "Architectural & Interior Set Concept Art",
    "level": "Advanced",
    "desc": "Illustrating perspective-accurate film sets, lighting moods, and prop placement."
  },
  {
    "id": "FEA-G065",
    "track": "design",
    "title": "Photobashing & Rapid Concept Visualization",
    "level": "Advanced",
    "desc": "Combining photography and digital painting for fast, photorealistic director lookbooks."
  },
  {
    "id": "FEA-G066",
    "track": "design",
    "title": "Matte Painting Sky & Horizon Replacement",
    "level": "Advanced",
    "desc": "Crafting seamless atmospheric horizons, cloud decks, and distant Himalayan ranges."
  },
  {
    "id": "FEA-G067",
    "track": "design",
    "title": "Isometric & Explainer Vector Illustration",
    "level": "Core",
    "desc": "Creating crisp geometric illustrations for motion-graphics explainers and tech brands."
  },
  {
    "id": "FEA-G068",
    "track": "design",
    "title": "Editorial & Magazine Feature Layouts",
    "level": "Core",
    "desc": "Designing balanced multi-column spreads, pull quotes, and typographic pacing."
  },
  {
    "id": "FEA-G069",
    "track": "design",
    "title": "Infographic & Data Visualization Design",
    "level": "Core",
    "desc": "Turning complex industry statistics into clear, shareable visual narratives."
  },
  {
    "id": "FEA-G070",
    "track": "design",
    "title": "Social Media Carousel Storytelling",
    "level": "Core",
    "desc": "Designing swipe-worthy 10-slide educational and promotional carousels for Instagram/LinkedIn."
  },
  {
    "id": "FEA-G071",
    "track": "design",
    "title": "YouTube Channel Branding & Banner Art",
    "level": "Core",
    "desc": "Designing cohesive avatars, cross-device channel banners, and end-screen templates."
  },
  {
    "id": "FEA-G072",
    "track": "design",
    "title": "Motion Poster & Cinemagraph Creation",
    "level": "Advanced",
    "desc": "Adding subtle looping parallax, fog, embers, and light sweeps to static key art."
  },
  {
    "id": "FEA-G073",
    "track": "design",
    "title": "After Effects Shape-Layer Animation",
    "level": "Core",
    "desc": "Mastering trim paths, repeaters, and clean vector micro-animations."
  },
  {
    "id": "FEA-G074",
    "track": "design",
    "title": "Lottie & Web Micro-Interaction Design",
    "level": "Advanced",
    "desc": "Exporting lightweight JSON vector animations for modern apps and websites."
  },
  {
    "id": "FEA-G075",
    "track": "design",
    "title": "2D Character Rigging & Cutout Animation",
    "level": "Advanced",
    "desc": "Building clean inverse-kinematic 2D character rigs in After Effects (Duik/RubberHose)."
  },
  {
    "id": "FEA-G076",
    "track": "design",
    "title": "3D Typography & Metallic Extrusion",
    "level": "Advanced",
    "desc": "Modeling beveled chrome, gold, and glass title cards in Blender and Cinema 4D."
  },
  {
    "id": "FEA-G077",
    "track": "design",
    "title": "Blender Procedural Shader Art",
    "level": "Advanced",
    "desc": "Building node-based stone, cloth, neon, and organic materials without heavy texture maps."
  },
  {
    "id": "FEA-G078",
    "track": "design",
    "title": "Cinema 4D MoGraph & Effectors",
    "level": "Expert",
    "desc": "Driving complex dynamic cloners, fields, and abstract broadcast motion graphics."
  },
  {
    "id": "FEA-G079",
    "track": "design",
    "title": "Octane & Redshift Cinematic LookDev",
    "level": "Expert",
    "desc": "Lighting and rendering photorealistic 3D studio motion graphics with GPU engines."
  },
  {
    "id": "FEA-G080",
    "track": "design",
    "title": "Product Packaging 3D Visualization",
    "level": "Advanced",
    "desc": "Lighting glass bottles, matte boxes, and metallic labels for commercial packshots."
  },
  {
    "id": "FEA-G081",
    "track": "design",
    "title": "Frequency Separation Beauty Retouching",
    "level": "Advanced",
    "desc": "Preserving natural skin pore texture while evening tone and blemishes for portraits."
  },
  {
    "id": "FEA-G082",
    "track": "design",
    "title": "High-End Hair Masking & Extraction",
    "level": "Core",
    "desc": "Cleanly isolating fine hair strands, smoke, and translucent fabrics from complex backgrounds."
  },
  {
    "id": "FEA-G083",
    "track": "design",
    "title": "Color Grading for Still Photography",
    "level": "Core",
    "desc": "Matching promotional film stills directly to the movie's theatrical DI color grade."
  },
  {
    "id": "FEA-G084",
    "track": "design",
    "title": "Shadow, Reflection & Grounding Physics",
    "level": "Advanced",
    "desc": "Painting realistic contact shadows and ambient occlusion so composites look photographed."
  },
  {
    "id": "FEA-G085",
    "track": "design",
    "title": "Atmospheric Fog, Rain & Light Rays",
    "level": "Core",
    "desc": "Layering realistic depth haze, volumetric god-rays, and weather elements in 2D art."
  },
  {
    "id": "FEA-G086",
    "track": "design",
    "title": "Halftone, Risograph & Print Texture Art",
    "level": "Core",
    "desc": "Applying authentic ink bleed, paper grain, and analog print imperfections."
  },
  {
    "id": "FEA-G087",
    "track": "design",
    "title": "Custom Brush Creation & Digital Ink",
    "level": "Core",
    "desc": "Building custom Photoshop/Procreate brush engines for calligraphy and painterly strokes."
  },
  {
    "id": "FEA-G088",
    "track": "design",
    "title": "Variable Fonts & Experimental Type",
    "level": "Advanced",
    "desc": "Animating weight, width, and slant axes of variable fonts for modern title cards."
  },
  {
    "id": "FEA-G089",
    "track": "design",
    "title": "Logo Animation & Sonic Stinger Prep",
    "level": "Core",
    "desc": "Designing 3-to-5 second animated brand reveals ready for studio audio stingers."
  },
  {
    "id": "FEA-G090",
    "track": "design",
    "title": "Design Systems & Figma Component Libraries",
    "level": "Core",
    "desc": "Building reusable UI tokens, responsive frames, and interactive prototypes in Figma."
  },
  {
    "id": "FEA-G091",
    "track": "design",
    "title": "Portfolio Website Art Direction",
    "level": "Core",
    "desc": "Structuring high-impact, minimalist dark-theme digital portfolios for editors and artists."
  },
  {
    "id": "FEA-G092",
    "track": "design",
    "title": "Print Pre-Flight & Spot Color Separation",
    "level": "Core",
    "desc": "Checking overprints, rich black formulas, Pantone swatches, and PDF/X-4 export standards."
  },
  {
    "id": "FEA-G093",
    "track": "design",
    "title": "Merchandise & Apparel Graphic Design",
    "level": "Core",
    "desc": "Preparing screen-print and DTG-ready vector graphics for crew hoodies and festival merch."
  },
  {
    "id": "FEA-G094",
    "track": "design",
    "title": "Certificate & Credential Layout Design",
    "level": "Core",
    "desc": "Designing guilloche borders, metallic seals, and verifiable typography for official awards."
  },
  {
    "id": "FEA-G095",
    "track": "design",
    "title": "Newsletter & Digital Press Kit Design",
    "level": "Core",
    "desc": "Structuring responsive visual press releases and festival media kits."
  },
  {
    "id": "FEA-G096",
    "track": "design",
    "title": "AI Concept Ideation & Style Consistency",
    "level": "Core",
    "desc": "Using generative tools ethically for early mood boards while executing final art manually."
  },
  {
    "id": "FEA-G097",
    "track": "design",
    "title": "Upscaling & Artifact Cleanup for Print",
    "level": "Core",
    "desc": "Preparing low-resolution film stills for crisp 300 DPI theatrical poster reproduction."
  },
  {
    "id": "FEA-G098",
    "track": "design",
    "title": "Accessibility & Color-Blind Safe Design",
    "level": "Core",
    "desc": "Ensuring WCAG contrast ratios and readable visual hierarchy across digital graphics."
  },
  {
    "id": "FEA-G099",
    "track": "design",
    "title": "Visual Hierarchy & Eye-Flow Composition",
    "level": "Core",
    "desc": "Applying rule-of-thirds, leading lines, and tonal contrast to guide viewer focus."
  },
  {
    "id": "FEA-G100",
    "track": "design",
    "title": "Iconography & Custom Glyph Design",
    "level": "Core",
    "desc": "Crafting pixel-aligned UI icon sets and custom cinema UI symbols."
  },
  {
    "id": "FEA-G101",
    "track": "design",
    "title": "Live Event LED Wall Content Design",
    "level": "Advanced",
    "desc": "Designing ultra-wide non-standard resolution visuals for concert and awards stage screens."
  },
  {
    "id": "FEA-G102",
    "track": "design",
    "title": "Digital Collage & Mixed-Media Art",
    "level": "Core",
    "desc": "Blending torn paper, photography, typography, and painted accents for indie visuals."
  },
  {
    "id": "FEA-G103",
    "track": "design",
    "title": "Environmental & Exhibition Graphic Design",
    "level": "Advanced",
    "desc": "Designing physical gallery displays, museum panels, and festival booth environments."
  },
  {
    "id": "FEA-G104",
    "track": "design",
    "title": "Creative Direction & Art Critique Leadership",
    "level": "Expert",
    "desc": "Guiding junior designers with actionable visual feedback and cohesive campaign vision."
  },
  {
    "id": "FEA-G105",
    "track": "design",
    "title": "Design Asset Library & Naming Governance",
    "level": "Core",
    "desc": "Structuring shared studio font vaults, template packs, and versioned PSD/AI archives."
  },
  {
    "id": "FEA-T001",
    "track": "tech",
    "title": "Advanced Nuke Compositing",
    "level": "Expert",
    "desc": "Node-based multi-pass compositing and CGI integration."
  },
  {
    "id": "FEA-T002",
    "track": "tech",
    "title": "Invisible VFX & Clean Plates",
    "level": "Advanced",
    "desc": "Wire removals, boom-mic erasing, and unnoticeable background repairs."
  },
  {
    "id": "FEA-T003",
    "track": "tech",
    "title": "AI-Assisted Rotoscoping",
    "level": "Core",
    "desc": "Modern subject isolation techniques for complex edge detailing."
  },
  {
    "id": "FEA-T004",
    "track": "tech",
    "title": "3D Camera Tracking",
    "level": "Expert",
    "desc": "Matchmoving virtual cameras to replicate real-world lens distortion."
  },
  {
    "id": "FEA-T005",
    "track": "tech",
    "title": "Green Screen Extraction",
    "level": "Core",
    "desc": "Perfect chroma keying, spill suppression, and edge blending."
  },
  {
    "id": "FEA-T006",
    "track": "tech",
    "title": "Dialogue Cleanup & ADR",
    "level": "Advanced",
    "desc": "Isolating vocals and replacing noisy on-set audio tracks."
  },
  {
    "id": "FEA-T007",
    "track": "tech",
    "title": "Foley Integration Expert",
    "level": "Advanced",
    "desc": "Recording and syncing physical sound textures into the timeline."
  },
  {
    "id": "FEA-T008",
    "track": "tech",
    "title": "5.1 Surround Mixing",
    "level": "Expert",
    "desc": "Spatial audio mixing compliant with theatrical and Netflix standards."
  },
  {
    "id": "FEA-T009",
    "track": "tech",
    "title": "Freelance Contract Law",
    "level": "Business",
    "desc": "Drafting foolproof post-production agreements and copyright protections."
  },
  {
    "id": "FEA-T010",
    "track": "tech",
    "title": "Post-Production Budgeting",
    "level": "Business",
    "desc": "Accurately projecting rendering times, software costs, and hourly rates."
  },
  {
    "id": "FEA-T011",
    "track": "tech",
    "title": "Master Particle Simulator",
    "level": "Expert",
    "desc": "Designing hyper-realistic rain, snow, and ash in 3D space."
  },
  {
    "id": "FEA-T012",
    "track": "tech",
    "title": "Deepfake & Neural Retouching",
    "level": "Advanced",
    "desc": "Using AI models for digital de-aging and face replacement."
  },
  {
    "id": "FEA-T013",
    "track": "tech",
    "title": "Fluid Dynamics Specialist",
    "level": "Expert",
    "desc": "Simulating complex water, blood, and liquid interactions."
  },
  {
    "id": "FEA-T014",
    "track": "tech",
    "title": "Volumetric Cloud Architect",
    "level": "Core",
    "desc": "Rendering massive, light-reactive VDB atmospheric structures."
  },
  {
    "id": "FEA-T015",
    "track": "tech",
    "title": "Advanced Pyrotechnic CGI",
    "level": "Expert",
    "desc": "Creating physically accurate digital fire and explosive shockwaves."
  },
  {
    "id": "FEA-T016",
    "track": "tech",
    "title": "Sub-Surface Scattering Master",
    "level": "Advanced",
    "desc": "Rendering hyper-realistic light penetration through human skin."
  },
  {
    "id": "FEA-T017",
    "track": "tech",
    "title": "Rigging & Bone Architect",
    "level": "Core",
    "desc": "Building flawless inverse kinematics for 3D character animation."
  },
  {
    "id": "FEA-T018",
    "track": "tech",
    "title": "Cybernetic Implant Modeler",
    "level": "Advanced",
    "desc": "Designing and tracking 3D mechanical hard-surfaces onto actors."
  },
  {
    "id": "FEA-T019",
    "track": "tech",
    "title": "Raytracing Integration Lead",
    "level": "Expert",
    "desc": "Managing global illumination and bounce light in live-action plates."
  },
  {
    "id": "FEA-T020",
    "track": "tech",
    "title": "Z-Depth Compositing Master",
    "level": "Advanced",
    "desc": "Utilizing depth passes for perfect digital focus pulls and fog."
  },
  {
    "id": "FEA-T021",
    "track": "tech",
    "title": "Lidar Scan Interpreter",
    "level": "Core",
    "desc": "Converting on-set laser scans into clean 3D geometry for VFX."
  },
  {
    "id": "FEA-T022",
    "track": "tech",
    "title": "Unreal Engine Environment Tech",
    "level": "Expert",
    "desc": "Building vast, real-time rendering stages for LED volumes."
  },
  {
    "id": "FEA-T023",
    "track": "tech",
    "title": "Digital Cloth Simulator",
    "level": "Advanced",
    "desc": "Ensuring CGI fabric reacts accurately to wind and character motion."
  },
  {
    "id": "FEA-T024",
    "track": "tech",
    "title": "Photogrammetry Master",
    "level": "Core",
    "desc": "Scanning real-world props into ultra-high-res 3D digital assets."
  },
  {
    "id": "FEA-T025",
    "track": "tech",
    "title": "Morphing & Warp Specialist",
    "level": "Advanced",
    "desc": "Flawlessly transitioning between two distinct live-action plates."
  },
  {
    "id": "FEA-T026",
    "track": "tech",
    "title": "Advanced Lens Flare Architect",
    "level": "Core",
    "desc": "Designing custom optical artifacts that match physical cinema lenses."
  },
  {
    "id": "FEA-T027",
    "track": "tech",
    "title": "Practical & CGI Blender",
    "level": "Expert",
    "desc": "The art of hiding the exact seam between a physical set and a digital one."
  },
  {
    "id": "FEA-T028",
    "track": "tech",
    "title": "Glitch Art & Distortion Lead",
    "level": "Advanced",
    "desc": "Creating algorithmic data-moshing and digital signal interference."
  },
  {
    "id": "FEA-T029",
    "track": "tech",
    "title": "Micro-Dust & Atmosphere Tech",
    "level": "Core",
    "desc": "Adding the invisible layers of particulate matter that make CGI look real."
  },
  {
    "id": "FEA-T030",
    "track": "tech",
    "title": "Spatial Audio Object Mixer",
    "level": "Expert",
    "desc": "Pinpointing specific sound effects in a 360-degree theatrical space."
  },
  {
    "id": "FEA-T031",
    "track": "tech",
    "title": "After Effects VFX Compositing Core",
    "level": "Core",
    "desc": "Essential planar tracking, keying, blending modes, and 3D camera projection in After Effects."
  },
  {
    "id": "FEA-T032",
    "track": "tech",
    "title": "DaVinci Fusion Node Compositing",
    "level": "Core",
    "desc": "Transitioning from layer-based to node-based VFX workflows inside DaVinci Resolve Fusion."
  },
  {
    "id": "FEA-T033",
    "track": "tech",
    "title": "Nuke Deep Compositing Specialist",
    "level": "Expert",
    "desc": "Using deep EXR data for accurate volumetric holdouts without hard-edge artifacts."
  },
  {
    "id": "FEA-T034",
    "track": "tech",
    "title": "Mocha Pro Planar Tracking & Mesh Warp",
    "level": "Advanced",
    "desc": "Tracking deforming surfaces, curved screens, and organic fabric for seamless inserts."
  },
  {
    "id": "FEA-T035",
    "track": "tech",
    "title": "SynthEyes & PFTrack Matchmoving",
    "level": "Expert",
    "desc": "Solving complex handheld camera trajectories, object tracks, and lens distortion grids."
  },
  {
    "id": "FEA-T036",
    "track": "tech",
    "title": "Rig, Harness & Wire Removal",
    "level": "Advanced",
    "desc": "Frame-by-frame clean-plate painting and temporal patching for stunt safety erasure."
  },
  {
    "id": "FEA-T037",
    "track": "tech",
    "title": "Screen Replacement & Reflections",
    "level": "Core",
    "desc": "Inserting custom UI onto phones, monitors, and billboards while preserving glass reflections."
  },
  {
    "id": "FEA-T038",
    "track": "tech",
    "title": "Sky Replacement & Relighting",
    "level": "Core",
    "desc": "Swapping overcast skies with dramatic horizons and matching foreground spill light."
  },
  {
    "id": "FEA-T039",
    "track": "tech",
    "title": "Muzzle Flashes & Practical Weapon FX",
    "level": "Advanced",
    "desc": "Adding physically accurate interactive light bounces, shell casings, and gun smoke."
  },
  {
    "id": "FEA-T040",
    "track": "tech",
    "title": "Digital Blood, Scars & Makeup VFX",
    "level": "Advanced",
    "desc": "Tracking prosthetic enhancements, wounds, and subtle continuity fixes onto actors."
  },
  {
    "id": "FEA-T041",
    "track": "tech",
    "title": "Beauty & Digital De-Aging Cleanup",
    "level": "Expert",
    "desc": "Non-destructive temporal skin smoothing and age modification in moving shots."
  },
  {
    "id": "FEA-T042",
    "track": "tech",
    "title": "Set Extension & Crowd Patching",
    "level": "Advanced",
    "desc": "Removing modern anachronisms, power lines, and crew reflections from period exteriors."
  },
  {
    "id": "FEA-T043",
    "track": "tech",
    "title": "Day-for-Night VFX Compositing",
    "level": "Advanced",
    "desc": "Integrating practical window glows, car headlights, and moonlit atmospheric layers."
  },
  {
    "id": "FEA-T044",
    "track": "tech",
    "title": "Multi-Pass CG AOV Compositing",
    "level": "Expert",
    "desc": "Rebuilding diffuse, specular, reflection, SSS, and cryptomatte passes from 3D renders."
  },
  {
    "id": "FEA-T045",
    "track": "tech",
    "title": "Cryptomatte & ID Pass Workflows",
    "level": "Core",
    "desc": "Extracting instant, anti-aliased masks for individual 3D assets in Nuke and Fusion."
  },
  {
    "id": "FEA-T046",
    "track": "tech",
    "title": "ACEScg Linear VFX Color Workflow",
    "level": "Advanced",
    "desc": "Maintaining mathematically accurate light math during compositing and final display transforms."
  },
  {
    "id": "FEA-T047",
    "track": "tech",
    "title": "HDRI Capture & On-Set Chrome Ball Survey",
    "level": "Specialist",
    "desc": "Shooting bracketed 360° light probes on set to replicate real lighting in 3D engines."
  },
  {
    "id": "FEA-T048",
    "track": "tech",
    "title": "Lens Distortion Grid Calibration",
    "level": "Advanced",
    "desc": "Shooting and applying ST-Maps so CG elements bend identically to real cinema lenses."
  },
  {
    "id": "FEA-T049",
    "track": "tech",
    "title": "Camera Sensor Grain & Noise Matching",
    "level": "Core",
    "desc": "Analyzing and re-applying authentic film or digital sensor grain over clean CG layers."
  },
  {
    "id": "FEA-T050",
    "track": "tech",
    "title": "Houdini Procedural Modeling Core",
    "level": "Advanced",
    "desc": "Building non-destructive parametric assets and VEX-driven geometry in SideFX Houdini."
  },
  {
    "id": "FEA-T051",
    "track": "tech",
    "title": "Houdini Pyro & Smoke Simulation",
    "level": "Expert",
    "desc": "Simulating realistic fire, campfires, mist, and explosive plumes with Sparse Pyro."
  },
  {
    "id": "FEA-T052",
    "track": "tech",
    "title": "Houdini FLIP Fluids & Ocean Spectra",
    "level": "Expert",
    "desc": "Simulating photorealistic rivers, splashes, and stormy water surfaces."
  },
  {
    "id": "FEA-T053",
    "track": "tech",
    "title": "Houdini Vellum Cloth & Hair Dynamics",
    "level": "Advanced",
    "desc": "Simulating realistic garments, flags, and wind-blown hair reacting to character motion."
  },
  {
    "id": "FEA-T054",
    "track": "tech",
    "title": "Houdini RBD Destruction & Fracturing",
    "level": "Expert",
    "desc": "Voronoi and boolean fracturing for crumbling architecture, glass shatter, and debris."
  },
  {
    "id": "FEA-T055",
    "track": "tech",
    "title": "Blender Cycles & Eevee VFX Pipeline",
    "level": "Core",
    "desc": "Rendering shadow catchers, holdout collections, and cryptomattes in Blender."
  },
  {
    "id": "FEA-T056",
    "track": "tech",
    "title": "Maya Character Animation & Lighting",
    "level": "Advanced",
    "desc": "Industry-standard 3D animation curves, Arnold lighting, and Alembic caching."
  },
  {
    "id": "FEA-T057",
    "track": "tech",
    "title": "Substance 3D Painter PBR Texturing",
    "level": "Advanced",
    "desc": "Painting realistic wear, rust, grime, and roughness maps for hero 3D props."
  },
  {
    "id": "FEA-T058",
    "track": "tech",
    "title": "ZBrush High-Resolution Sculpting",
    "level": "Advanced",
    "desc": "Sculpting intricate organic creatures, statues, and displacement maps."
  },
  {
    "id": "FEA-T059",
    "track": "tech",
    "title": "Marvelous Designer Digital Garments",
    "level": "Specialist",
    "desc": "Pattern-based tailoring and realistic fabric drape simulation for 3D characters."
  },
  {
    "id": "FEA-T060",
    "track": "tech",
    "title": "Gaea & World Machine Terrain Generation",
    "level": "Advanced",
    "desc": "Generating realistic Himalayan mountain heightfields and erosion masks for 3D scenes."
  },
  {
    "id": "FEA-T061",
    "track": "tech",
    "title": "Unreal Engine 5 Lumen & Nanite Cinematics",
    "level": "Expert",
    "desc": "Building massive real-time cinematic environments with virtualized geometry and GI."
  },
  {
    "id": "FEA-T062",
    "track": "tech",
    "title": "Unreal Engine Sequencer & Camera Rigging",
    "level": "Advanced",
    "desc": "Animating virtual cranes, dollies, and depth-of-field pulls in real-time."
  },
  {
    "id": "FEA-T063",
    "track": "tech",
    "title": "LED Volume ICVFX Calibration",
    "level": "Expert",
    "desc": "Configuring nDisplay, camera frustums, and genlock sync for virtual production stages."
  },
  {
    "id": "FEA-T064",
    "track": "tech",
    "title": "Motion Capture (MoCap) Retargeting",
    "level": "Advanced",
    "desc": "Cleaning optical and inertial mocap data and retargeting onto custom 3D skeletons."
  },
  {
    "id": "FEA-T065",
    "track": "tech",
    "title": "Facial Performance Capture & MetaHuman",
    "level": "Specialist",
    "desc": "Driving photorealistic digital faces from live actor video and depth-camera feeds."
  },
  {
    "id": "FEA-T066",
    "track": "tech",
    "title": "Pro Tools Post-Production Audio Core",
    "level": "Core",
    "desc": "Session setup, AAF import, track organization, and precision audio editing in Pro Tools."
  },
  {
    "id": "FEA-T067",
    "track": "tech",
    "title": "DaVinci Fairlight Mixing Pipeline",
    "level": "Core",
    "desc": "Integrated dialogue editing, bus routing, and loudness mastering inside Resolve Fairlight."
  },
  {
    "id": "FEA-T068",
    "track": "tech",
    "title": "iZotope RX Spectral Audio Repair",
    "level": "Core",
    "desc": "Surgically removing clicks, hums, sirens, and mouth noises in the spectrogram view."
  },
  {
    "id": "FEA-T069",
    "track": "tech",
    "title": "Location Dialogue Editing & Room Tone",
    "level": "Core",
    "desc": "Smoothing production dialogue edits with seamless room-tone fills and crossfades."
  },
  {
    "id": "FEA-T070",
    "track": "tech",
    "title": "ADR Recording & Lip-Sync Alignment",
    "level": "Advanced",
    "desc": "Directing studio voice replacements and matching room acoustics using convolution reverb."
  },
  {
    "id": "FEA-T071",
    "track": "tech",
    "title": "Voiceover Processing & Broadcast EQ",
    "level": "Core",
    "desc": "Applying transparent compression, de-essing, and EQ for rich, clear narration."
  },
  {
    "id": "FEA-T072",
    "track": "tech",
    "title": "Sound Effects Layering & Synthesis",
    "level": "Advanced",
    "desc": "Designing original cinematic impacts, whooshes, risers, and sci-fi mechanics from scratch."
  },
  {
    "id": "FEA-T073",
    "track": "tech",
    "title": "Ambience & Natural Soundscape Design",
    "level": "Core",
    "desc": "Building believable stereo and surround environmental beds (forests, cities, mountains)."
  },
  {
    "id": "FEA-T074",
    "track": "tech",
    "title": "Music Editing & Stem Conforming",
    "level": "Advanced",
    "desc": "Seamlessly extending, shortening, and ducking musical cues to match editorial changes."
  },
  {
    "id": "FEA-T075",
    "track": "tech",
    "title": "LFE & Sub-Bass Cinematic Engineering",
    "level": "Advanced",
    "desc": "Managing low-frequency energy cleanly for theatrical subwoofers without muddiness."
  },
  {
    "id": "FEA-T076",
    "track": "tech",
    "title": "Broadcast Loudness (EBU R128 / ATSC A/85)",
    "level": "Specialist",
    "desc": "Measuring integrated LUFS, true peak limits, and dialogue-gated OTT loudness compliance."
  },
  {
    "id": "FEA-T077",
    "track": "tech",
    "title": "Binaural & Spatial Audio for Headphones",
    "level": "Advanced",
    "desc": "Rendering 360° head-tracked spatial mixes for mobile streaming and VR experiences."
  },
  {
    "id": "FEA-T078",
    "track": "tech",
    "title": "Podcast & Documentary Audio Mastering",
    "level": "Core",
    "desc": "Delivering consistent -16 LUFS stereo mixes with crisp intelligibility on all speakers."
  },
  {
    "id": "FEA-T079",
    "track": "tech",
    "title": "Python Scripting for Post-Production",
    "level": "Advanced",
    "desc": "Automating batch renders, file renaming, and Nuke/Resolve API tasks with Python."
  },
  {
    "id": "FEA-T080",
    "track": "tech",
    "title": "FFmpeg Command-Line Media Engineering",
    "level": "Advanced",
    "desc": "Automating lossless remuxing, batch transcoding, checksums, and QC probes via CLI."
  },
  {
    "id": "FEA-T081",
    "track": "tech",
    "title": "Watch-Folder & Automated Transcoding",
    "level": "Core",
    "desc": "Configuring Shutter Encoder, Media Encoder, and Resolve render queues for hands-free ingest."
  },
  {
    "id": "FEA-T082",
    "track": "tech",
    "title": "RAID, NAS & 10GbE Storage Architecture",
    "level": "Advanced",
    "desc": "Designing redundant high-throughput storage arrays (RAID 5/6/10) for multi-editor studios."
  },
  {
    "id": "FEA-T083",
    "track": "tech",
    "title": "3-2-1 Backup & Checksum Verification (XXHash)",
    "level": "Core",
    "desc": "Guaranteeing zero bit-rot from camera cards to LTO and cloud archives using ShotPut/Silverstack."
  },
  {
    "id": "FEA-T084",
    "track": "tech",
    "title": "Workstation Hardware & GPU Optimization",
    "level": "Core",
    "desc": "Balancing CPU cores, VRAM, PCIe lanes, and NVMe scratch disks for smooth 8K playback."
  },
  {
    "id": "FEA-T085",
    "track": "tech",
    "title": "Monitor Calibration & Colorimetry",
    "level": "Specialist",
    "desc": "Profiling Rec.709 and P3-D65 displays using hardware probes (Calman / DisplayCAL)."
  },
  {
    "id": "FEA-T086",
    "track": "tech",
    "title": "OpenColorIO (OCIO) Pipeline Configuration",
    "level": "Expert",
    "desc": "Deploying unified OCIO configs across Nuke, Blender, Houdini, and After Effects."
  },
  {
    "id": "FEA-T087",
    "track": "tech",
    "title": "USD (Universal Scene Description) Workflows",
    "level": "Expert",
    "desc": "Managing non-destructive layered 3D scene assembly across multi-artist studio teams."
  },
  {
    "id": "FEA-T088",
    "track": "tech",
    "title": "ShotGrid / Kitsu Production Tracking",
    "level": "Business",
    "desc": "Tracking VFX shot statuses, editorial cut versions, and artist task reviews."
  },
  {
    "id": "FEA-T089",
    "track": "tech",
    "title": "Render Farm Management (Deadline / Flamenco)",
    "level": "Advanced",
    "desc": "Distributing heavy 3D and compositing jobs across multi-node local or cloud render farms."
  },
  {
    "id": "FEA-T090",
    "track": "tech",
    "title": "Cybersecurity & Watermarking for Studios",
    "level": "Business",
    "desc": "Implementing zero-trust media access, encrypted drives, and forensic leak protection."
  },
  {
    "id": "FEA-T091",
    "track": "tech",
    "title": "VFX On-Set Data Wrangling & Supervision",
    "level": "Specialist",
    "desc": "Logging focal lengths, camera heights, lens grids, and witness cams on film sets."
  },
  {
    "id": "FEA-T092",
    "track": "tech",
    "title": "DIT Cart Setup & Live On-Set CDL Grading",
    "level": "Specialist",
    "desc": "Building mobile power-backed DIT carts with LiveGrade for real-time set monitoring."
  },
  {
    "id": "FEA-T093",
    "track": "tech",
    "title": "DCP Creation & KDM Management (DCP-o-matic)",
    "level": "Specialist",
    "desc": "Building and verifying unencrypted and KDM-encrypted theatrical DCP packages."
  },
  {
    "id": "FEA-T094",
    "track": "tech",
    "title": "OTT QC Failure Analysis & Remediation",
    "level": "Advanced",
    "desc": "Diagnosing and fixing PSE flash failures, dead pixels, and cadence errors in QC reports."
  },
  {
    "id": "FEA-T095",
    "track": "tech",
    "title": "Copyright, Fair Use & Archival Clearance",
    "level": "Business",
    "desc": "Navigating music sync rights, stock licenses, and documentary fair-use documentation."
  },
  {
    "id": "FEA-T096",
    "track": "tech",
    "title": "Client Negotiation & Scope-Creep Control",
    "level": "Business",
    "desc": "Structuring clear revision limits, kill fees, and milestone invoices for freelancers."
  },
  {
    "id": "FEA-T097",
    "track": "tech",
    "title": "Post-Production Studio Business Setup",
    "level": "Business",
    "desc": "Registering, pricing, staffing, and scaling a boutique post-production house in India."
  },
  {
    "id": "FEA-T098",
    "track": "tech",
    "title": "Freelance Taxation, GST & Invoicing",
    "level": "Business",
    "desc": "Managing GST compliance, TDS credits, and international wire payments for Indian artists."
  },
  {
    "id": "FEA-T099",
    "track": "tech",
    "title": "Showreel Architecture & Career Positioning",
    "level": "Business",
    "desc": "Curating high-impact technical breakdowns and resumes for studio hiring managers."
  },
  {
    "id": "FEA-T100",
    "track": "tech",
    "title": "AI Generative Inpainting & Object Removal",
    "level": "Core",
    "desc": "Combining modern neural fill tools with traditional compositing for rapid shot cleanup."
  },
  {
    "id": "FEA-T101",
    "track": "tech",
    "title": "AI Voice Isolation & Restoration Ethics",
    "level": "Core",
    "desc": "Using neural dialogue extractors safely while respecting actor voice-cloning rights."
  },
  {
    "id": "FEA-T102",
    "track": "tech",
    "title": "Gaussian Splatting & NeRF 3D Capture",
    "level": "Specialist",
    "desc": "Capturing real-world locations into real-time neural radiance fields for virtual cameras."
  },
  {
    "id": "FEA-T103",
    "track": "tech",
    "title": "Optical Flow Retiming & Frame Interpolation",
    "level": "Advanced",
    "desc": "Generating clean slow-motion plates and repairing dropped camera frames."
  },
  {
    "id": "FEA-T104",
    "track": "tech",
    "title": "Live Broadcast NDI & SDI Signal Routing",
    "level": "Specialist",
    "desc": "Configuring low-latency IP video networks and hardware switchers for live events."
  },
  {
    "id": "FEA-T105",
    "track": "tech",
    "title": "Post-Production Health & Ergonomics",
    "level": "Business",
    "desc": "Preventing edit-bay eye strain, hearing fatigue, and repetitive stress injuries."
  }
];

    const TRACK_META = {
        elite: {
            title: "Elite Master Certifications",
            subtitle: "The highest level of technical and creative clearance.",
            color: "#d4af37",
            icon: "👑",
            altBg: false
        },
        video: {
            title: "Video Editing & Post-Production",
            subtitle: "Editorial pacing, color grading, mastering, and workflow mastery.",
            color: "#07a5e9",
            icon: "🎬",
            altBg: true
        },
        design: {
            title: "Graphic Design & Visual Arts",
            subtitle: "Key art, typography, concept illustration, motion, and brand craft.",
            color: "#d708e6",
            icon: "🎨",
            altBg: false
        },
        tech: {
            title: "VFX, Audio & Technical Engineering",
            subtitle: "Compositing, 3D simulation, spatial sound, pipelines, and studio business.",
            color: "#27c93f",
            icon: "⚡",
            altBg: true
        }
    };

    const LEVEL_PREREQS = {
        "Master": "Minimum 3+ years verified post-production experience, active FEA Member ID, and completion of at least one Expert/Advanced project showcase.",
        "Expert": "Minimum 2+ years hands-on production experience with demonstrable studio or festival deliverables.",
        "Advanced": "Minimum 1–2 years active craft experience and solid command of core industry software pipelines.",
        "Specialist": "Demonstrated portfolio focus in the specialized technical or cultural discipline.",
        "Business": "Active freelance or studio lead role with interest in legal, financial, or operational excellence.",
        "Core": "Open to all verified FEA General Members, students, and emerging artists across Uttarakhand."
    };

    const containerEl = document.getElementById("certs-dynamic-container");
    const totalCountEl = document.getElementById("certs-total-count");
    const showingCountEl = document.getElementById("certs-showing-count");
    const emptyStateEl = document.getElementById("certs-empty-state");
    const searchInput = document.getElementById("certs-search");

    const modal = document.getElementById("cert-detail-modal");
    const closeModalBtn = document.getElementById("close-cert-detail-modal");

    if (!containerEl) return;

    if (totalCountEl) totalCountEl.innerText = CERTIFICATIONS.length;

    let activeTrack = "all";
    let activeLevel = "all";
    let searchQuery = "";

    function escapeHTML(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function openCertModal(cert) {
        if (!modal || !cert) return;
        const meta = TRACK_META[cert.track] || TRACK_META.elite;

        document.getElementById("cert-modal-id").innerText = cert.id;
        document.getElementById("cert-modal-level").innerText = `Level: ${cert.level}`;
        document.getElementById("cert-modal-track").innerText = meta.title;
        document.getElementById("cert-modal-title").innerText = cert.title;
        document.getElementById("cert-modal-desc").innerText = cert.desc;
        document.getElementById("cert-modal-prereq").innerText = LEVEL_PREREQS[cert.level] || LEVEL_PREREQS.Core;

        const subject = encodeURIComponent(`Certification Assessment Application — ${cert.id}: ${cert.title}`);
        const body = encodeURIComponent(
            `Hello FEA Uttarakhand Assessment Panel,\n\n` +
            `I would like to apply for the following Official FEA Certification:\n` +
            `• Certification: ${cert.title}\n` +
            `• Credential ID: ${cert.id}\n` +
            `• Track: ${meta.title} (${cert.level})\n\n` +
            `My Details:\n` +
            `• Full Name: \n` +
            `• FEA Member ID: \n` +
            `• Portfolio / Breakdown Dossier Link: \n\n` +
            `Thank you.`
        );
        const applyBtn = document.getElementById("cert-modal-apply-btn");
        if (applyBtn) {
            applyBtn.href = `mailto:fea.uttarakhand@gmail.com?subject=${subject}&body=${body}`;
        }

        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeCertModal() {
        if (!modal) return;
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
    }

    if (closeModalBtn) closeModalBtn.addEventListener("click", closeCertModal);
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeCertModal();
        });
    }

    function renderCertifications() {
        const filtered = CERTIFICATIONS.filter(c => {
            const matchTrack = activeTrack === "all" || c.track === activeTrack;
            const matchLevel = activeLevel === "all" || c.level === activeLevel;
            const hay = `${c.title} ${c.id} ${c.level} ${c.desc} ${c.track}`.toLowerCase();
            const matchQuery = !searchQuery || hay.includes(searchQuery);
            return matchTrack && matchLevel && matchQuery;
        });

        if (showingCountEl) showingCountEl.innerText = filtered.length;
        if (emptyStateEl) emptyStateEl.style.display = filtered.length === 0 ? "block" : "none";

        const grouped = { elite: [], video: [], design: [], tech: [] };
        filtered.forEach(c => grouped[c.track].push(c));

        containerEl.innerHTML = "";

        ["elite", "video", "design", "tech"].forEach(trackKey => {
            const items = grouped[trackKey];
            if (items.length === 0) return;

            const meta = TRACK_META[trackKey];
            const section = document.createElement("section");
            section.className = `department-section${meta.altBg ? " alt-bg" : ""}`;

            const cardsHtml = items.map(c => `
                <div class="cert-card ${c.track} cert-clickable" data-cert-id="${escapeHTML(c.id)}">
                    <span class="corner-mark tl"></span>
                    <span class="corner-mark br"></span>
                    ${c.track === "elite" ? '<div class="cert-icon">👑</div>' : ''}
                    <h4>${escapeHTML(c.title)}</h4>
                    <p class="cert-meta">Level: ${escapeHTML(c.level)} | ID: ${escapeHTML(c.id)}</p>
                    <p class="cert-desc">${escapeHTML(c.desc)}</p>
                    <div class="cert-card-cta">View Assessment Criteria ↗</div>
                </div>
            `).join("");

            section.innerHTML = `
                <div class="section-header">
                    <h2 style="color: ${meta.color} !important;">${meta.title} <span class="cert-track-count">(${items.length})</span></h2>
                    <p style="color: var(--text-muted);">${meta.subtitle}</p>
                </div>
                <div class="cert-grid">${cardsHtml}</div>
            `;
            containerEl.appendChild(section);
        });
    }

    containerEl.addEventListener("click", (e) => {
        const card = e.target.closest(".cert-clickable");
        if (!card) return;
        const id = card.getAttribute("data-cert-id");
        const cert = CERTIFICATIONS.find(c => c.id === id);
        if (cert) openCertModal(cert);
    });

    document.querySelectorAll("#certs-filters .filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#certs-filters .filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeTrack = btn.getAttribute("data-track");
            renderCertifications();
        });
    });

    document.querySelectorAll("#certs-level-filters .level-pill-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#certs-level-filters .level-pill-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeLevel = btn.getAttribute("data-level");
            renderCertifications();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.trim().toLowerCase();
            renderCertifications();
        });
    }

    renderCertifications();
});
