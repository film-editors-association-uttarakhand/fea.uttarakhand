// voting.js
document.addEventListener("DOMContentLoaded", () => {
    try {
        const USE_FIREBASE = true;
        const VOTING_LOCKED = false;
        const VOTING_DEADLINE = "2026-12-03T23:59:59+05:30";

        function isVotingClosed() {
            return VOTING_LOCKED || Date.now() >= new Date(VOTING_DEADLINE).getTime();
        }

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

        const editorialVisuals = [
            "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=1200&q=80"
        ];

        const audioVisuals = [
            "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80"
        ];

        const vfxVisuals = [
            "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=1200&q=80"
        ];

        const creativeVisuals = [
            "https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80"
        ];

        const categories = [
            { id: "exec_director", title: "Executive Director", directorate: "Editorial Directorate", lead: "Sarvesh Kushwaha", members: ["Aditya Bisht", "Gaurav Rawat", "Himani Negi", "Rishabh Pant"] },
            { id: "post_prod_sup", title: "Post-Production Supervisor", directorate: "Editorial Directorate", lead: "Deepak", members: ["Pankaj Joshi", "Nitin Rawat", "Sakshi Bhatt", "Mayank Negi"] },
            { id: "lead_editor", title: "Lead Narrative Assembly Editor", directorate: "Editorial Directorate", lead: "Ankit Khanduri", members: ["Harshvardhan Bisht", "Komal Pandey", "Tarun Chauhan", "Dheeraj Rana"] },
            { id: "trailer_sup", title: "Trailer & Promo Supervisor", directorate: "Editorial Directorate", lead: "Anurag Shukla", members: ["Shubham Karki", "Aayushi Joshi", "Vikram Singh", "Lalit Bora"] },
            { id: "doc_editor", title: "Archival & Documentary Editor", directorate: "Editorial Directorate", lead: "Meenakshi Bhatt", members: ["Pooja Rawat", "Naveen Tiwari", "Sonal Bisht", "Hemant Pant"] },
            { id: "finishing_sup", title: "Master Conform & Finishing Supervisor", directorate: "Editorial Directorate", lead: "Abhishek Yadav", members: ["Rajat Negi", "Prateek Joshi", "Anjali Rautela", "Karan Mehra"] },
            { id: "multicam_lead", title: "Multi-Cam Editorial Lead", directorate: "Editorial Directorate", lead: "Saurabh Panwar", members: ["Mohit Bisht", "Deeksha Rawat", "Ashish Kandpal", "Yashwant Rana"] },
            { id: "qc_sup", title: "QC & Delivery Supervisor", directorate: "Editorial Directorate", lead: "Ritu Srivastava", members: ["Swati Pandey", "Gagan Negi", "Bhaskar Joshi", "Tanuja Karki"] },
            { id: "assoc_editor", title: "Associate Editor", directorate: "Editorial Directorate", lead: "Niharika", members: ["Riya Bisht", "Kunal Rawat", "Nikhil Bhatt", "Shruti Tiwari"] },
            { id: "post_producer", title: "Post-Producer", directorate: "Editorial Directorate", lead: "Payal Rawat", members: ["Manisha Negi", "Sumit Joshi", "Aakash Pant", "Kavya Bora"] },
            { id: "proj_coord", title: "Project Coordinator", directorate: "Editorial Directorate", lead: "Varun", members: ["Hitesh Bisht", "Priyanka Rawat", "Sandeep Rana", "Jatin Pandey"] },
            { id: "resource_editorial", title: "Resource Person (Editorial)", directorate: "Editorial Directorate", lead: "Pranit Bisht", members: ["Alok Joshi", "Neha Negi", "Rohan Karki", "Vikas Tiwari"] },
            { id: "colorist_di", title: "Colorist / DI", directorate: "Editorial Directorate", lead: "Prerna", members: ["Divya Bhatt", "Siddharth Rawat", "Aarti Bisht", "Chetan Pant"] },
            { id: "cinematics_sup", title: "Cinematics Supervisor", directorate: "Editorial Directorate", lead: "Sarthak", members: ["Aman Negi", "Kritika Joshi", "Piyush Rana", "Sagar Bisht"] },
            { id: "gfx_sup", title: "GFX Supervisor", directorate: "Editorial Directorate", lead: "Aryan", members: ["Tushar Rawat", "Megha Pandey", "Yash Bisht", "Anmol Karki"] },
            { id: "sfx_sup", title: "SFX Supervisor (Audio & Sound)", directorate: "Audio & Sound Directorate", lead: "Mallika Arora", members: ["Shreya Negi", "Raghav Joshi", "Deepanshu Bhatt", "Kiran Bora"] },
            { id: "vfx_sup", title: "VFX Supervisor", directorate: "VFX, CGI & Motion Directorate", lead: "Sunita Dandriyal", members: ["Akshay Rawat", "Nandini Bisht", "Prashant Pant", "Harshit Tiwari"] },
            { id: "supervising_editor", title: "Supervising Editor", directorate: "Editorial Directorate", lead: "Nandini Nautiyal", members: ["Gauri Joshi", "Vivek Negi", "Arpit Rana", "Preeti Karki"] },
            { id: "asst_editor", title: "Assistant Editor", directorate: "Editorial Directorate", lead: "Neha Sharma", members: ["Muskan Rawat", "Sahil Bisht", "Chirag Pandey", "Ankita Bhatt"] },
            { id: "creative_dir", title: "Creative Director", directorate: "Creative Directorate", lead: "Shivani Joshi", members: ["Meenakshi Chauhan", "Rishabh Rawat", "Tanya Bisht", "Aarav Negi"] },
            { id: "deputy_creative_dir", title: "Deputy Creative Director", directorate: "Creative Directorate", lead: "Sneha Rana", members: ["Bhavna Joshi", "Kartik Pant", "Ishita Negi", "Rohan Bisht"] },
            { id: "motion_designer", title: "Motion Graphic Designer", directorate: "VFX, CGI & Motion Directorate", lead: "Prashant", members: ["Lakshya Rawat", "Palak Joshi", "Ankur Negi", "Surbhi Bhatt"] },
            { id: "prod_artist", title: "Production Artist", directorate: "Creative Directorate", lead: "Sachin", members: ["Dinesh Bisht", "Roshni Pandey", "Keshav Rana", "Aanchal Karki"] },
            { id: "post_prod_designer", title: "Post-Production Designer", directorate: "Creative Directorate", lead: "Devika Bora", members: ["Mansi Rawat", "Ujjwal Joshi", "Shweta Negi", "Naman Pant"] },
            { id: "3d_motion", title: "3D Motion Artist", directorate: "VFX, CGI & Motion Directorate", lead: "Arjun Bisht", members: ["Ayush Rawat", "Khushi Bhatt", "Pranav Tiwari", "Gaurang Negi"] },
            { id: "concept_artist", title: "Concept Artist", directorate: "Creative Directorate", lead: "Priyanshi Joshi", members: ["Aditi Rawat", "Mayur Bisht", "Srishti Pandey", "Devendra Rana"] },
            { id: "post_concept", title: "Post-Concept Artist", directorate: "Creative Directorate", lead: "Udit Sharma", members: ["Vanshika Negi", "Ritik Joshi", "Bhumika Karki", "Tejas Pant"] },
            { id: "visualizer", title: "Visualizer", directorate: "Creative Directorate", lead: "Divyansh", members: ["Parth Bisht", "Simran Rawat", "Kshitij Bhatt", "Nidhi Tiwari"] },
            { id: "assoc_designer", title: "Associate Graphic Designer", directorate: "Creative Directorate", lead: "Sanyam", members: ["Garima Negi", "Hardik Joshi", "Poonam Rana", "Utkarsh Bisht"] },
            { id: "asst_designer", title: "Assistant Graphic Designer", directorate: "Creative Directorate", lead: "Shailendra Singh", members: ["Tanvi Rawat", "Aryan Pandey", "Deepali Karki", "Rakesh Bora"] },
            { id: "matte_painter", title: "Lead Matte Painter", directorate: "Creative Directorate", lead: "Rohan Mishra", members: ["Saurav Negi", "Ananya Bisht", "Kailash Joshi", "Vidhi Pant"] },
            { id: "uiux_screen", title: "UI/UX Screen Designer", directorate: "Creative Directorate", lead: "Simran Bisht", members: ["Jhanvi Rawat", "Prakhar Tiwari", "Shalini Bhatt", "Abhinav Rana"] },
            { id: "calligrapher", title: "Cinematic Calligrapher", directorate: "Creative Directorate", lead: "Kunal Pandey", members: ["Madhuri Joshi", "Sushant Negi", "Chitra Bisht", "Vaibhav Karki"] },
            { id: "storyboard", title: "Storyboard Illustrator", directorate: "Creative Directorate", lead: "Kavita Rautela", members: ["Niharika Pant", "Himanshu Rawat", "Radhika Joshi", "Anuj Bora"] },
            { id: "texture_lookdev", title: "Texture & LookDev Artist", directorate: "Creative Directorate", lead: "Amit Rajput", members: ["Karanveer Negi", "Shivani Bisht", "Pradeep Pandey", "Tanya Rawat"] }
        ];

        categories.forEach((cat, idx) => {
            cat.indexNum = String(idx + 1).padStart(2, "0");
            let pool = creativeVisuals;
            let shortDir = "Creative";
            if (cat.directorate === "Editorial Directorate") { pool = editorialVisuals; shortDir = "Editorial"; }
            else if (cat.directorate === "Audio & Sound Directorate") { pool = audioVisuals; shortDir = "Audio & Sound"; }
            else if (cat.directorate === "VFX, CGI & Motion Directorate") { pool = vfxVisuals; shortDir = "VFX & Motion"; }
            cat.bannerImg = pool[idx % pool.length];
            cat.shortDir = shortDir;
            cat.nominees = [
                { id: `${cat.id}__lead`, name: cat.lead, status: cat.title, isLead: true },
                ...cat.members.map((mName, i) => ({
                    id: `${cat.id}__m${i + 1}`,
                    name: mName,
                    status: "FEA Member",
                    isLead: false
                }))
            ];
        });

        const LOCAL_VOTES_KEY = "fea_2026_cat_votes_v2";
        const USER_VOTED_KEY = "fea_2026_user_voted_v2";

        let voteCounts = {};
        let userVotedMap = {};
        try {
            userVotedMap = JSON.parse(localStorage.getItem(USER_VOTED_KEY) || "{}");
        } catch (e) {}

        let activeDirectorate = "all";
        let searchQuery = "";
        let activeCategoryId = null;
        let db = null, fbRef = null, fbUpdate = null, fbIncrement = null;

        const bannersView = document.getElementById("banners-view");
        const categoryView = document.getElementById("category-voting-view");
        const bannersGrid = document.getElementById("category-banners-grid");
        const nomineesGrid = document.getElementById("category-nominees-grid");
        const totalVotesEl = document.getElementById("total-votes-count");
        const totalCategoriesEl = document.getElementById("total-categories-count");
        const activeCatHero = document.querySelector(".active-category-hero");
        const activeCatDirEl = document.getElementById("active-cat-directorate");
        const activeCatTitleEl = document.getElementById("active-cat-title");
        const activeCatVotesEl = document.getElementById("active-cat-votes");
        const toastEl = document.getElementById("vote-toast");
        const downloadActiveWinnerBtn = document.getElementById("download-active-winner-btn");
        const winnerRevealSection = document.getElementById("winner-reveal-banner");
        const winnersGridEl = document.getElementById("official-winners-grid");
        const toggleWinnersBtn = document.getElementById("toggle-winners-grid-btn");

        if (totalCategoriesEl) totalCategoriesEl.innerText = categories.length;

        function showToast(msg) {
            if (!toastEl) return;
            toastEl.innerText = msg;
            toastEl.classList.add("show");
            setTimeout(() => toastEl.classList.remove("show"), 3200);
        }

        function getInitials(name) {
            return String(name || "").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
        }

        function getCategoryTotalVotes(cat) {
            return cat.nominees.reduce((sum, n) => sum + (voteCounts[n.id] || 0), 0);
        }

        function getGrandTotalVotes() {
            return categories.reduce((sum, cat) => sum + getCategoryTotalVotes(cat), 0);
        }

        function getSortedStandings(cat) {
            const total = getCategoryTotalVotes(cat);
            return [...cat.nominees]
                .map(n => {
                    const votes = voteCounts[n.id] || 0;
                    const pct = total > 0 ? ((votes / total) * 100).toFixed(1) : "0.0";
                    return { ...n, votes, pct };
                })
                .sort((a, b) => b.votes - a.votes);
        }

        let cachedCleanLogoImg = null;
        function loadCleanLogoImage() {
            return new Promise((resolve) => {
                if (cachedCleanLogoImg && cachedCleanLogoImg.complete && cachedCleanLogoImg.naturalWidth > 0) {
                    resolve(cachedCleanLogoImg);
                    return;
                }
                const candidates = [
                    document.getElementById("fea-winner-master-logo")?.currentSrc,
                    document.querySelector(".header-logo-img")?.currentSrc,
                    "1000021500-modified.png",
                    "1000021500-modified.jpg"
                ].filter(Boolean);

                const tryFetchNext = async (idx) => {
                    if (idx >= candidates.length) {
                        resolve(null);
                        return;
                    }
                    try {
                        const resp = await fetch(candidates[idx]);
                        if (!resp.ok) throw new Error("fetch failed");
                        const blob = await resp.blob();
                        const reader = new FileReader();
                        reader.onload = () => {
                            const cleanImg = new Image();
                            cleanImg.onload = () => {
                                cachedCleanLogoImg = cleanImg;
                                resolve(cleanImg);
                            };
                            cleanImg.onerror = () => tryFetchNext(idx + 1);
                            cleanImg.src = reader.result;
                        };
                        reader.onerror = () => tryFetchNext(idx + 1);
                        reader.readAsDataURL(blob);
                    } catch (e) {
                        tryFetchNext(idx + 1);
                    }
                };
                tryFetchNext(0);
            });
        }

        function renderWinnerLetter9x16(cat, logoImg) {
            const canvas = document.createElement("canvas");
            canvas.width = 1080;
            canvas.height = 1920;
            const ctx = canvas.getContext("2d");

            const standings = getSortedStandings(cat);
            const winner = standings[0];
            const runnerUp = standings[1] || { name: "N/A", votes: 0, pct: "0.0" };
            const thirdPlace = standings[2] || { name: "N/A", votes: 0, pct: "0.0" };
            const totalVotes = getCategoryTotalVotes(cat);
            const leadMargin = Math.max(0, winner.votes - runnerUp.votes);

            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, 1080, 1920);

            ctx.strokeStyle = "#0d3b4c";
            ctx.lineWidth = 4;
            ctx.strokeRect(36, 36, 1008, 1848);

            ctx.strokeStyle = "#c59b27";
            ctx.lineWidth = 1.6;
            ctx.strokeRect(48, 48, 984, 1824);

            if (logoImg) {
                try {
                    ctx.save();
                    ctx.globalAlpha = 0.05;
                    ctx.drawImage(logoImg, 310, 740, 460, 460);
                    ctx.restore();
                } catch (e) {}
            }

            const drawCircularSeal = (cx, cy, r) => {
                if (logoImg) {
                    try {
                        ctx.save();
                        ctx.beginPath();
                        ctx.arc(cx, cy, r, 0, Math.PI * 2);
                        ctx.clip();
                        ctx.drawImage(logoImg, cx - r, cy - r, r * 2, r * 2);
                        ctx.restore();

                        ctx.beginPath();
                        ctx.arc(cx, cy, r + 1.5, 0, Math.PI * 2);
                        ctx.strokeStyle = "#c59b27";
                        ctx.lineWidth = 2.5;
                        ctx.stroke();
                        return;
                    } catch (e) {}
                }
                ctx.save();
                ctx.beginPath();
                ctx.arc(cx, cy, r, 0, Math.PI * 2);
                ctx.fillStyle = "#0d3b4c";
                ctx.fill();
                ctx.strokeStyle = "#c59b27";
                ctx.lineWidth = 2.5;
                ctx.stroke();
                ctx.fillStyle = "#e2c065";
                ctx.font = "bold 26px Georgia, serif";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText("FEA", cx, cy);
                ctx.restore();
            };

            drawCircularSeal(132, 134, 52);

            ctx.textAlign = "left";
            ctx.fillStyle = "#0d3b4c";
            ctx.font = "bold 26px Georgia, serif";
            ctx.fillText("FILM EDITOR'S ASSOCIATION,", 206, 114);
            ctx.fillText("UTTARAKHAND", 206, 146);

            ctx.fillStyle = "#9a761c";
            ctx.font = "bold 13.5px Arial, sans-serif";
            ctx.fillText("ESTD. 2021  |  SAHASTRADHARA ROAD, DEHRADUN – 248013", 206, 174);

            ctx.fillStyle = "#5a646e";
            ctx.font = "14px Arial, sans-serif";
            ctx.fillText("Office of the President & Vice President  |  fea.uttarakhand@gmail.com", 206, 198);

            ctx.strokeStyle = "#0d3b4c";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(80, 232);
            ctx.lineTo(1000, 232);
            ctx.stroke();

            ctx.fillStyle = "#283038";
            ctx.font = "bold 16px Arial, sans-serif";
            ctx.fillText(`Ref. No.: FEA-UK/TITLES-2026/${cat.id.toUpperCase()}`, 80, 274);
            ctx.fillText("Date: 03 December 2026", 80, 302);

            ctx.fillStyle = "#5a646e";
            ctx.font = "bold 17px Arial, sans-serif";
            ctx.fillText("To,", 80, 366);

            ctx.fillStyle = "#0f172a";
            const nameUpper = winner.name.toUpperCase();
            const nameSize = nameUpper.length > 18 ? 34 : 40;
            ctx.font = `bold ${nameSize}px Georgia, serif`;
            ctx.fillText(nameUpper, 80, 414);

            ctx.fillStyle = "#0d3b4c";
            ctx.font = "bold 19px Arial, sans-serif";
            const statusNote = winner.isLead ? "Defending Title Retained" : "Newly Elected Mandate";
            ctx.fillText(`Elected Post: ${cat.title}`, 80, 452);

            ctx.fillStyle = "#475569";
            ctx.font = "600 17px Arial, sans-serif";
            ctx.fillText(`${cat.directorate}  •  ${statusNote}`, 80, 482);

            ctx.fillStyle = "#f4f8fa";
            ctx.fillRect(80, 518, 920, 74);
            ctx.strokeStyle = "#0d3b4c";
            ctx.lineWidth = 1.6;
            ctx.strokeRect(80, 518, 920, 74);

            ctx.fillStyle = "#0d3b4c";
            ctx.font = "bold 17px Arial, sans-serif";
            ctx.fillText("SUBJECT: OFFICIAL DECLARATION OF ELECTION — FEA TITLES 2026", 102, 548);
            ctx.fillStyle = "#9a761c";
            ctx.font = "bold 16px Arial, sans-serif";
            ctx.fillText(`POST CONFERRED: ${cat.title.toUpperCase()}`, 102, 576);

            ctx.fillStyle = "#192028";
            ctx.font = "22px Georgia, serif";
            ctx.fillText(`Dear ${winner.name},`, 80, 646);

            const wrapText = (text, x, startY, maxWidth, lineHeight) => {
                const words = text.split(" ");
                let line = "";
                let y = startY;
                for (let i = 0; i < words.length; i++) {
                    const testLine = line + words[i] + " ";
                    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
                        ctx.fillText(line.trim(), x, y);
                        line = words[i] + " ";
                        y += lineHeight;
                    } else {
                        line = testLine;
                    }
                }
                ctx.fillText(line.trim(), x, y);
                return y + lineHeight;
            };

            ctx.font = "21px Georgia, serif";
            const para1 = `With immense pride, the Core Committee and Election Secretariat of the Film Editor's Association, Uttarakhand hereby certify that you have been officially elected to the post of ${cat.title} (${cat.directorate}) for the 2026–27 tenure.`;
            let nextY = wrapText(para1, 80, 692, 920, 34);

            const para2 = `Following the sealing of live ballots on 03 December 2026 (11:59 PM IST), you secured ${winner.votes.toLocaleString("en-IN")} votes (${winner.pct}% share) out of ${totalVotes.toLocaleString("en-IN")} total category ballots, winning by a decisive margin of +${leadMargin.toLocaleString("en-IN")} votes ahead of your closest competitor, ${runnerUp.name}.`;
            nextY = wrapText(para2, 80, nextY + 14, 920, 34);

            const boxY = Math.max(960, nextY + 24);
            const boxH = 390;
            ctx.fillStyle = "#fafbfc";
            ctx.fillRect(80, boxY, 920, boxH);
            ctx.strokeStyle = "#b4c3cd";
            ctx.lineWidth = 1.6;
            ctx.strokeRect(80, boxY, 920, boxH);

            ctx.fillStyle = "#0d3b4c";
            ctx.fillRect(80, boxY, 920, 48);
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 16px Arial, sans-serif";
            ctx.fillText("CERTIFIED BALLOT STANDINGS & TOP COMPETITORS", 104, boxY + 30);

            ctx.textAlign = "right";
            ctx.fillStyle = "#e2c065";
            ctx.fillText(`TOTAL BALLOTS: ${totalVotes.toLocaleString("en-IN")}`, 976, boxY + 30);
            ctx.textAlign = "left";

            const rows = [
                { rank: "1st — ELECTED WINNER", person: winner, isWin: true },
                { rank: "2nd — TOP COMPETITOR", person: runnerUp, isWin: false },
                { rank: "3rd — CONTENDER", person: thirdPlace, isWin: false }
            ];

            rows.forEach((r, idx) => {
                const ry = boxY + 48 + idx * 114;
                if (r.isWin) {
                    ctx.fillStyle = "#eef6f8";
                    ctx.fillRect(82, ry + 1, 916, 112);
                }
                if (idx > 0) {
                    ctx.strokeStyle = "#e2e8f0";
                    ctx.lineWidth = 1.4;
                    ctx.beginPath();
                    ctx.moveTo(80, ry);
                    ctx.lineTo(1000, ry);
                    ctx.stroke();
                }

                ctx.fillStyle = r.isWin ? "#0d3b4c" : "#64748b";
                ctx.font = "bold 14px Arial, sans-serif";
                ctx.fillText(r.rank, 104, ry + 34);

                ctx.fillStyle = "#0f172a";
                ctx.font = r.isWin ? "bold 26px Georgia, serif" : "23px Georgia, serif";
                ctx.fillText(r.person.name, 104, ry + 72);

                ctx.textAlign = "right";
                ctx.fillStyle = r.isWin ? "#0d3b4c" : "#334155";
                ctx.font = "bold 21px Arial, sans-serif";
                ctx.fillText(`${r.person.votes.toLocaleString("en-IN")} Votes (${r.person.pct}%)`, 976, ry + 54);

                if (r.isWin) {
                    ctx.fillStyle = "#9a761c";
                    ctx.font = "bold 15px Arial, sans-serif";
                    ctx.fillText(`Victory Margin: +${leadMargin.toLocaleString("en-IN")} Votes`, 976, ry + 84);
                }
                ctx.textAlign = "left";
            });

            const footerStartY = boxY + boxH + 46;
            ctx.fillStyle = "#192028";
            ctx.font = "20px Georgia, serif";
            const para3 = "Your formal title conferment will take place at the 5th Annual FEA Creative Awards Gala on Thursday, 10 December 2026 in Dehradun.";
            const afterPara3Y = wrapText(para3, 80, footerStartY, 920, 32);

            ctx.font = "21px Georgia, serif";
            ctx.fillText("Warmest congratulations,", 80, afterPara3Y + 18);

            const sigY = afterPara3Y + 115;

            ctx.fillStyle = "#0f172a";
            ctx.font = "bold 20px Arial, sans-serif";
            ctx.fillText("NARENDRA NEGI", 80, sigY);

            ctx.fillStyle = "#0d3b4c";
            ctx.font = "17px Arial, sans-serif";
            ctx.fillText("President & Founder, FEA Uttarakhand", 80, sigY + 28);

            ctx.fillStyle = "#0f172a";
            ctx.font = "bold 20px Arial, sans-serif";
            ctx.fillText("RONISH", 620, sigY);

            ctx.fillStyle = "#0d3b4c";
            ctx.font = "17px Arial, sans-serif";
            ctx.fillText("Vice President, FEA Uttarakhand", 620, sigY + 28);

            ctx.textAlign = "center";
            ctx.fillStyle = "#64748b";
            ctx.font = "15px Arial, sans-serif";
            ctx.fillText("Official Declaration Letter  •  Film Editor's Association (FEA), Uttarakhand", 540, 1844);
            ctx.textAlign = "left";

            return canvas;
        }

        async function downloadWinnerPoster(catId) {
            const cat = categories.find(c => c.id === catId);
            if (!cat) return;
            const standings = getSortedStandings(cat);
            const winner = standings[0];

            showToast("⏳ Preparing 9:16 Winner Letter...");
            const logoImg = await loadCleanLogoImage();
            const canvas = renderWinnerLetter9x16(cat, logoImg);

            const safeName = winner.name.replace(/[^a-zA-Z0-9]+/g, "-");
            const safePost = cat.title.replace(/[^a-zA-Z0-9]+/g, "-");
            const filename = `FEA-2026-Winner-Letter-${safeName}-${safePost}-9x16.jpg`;

            canvas.toBlob((blob) => {
                if (!blob) return;
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => {
                    a.remove();
                    URL.revokeObjectURL(url);
                }, 2000);
                showToast(`⬇ Downloaded 9:16 Winner Letter for ${winner.name}`);
            }, "image/jpeg", 0.96);
        }

        function renderWinnerRevealBanner() {
            if (!winnerRevealSection || !winnersGridEl) return;
            if (!isVotingClosed()) {
                winnerRevealSection.style.display = "none";
                return;
            }
            winnerRevealSection.style.display = "block";
            winnersGridEl.innerHTML = categories.map(cat => {
                const standings = getSortedStandings(cat);
                const top = standings[0];
                const runner = standings[1];
                return `
                    <div class="winner-roll-card" data-cat-id="${cat.id}">
                        <span class="winner-roll-cat">${cat.indexNum} // ${cat.title}</span>
                        <h4>👑 ${top.name}</h4>
                        <span class="winner-roll-meta" style="display:block; margin-bottom: 10px;">
                            ${top.votes.toLocaleString("en-IN")} Votes (${top.pct}%) • Runner-up: ${runner.name} (${runner.votes})
                        </span>
                        <button type="button" class="share-ballot-btn btn-dl-winner-card" data-cat-id="${cat.id}" style="width:100%; padding: 7px 10px; font-size: 0.64rem;">
                            ⬇ Download 9:16 Winner Letter
                        </button>
                    </div>
                `;
            }).join("");
        }

        if (toggleWinnersBtn && winnersGridEl) {
            toggleWinnersBtn.addEventListener("click", () => {
                const isOpen = winnersGridEl.style.display !== "none";
                winnersGridEl.style.display = isOpen ? "none" : "grid";
                toggleWinnersBtn.innerText = isOpen ? `View All ${categories.length} Winners ▾` : "Hide Winners List ▴";
            });
        }

        if (winnersGridEl) {
            winnersGridEl.addEventListener("click", (e) => {
                const dlBtn = e.target.closest(".btn-dl-winner-card");
                if (dlBtn) {
                    e.stopPropagation();
                    downloadWinnerPoster(dlBtn.getAttribute("data-cat-id"));
                    return;
                }
                const card = e.target.closest(".winner-roll-card");
                if (!card) return;
                activeCategoryId = card.getAttribute("data-cat-id");
                if (bannersView) bannersView.style.display = "none";
                if (categoryView) categoryView.classList.add("active");
                history.replaceState(null, "", `?cat=${activeCategoryId}`);
                renderCategoryVotingView(activeCategoryId);
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        if (downloadActiveWinnerBtn) {
            downloadActiveWinnerBtn.addEventListener("click", () => {
                if (activeCategoryId) downloadWinnerPoster(activeCategoryId);
            });
        }

        function loadLocalVotes() {
            let saved = {};
            try {
                saved = JSON.parse(localStorage.getItem(LOCAL_VOTES_KEY) || "{}");
            } catch (e) {}
            categories.forEach(cat => {
                cat.nominees.forEach(n => {
                    voteCounts[n.id] = saved[n.id] || 0;
                });
            });
            renderCurrentView();
        }

        function saveLocalVotes() {
            try {
                localStorage.setItem(LOCAL_VOTES_KEY, JSON.stringify(voteCounts));
            } catch (e) {}
        }

        async function initDatabase() {
            loadLocalVotes();
            if (!USE_FIREBASE) return;
            try {
                const { initializeApp, getApps, getApp } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js");
                const { getDatabase, ref, onValue, update, increment } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js");
                const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
                db = getDatabase(app);
                fbRef = ref;
                fbUpdate = update;
                fbIncrement = increment;

                onValue(ref(db, "fea_2026_cat_votes"), (snapshot) => {
                    const data = snapshot.val() || {};
                    categories.forEach(cat => {
                        cat.nominees.forEach(n => {
                            voteCounts[n.id] = data[n.id] || 0;
                        });
                    });
                    saveLocalVotes();
                    renderCurrentView();
                });
            } catch (err) {
                console.warn("Firebase fallback to local storage:", err);
            }
        }

        function renderCurrentView() {
            if (totalVotesEl) totalVotesEl.innerText = getGrandTotalVotes().toLocaleString("en-IN");
            renderWinnerRevealBanner();
            if (activeCategoryId) {
                renderCategoryVotingView(activeCategoryId);
            } else {
                renderBanners();
            }
        }

        function renderBanners() {
            if (!bannersGrid) return;
            bannersGrid.innerHTML = "";

            const filtered = categories.filter(cat => {
                const matchDir = activeDirectorate === "all" || cat.directorate === activeDirectorate;
                const q = searchQuery;
                const matchSearch =
                    !q ||
                    cat.title.toLowerCase().includes(q) ||
                    cat.nominees.some(n => n.name.toLowerCase().includes(q));
                return matchDir && matchSearch;
            });

            const emptyEl = document.getElementById("voting-empty-state");
            if (emptyEl) emptyEl.style.display = filtered.length === 0 ? "block" : "none";

            filtered.forEach(cat => {
                const catVotes = getCategoryTotalVotes(cat);
                const hasVoted = Boolean(userVotedMap[cat.id]);
                const standings = getSortedStandings(cat);
                const topWinner = standings[0];

                const card = document.createElement("div");
                card.className = "category-banner-card";
                card.setAttribute("data-cat-id", cat.id);
                card.innerHTML = `
                    <div class="banner-bg-img" style="background-image: url('${cat.bannerImg}')"></div>
                    <span class="corner-mark tl"></span>
                    <span class="corner-mark br"></span>

                    <div class="banner-top-meta">
                        <span class="banner-index-tag">CAT. ${cat.indexNum} <span>//</span> ${cat.shortDir}</span>
                        ${isVotingClosed() ? `<span class="banner-voted-pill sealed-pill">🔒 Sealed</span>` : (hasVoted ? `<span class="banner-voted-pill">✓ Voted</span>` : "")}
                    </div>

                    <div class="banner-body">
                        <h3 class="banner-title">${cat.title}</h3>
                        <p class="banner-nominee-line">
                            ${isVotingClosed()
                                ? `Official Winner: <strong>👑 ${topWinner.name}</strong>`
                                : `Featuring <strong>${cat.lead}</strong> & ${cat.members.length} FEA Members`}
                        </p>
                    </div>

                    <div class="banner-footer">
                        <span class="banner-votes-count"><strong>${catVotes.toLocaleString("en-IN")}</strong> Votes</span>
                        <span class="banner-cta">${isVotingClosed() ? "View Results & 9:16 Letter ↗" : "Enter Ballot ↗"}</span>
                    </div>
                `;
                bannersGrid.appendChild(card);
            });
        }

        function renderCategoryVotingView(catId) {
            const cat = categories.find(c => c.id === catId);
            if (!cat || !nomineesGrid) return;

            const closed = isVotingClosed();
            if (downloadActiveWinnerBtn) {
                downloadActiveWinnerBtn.style.display = closed ? "inline-flex" : "none";
            }

            const catTotal = getCategoryTotalVotes(cat);
            if (activeCatHero) {
                activeCatHero.style.backgroundImage = `url('${cat.bannerImg}')`;
            }
            if (activeCatDirEl) activeCatDirEl.innerText = `CATEGORY ${cat.indexNum} // ${cat.directorate}`;
            if (activeCatTitleEl) activeCatTitleEl.innerText = cat.title;
            if (activeCatVotesEl) activeCatVotesEl.innerText = catTotal.toLocaleString("en-IN");

            const votedNomineeId = userVotedMap[cat.id];
            nomineesGrid.innerHTML = "";

            const sortedNominees = getSortedStandings(cat);

            sortedNominees.forEach((n, idx) => {
                const isThisVoted = votedNomineeId === n.id;
                const isLeader = idx === 0 && (n.votes > 0 || closed);
                const rankText = String(idx + 1).padStart(2, "0");

                const card = document.createElement("div");
                card.className = `nominee-card ${isLeader ? "leader-card" : ""} ${isThisVoted ? "voted-card" : ""}`;
                card.innerHTML = `
                    <div class="rank-badge">${rankText}</div>

                    <div class="nominee-top">
                        <div class="nominee-avatar">${getInitials(n.name)}</div>
                        <div>
                            <span class="status-badge ${n.isLead ? "incumbent" : "member"}">
                                ${n.isLead ? "Defending " + cat.title : "FEA Member"}
                            </span>
                            <h3 class="nominee-name">${n.name}</h3>
                        </div>
                    </div>

                    <div class="vote-meter-wrap">
                        <div class="vote-meter-labels">
                            <span><strong>${n.votes.toLocaleString("en-IN")}</strong> Votes</span>
                            <span class="pct-pill">${n.pct}%</span>
                        </div>
                        <div class="vote-bar-bg">
                            <div class="vote-bar-fill" style="width: ${n.pct}%"></div>
                        </div>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:8px;">
                        <button type="button" class="btn-vote ${isThisVoted ? "voted" : ""} ${closed && isLeader ? "winner-btn" : ""}" data-cat="${cat.id}" data-nominee="${n.id}" ${(votedNomineeId || closed) ? "disabled" : ""}>
                            ${closed ? (isLeader ? "👑 Official Winner" : "Results Sealed") : (isThisVoted ? "✓ Vote Cast" : (votedNomineeId ? "Ballot Closed" : "Cast Vote"))}
                        </button>
                        ${closed && idx === 0 ? `<button type="button" class="share-ballot-btn btn-dl-ballot-winner" data-cat="${cat.id}" style="padding: 8px 14px; font-size: 0.66rem;">⬇ Download 9:16 Letter</button>` : ""}
                    </div>
                `;
                nomineesGrid.appendChild(card);
            });
        }

        if (bannersGrid) {
            bannersGrid.addEventListener("click", (e) => {
                const banner = e.target.closest(".category-banner-card");
                if (!banner) return;
                activeCategoryId = banner.getAttribute("data-cat-id");
                if (bannersView) bannersView.style.display = "none";
                if (categoryView) categoryView.classList.add("active");
                history.replaceState(null, "", `?cat=${activeCategoryId}`);
                renderCategoryVotingView(activeCategoryId);
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        const backBtn = document.getElementById("back-to-banners");
        if (backBtn) {
            backBtn.addEventListener("click", () => {
                activeCategoryId = null;
                if (categoryView) categoryView.classList.remove("active");
                if (bannersView) bannersView.style.display = "block";
                history.replaceState(null, "", window.location.pathname);
                renderBanners();
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        if (nomineesGrid) {
            nomineesGrid.addEventListener("click", async (e) => {
                const dlWinnerBtn = e.target.closest(".btn-dl-ballot-winner");
                if (dlWinnerBtn) {
                    downloadWinnerPoster(dlWinnerBtn.getAttribute("data-cat"));
                    return;
                }

                const btn = e.target.closest(".btn-vote");
                if (!btn || btn.disabled) return;

                const catId = btn.getAttribute("data-cat");
                const nomId = btn.getAttribute("data-nominee");
                const cat = categories.find(c => c.id === catId);
                const nominee = cat?.nominees.find(n => n.id === nomId);
                if (!cat || !nominee) return;

                if (isVotingClosed()) {
                    showToast("Voting 2026 is officially closed & results are sealed");
                    return;
                }
                if (userVotedMap[catId]) {
                    showToast(`You already voted in ${cat.title}`);
                    return;
                }

                userVotedMap[catId] = nomId;
                try {
                    localStorage.setItem(USER_VOTED_KEY, JSON.stringify(userVotedMap));
                } catch (e) {}

                if (USE_FIREBASE && db) {
                    await fbUpdate(fbRef(db, "fea_2026_cat_votes"), { [nomId]: fbIncrement(1) });
                } else {
                    voteCounts[nomId] = (voteCounts[nomId] || 0) + 1;
                    saveLocalVotes();
                    renderCurrentView();
                }
                showToast(`Ballot Recorded — ${nominee.name}`);
            });
        }

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                activeDirectorate = btn.getAttribute("data-directorate");
                renderBanners();
            });
        });

        const searchInput = document.getElementById("category-search");
        if (searchInput) {
            searchInput.addEventListener("input", (e) => {
                searchQuery = e.target.value.trim().toLowerCase();
                renderBanners();
            });
        }

        const initialCat = new URLSearchParams(window.location.search).get("cat");
        if (initialCat && categories.some(c => c.id === initialCat)) {
            activeCategoryId = initialCat;
            if (bannersView) bannersView.style.display = "none";
            if (categoryView) categoryView.classList.add("active");
        }

        const shareBallotBtn = document.getElementById("share-ballot-btn");
        if (shareBallotBtn) {
            shareBallotBtn.addEventListener("click", async () => {
                if (!activeCategoryId) return;
                const shareUrl = `${window.location.origin}${window.location.pathname}?cat=${activeCategoryId}`;
                try {
                    await navigator.clipboard.writeText(shareUrl);
                    showToast("Ballot link copied to clipboard");
                } catch (e) {
                    prompt("Copy this ballot link:", shareUrl);
                }
            });
        }

        const countdownBar = document.getElementById("voting-countdown-bar");
        const countdownTitle = document.getElementById("countdown-status-label");
        const cdDays = document.getElementById("cd-days");
        const cdHours = document.getElementById("cd-hours");
        const cdMins = document.getElementById("cd-mins");
        const cdSecs = document.getElementById("cd-secs");
        const cdTimerWrap = document.getElementById("countdown-digits");
        let wasClosed = isVotingClosed();

        function updateCountdown() {
            if (!countdownBar) return;
            const closed = isVotingClosed();
            const diff = Math.max(0, new Date(VOTING_DEADLINE).getTime() - Date.now());

            if (closed) {
                countdownBar.classList.add("sealed");
                if (countdownTitle) countdownTitle.innerText = "🔒 BALLOTS SEALED — OFFICIAL 2026 RESULTS";
                if (cdTimerWrap) cdTimerWrap.style.display = "none";
                if (!wasClosed) {
                    wasClosed = true;
                    renderCurrentView();
                }
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const mins = Math.floor((diff / (1000 * 60)) % 60);
            const secs = Math.floor((diff / 1000) % 60);

            if (cdDays) cdDays.innerText = String(days).padStart(2, "0");
            if (cdHours) cdHours.innerText = String(hours).padStart(2, "0");
            if (cdMins) cdMins.innerText = String(mins).padStart(2, "0");
            if (cdSecs) cdSecs.innerText = String(secs).padStart(2, "0");
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);

        initDatabase();
    } catch (fatalErr) {
        console.error("Voting initialization error:", fatalErr);
        const grid = document.getElementById("category-banners-grid");
        if (grid) {
            grid.innerHTML = `<p style="color:#f87171;text-align:center;padding:24px;">Error loading categories: ${fatalErr.message}</p>`;
        }
    }
});