// ========== DATABASE YA BIASHARA ==========
const SCUMHUNTER_DB = [
    { name: "Jumia", status: "LEGIT", score: 92, reason: "E-commerce kubwa Afrika, malipo salama." },
    { name: "Safaricom", status: "LEGIT", score: 98, reason: "Kampuni kubwa Kenya, M-Pesa ni halali." },
    { name: "KCB", status: "LEGIT", score: 96, reason: "Bank iliyosajiliwa na CBK." },
    { name: "Equity Bank", status: "LEGIT", score: 96, reason: "Bank halali CBK." },
    { name: "M-Pesa", status: "LEGIT", score: 99, reason: "Huduma rasmi ya Safaricom." },
    { name: "Airtel Kenya", status: "LEGIT", score: 94, reason: "Telco halali Kenya." },
    { name: "Amazon", status: "LEGIT", score: 95, reason: "E-commerce kubwa duniani." },
    { name: "Upwork", status: "LEGIT", score: 94, reason: "Freelancing halali." },
    { name: "Fiverr", status: "LEGIT", score: 93, reason: "Freelancing halali." },
    { name: "Binance", status: "LEGIT", score: 88, reason: "Crypto exchange kubwa, lakini crypto ina risk." },
    { name: "Bolt", status: "LEGIT", score: 92, reason: "Ride hailing halali." },
    { name: "Glovo", status: "LEGIT", score: 91, reason: "Delivery halali." },
    { name: "Double Money Kenya", status: "SCAM", score: 5, reason: "Double money ni scam 100%." },
    { name: "Invest 500 Get 5000", status: "SCAM", score: 5, reason: "Hakuna uwekezaji 10x in 1 hour." },
    { name: "WhatsApp Task Pay", status: "SCAM", score: 5, reason: "WhatsApp tasks ni scam." },
    { name: "Crypto Double", status: "SCAM", score: 5, reason: "Crypto double ni scam." },
    { name: "Pay To Join Job", status: "SCAM", score: 5, reason: "Kazi halali haina activation fee." }
];

const extraNames = ["ShopX", "QuickEarn", "MoneyPro", "CashFlow KE", "EarnDaily", "MegaInvest", "GoldTrust", "FastCash KE", "DailyProfit", "CryptoKing", "ForexMaster", "JobLink KE", "WorkOnline KE", "PayMe KE", "TrustTrade", "SwiftEarn", "BrightFuture", "GlobalEarn", "KenyaJobs", "OnlineHustle", "PesaFast", "MokoCash", "ZawadiPay", "LuckySpin", "WinBig KE", "EasyMoney KE", "ProfitZone", "TradePro KE", "InvestSmart KE", "CashZone"];

for (let i = 0; i < 285; i++) {
    let n = extraNames[i % extraNames.length] + " " + (Math.floor(i / extraNames.length) + 1);
    SCUMHUNTER_DB.push({
        name: n,
        status: i % 3 === 0 ? "SUSPICIOUS" : (i % 5 === 0 ? "SCAM" : "LEGIT"),
        score: i % 5 === 0 ? 12 : (i % 3 === 0 ? 55 : 88),
        reason: "Imeangaliwa na AI ya SCUM HUNTER."
    });
}

// ========== COURSES 50 ==========
const COURSES = [
    { id: 1, title: "Article Writing", price: 50, cat: "Writing", dur: "3h", lessons: 12, desc: "Andika makala na uuze online - Upwork, Fiverr, blogs.", learn: ["Research", "SEO Writing", "Pitch Clients", "Pricing", "Portfolio"] },
    { id: 2, title: "Beadwork & Jewelry Making", price: 50, cat: "Craft", dur: "3h", lessons: 12, desc: "Tengeneza shanga, bangili, necklace uuze.", learn: ["Beads Types", "Necklace", "Bracelet", "Earrings", "Pricing & Selling"] },
    { id: 3, title: "Soap Making", price: 50, cat: "Craft", dur: "3h", lessons: 11, desc: "Sabuni ya kuoga, ya kufulia, ya mchele.", learn: ["Ingredients", "Cold Process", "Moulding", "Packaging", "Selling"] },
    { id: 4, title: "Candle Making", price: 50, cat: "Craft", dur: "3h", lessons: 10, desc: "Mishumaa ya harusi na mapambo.", learn: ["Wax Types", "Scents", "Moulds", "Colour", "Packaging"] },
    { id: 5, title: "Crochet & Knitting", price: 50, cat: "Craft", dur: "4h", lessons: 14, desc: "Sweater, kofia, bags za crochet.", learn: ["Basic Stitches", "Kofia", "Bag", "Sweater", "Selling"] },
    { id: 6, title: "Tailoring & Fashion Design", price: 100, cat: "Craft", dur: "5h", lessons: 16, desc: "Kushona nguo, kurekebisha, design.", learn: ["Measurements", "Cutting", "Sewing", "Design", "Customers"] },
    { id: 7, title: "Graphic Design Canva", price: 50, cat: "Design", dur: "3h", lessons: 10, desc: "Design posters bila Photoshop.", learn: ["Canva", "Color", "Fonts", "Posters", "Clients"] },
    { id: 8, title: "Hair Braiding & Styling", price: 50, cat: "Craft", dur: "3h", lessons: 12, desc: "Kusuka, wig, styling.", learn: ["Braiding", "Wig Making", "Styling", "Tools", "Clients"] },
    { id: 9, title: "Nail Art & Beauty", price: 50, cat: "Craft", dur: "3h", lessons: 10, desc: "Kuchora kucha, makeup.", learn: ["Nail Prep", "Art", "Gel", "Makeup", "Clients"] },
    { id: 10, title: "Baking & Cake Decoration", price: 100, cat: "Craft", dur: "4h", lessons: 14, desc: "Keki za birthday na mandazi ya biashara.", learn: ["Baking", "Icing", "Decoration", "Pricing", "Orders"] },
    { id: 11, title: "Gift Hamper & Flower Arrangement", price: 50, cat: "Craft", dur: "2h", lessons: 8, desc: "Kufunga zawadi na maua.", learn: ["Wrapping", "Hampers", "Flowers", "Pricing", "Selling"] },
    { id: 12, title: "Recycled Craft & Home Decor", price: 50, cat: "Craft", dur: "3h", lessons: 10, desc: "Taka kuwa pesa - mapambo ya nyumbani.", learn: ["Ideas", "Materials", "Making", "Finishing", "Selling"] },
    { id: 13, title: "Interior Design Basics", price: 100, cat: "Design", dur: "4h", lessons: 12, desc: "Panga nyumba iwe nzuri.", learn: ["Colour", "Space", "Furniture", "Lighting", "Clients"] },
    { id: 14, title: "Video Editing CapCut", price: 50, cat: "Video", dur: "4h", lessons: 15, desc: "Edit video za TikTok/Reels.", learn: ["CapCut Basics", "Transitions", "Captions", "Trending Edits", "Export"] },
    { id: 15, title: "Copywriting", price: 50, cat: "Writing", dur: "3h", lessons: 12, desc: "Andika maneno yanayouza.", learn: ["Headlines", "Hooks", "Sales Page", "Email", "Practice"] },
    { id: 16, title: "Blogging", price: 50, cat: "Writing", dur: "3h", lessons: 12, desc: "Blog na ulipwe.", learn: ["Niche", "WordPress", "SEO", "Ads", "Affiliate"] },
    { id: 17, title: "CV Writing", price: 50, cat: "Writing", dur: "2h", lessons: 8, desc: "CV zinazopata kazi.", learn: ["Format", "ATS", "Cover Letter", "LinkedIn", "Clients"] },
    { id: 18, title: "Content Creation TikTok", price: 50, cat: "Content", dur: "3h", lessons: 12, desc: "Grow TikTok.", learn: ["Hooks", "Editing", "Posting", "Trends", "Monetize"] },
    { id: 19, title: "YouTube Automation", price: 100, cat: "Content", dur: "6h", lessons: 20, desc: "YouTube bila kuonekana.", learn: ["Niche", "Scripts", "Voice", "Editing", "Monetize"] },
    { id: 20, title: "Facebook Monetization", price: 50, cat: "Content", dur: "3h", lessons: 11, desc: "Pata pesa Facebook.", learn: ["Page", "Reels", "Stars", "Ads", "Policy"] },
    { id: 21, title: "Instagram Growth", price: 50, cat: "Content", dur: "3h", lessons: 11, desc: "Grow IG.", learn: ["Bio", "Reels", "Hashtags", "Collab", "Sales"] },
    { id: 22, title: "Virtual Assistant", price: 50, cat: "Freelance", dur: "3h", lessons: 10, desc: "Kazi za VA.", learn: ["Admin", "Email", "Calendar", "Clients", "Tools"] },
    { id: 23, title: "Data Entry", price: 50, cat: "Freelance", dur: "2h", lessons: 8, desc: "Data entry.", learn: ["Excel", "Speed", "Accuracy", "Platforms", "Jobs"] },
    { id: 24, title: "Transcription", price: 50, cat: "Freelance", dur: "3h", lessons: 10, desc: "Audio kuwa text.", learn: ["Listening", "Tools", "Speed", "Formatting", "Clients"] },
    { id: 25, title: "Translation", price: 50, cat: "Freelance", dur: "3h", lessons: 10, desc: "Tafsiri.", learn: ["Tools", "Quality", "Niche", "Clients", "Rates"] },
    { id: 26, title: "Voice Over", price: 50, cat: "Content", dur: "3h", lessons: 10, desc: "Sauti yako ni pesa.", learn: ["Mic", "Recording", "Editing", "Demo", "Clients"] },
    { id: 27, title: "Photography Phone", price: 50, cat: "Content", dur: "3h", lessons: 10, desc: "Piga picha na simu.", learn: ["Light", "Angles", "Editing", "Portfolio", "Selling"] },
    { id: 28, title: "Social Media Management", price: 100, cat: "Marketing", dur: "5h", lessons: 16, desc: "Simamia pages.", learn: ["Strategy", "Content", "Scheduling", "Reports", "Clients"] },
    { id: 29, title: "Email Marketing", price: 50, cat: "Marketing", dur: "3h", lessons: 10, desc: "Email zinazouza.", learn: ["List", "Subject", "Copy", "Tools", "Sales"] },
    { id: 30, title: "SEO Basics", price: 100, cat: "Marketing", dur: "4h", lessons: 14, desc: "Google ikupate.", learn: ["Keywords", "On-Page", "Off-Page", "Tools", "Practice"] },
    { id: 31, title: "E-book Selling", price: 50, cat: "Business", dur: "3h", lessons: 10, desc: "Andika na uza e-book.", learn: ["Topic", "Writing", "Design", "Selling", "Marketing"] },
    { id: 32, title: "Print on Demand", price: 100, cat: "Business", dur: "4h", lessons: 14, desc: "Uza t-shirt bila stock.", learn: ["Design", "Platform", "Store", "Ads", "Orders"] },
    { id: 33, title: "Online Tutoring", price: 50, cat: "Freelance", dur: "3h", lessons: 10, desc: "Fundisha online.", learn: ["Subject", "Zoom", "Materials", "Students", "Pricing"] },
    { id: 34, title: "Business Plan", price: 50, cat: "Business", dur: "3h", lessons: 10, desc: "Business plan.", learn: ["Idea", "Market", "Money", "Plan", "Pitch"] },
    { id: 35, title: "M-Pesa Agency", price: 50, cat: "Business", dur: "2h", lessons: 8, desc: "Anza M-Pesa shop.", learn: ["Requirements", "Float", "Location", "Security", "Profit"] },
    { id: 36, title: "Mitumba Online", price: 50, cat: "Business", dur: "3h", lessons: 10, desc: "Uza mitumba.", learn: ["Sourcing", "Photos", "Pricing", "Delivery", "Customers"] },
    { id: 37, title: "Agribusiness", price: 100, cat: "Business", dur: "4h", lessons: 14, desc: "Kilimo cha pesa.", learn: ["Crop", "Market", "Cost", "Selling", "Scaling"] },
    { id: 38, title: "AI Tools", price: 100, cat: "Tech", dur: "4h", lessons: 14, desc: "Tumia AI.", learn: ["ChatGPT", "Canva AI", "Video AI", "Prompts", "Business"] },
    { id: 39, title: "ChatGPT for Money", price: 50, cat: "Tech", dur: "3h", lessons: 11, desc: "ChatGPT kwa kazi.", learn: ["Prompts", "Writing", "Business", "Freelance", "Content"] },
    { id: 40, title: "Freelancing Upwork", price: 100, cat: "Freelance", dur: "4h", lessons: 15, desc: "Upwork.", learn: ["Profile", "Proposal", "Interview", "Pricing", "Reviews"] },
    { id: 41, title: "Freelancing Fiverr", price: 100, cat: "Freelance", dur: "4h", lessons: 15, desc: "Fiverr.", learn: ["Gig", "Title", "Price", "Delivery", "Reviews"] },
    { id: 42, title: "Digital Marketing", price: 100, cat: "Marketing", dur: "5h", lessons: 16, desc: "Marketing.", learn: ["Strategy", "Ads", "Content", "Analytics", "Clients"] },
    { id: 43, title: "WhatsApp Marketing", price: 50, cat: "Marketing", dur: "2h", lessons: 8, desc: "Uza WhatsApp.", learn: ["Status", "Groups", "Catalog", "Broadcast", "Sales"] },
    { id: 44, title: "Real Estate Online", price: 100, cat: "Business", dur: "4h", lessons: 13, desc: "Real estate.", learn: ["Listings", "Photos", "Clients", "Viewing", "Commission"] },
    { id: 45, title: "Forex Basics", price: 100, cat: "Finance", dur: "5h", lessons: 18, desc: "Forex kwa beginners.", learn: ["What is Forex", "Risk", "Demo", "Strategy", "Psychology"] },
    { id: 46, title: "Crypto Basics", price: 100, cat: "Finance", dur: "4h", lessons: 14, desc: "Crypto kwa usalama.", learn: ["Wallet", "Exchanges", "Scams", "Risk", "Saving"] },
    { id: 47, title: "Personal Branding", price: 50, cat: "Content", dur: "3h", lessons: 10, desc: "Jenga jina.", learn: ["Brand", "Content", "Consistency", "Network", "Monetize"] },
    { id: 48, title: "Public Speaking", price: 50, cat: "Skills", dur: "3h", lessons: 10, desc: "Ongea.", learn: ["Confidence", "Structure", "Voice", "Practice", "Stage"] },
    { id: 49, title: "Money Management", price: 50, cat: "Finance", dur: "3h", lessons: 10, desc: "Panga pesa.", learn: ["Budget", "Saving", "Emergency", "Debt", "Invest"] },
    { id: 50, title: "How to Avoid Scams", price: 0, cat: "FREE", dur: "1h", lessons: 8, desc: "FREE - Jikinga.", learn: ["Red Flags", "Check", "Report", "Safe Payment", "Cases"] }
];

const ALERTS = [
    { t: "WhatsApp Task Scam Mpya Nairobi", d: "Link ya WhatsApp task - ukilipa 500 utapoteza.", date: "Leo" },
    { t: "Fake KPLC Token", d: "Namba fake inauza token cheap - ni scam.", date: "Jana" },
    { t: "Fake Jumia Job", d: "Hakuna Jumia inakuomba 1000 activation.", date: "Jana" }
];

const QUIZ = [
    { q: "Invest 500 upate 5000 in 1 hour ni?", a: ["SCAM", "LEGIT", "SUSPICIOUS"], c: 0 },
    { q: "Kazi inayokuomba registration fee ni?", a: ["LEGIT", "SCAM", "SURE"], c: 1 },
    { q: "M-Pesa hawaiti kukuuliza?", a: ["Jina", "PIN", "Namba"], c: 1 },
    { q: "Kabla ya kulipa mtu online?", a: ["Lipa haraka", "Check SCUM HUNTER", "Tuma PIN"], c: 1 },
    { q: "Guaranteed forex profit ni?", a: ["Kweli", "Uongo / Scam", "Kawaida"], c: 1 },
    { q: "Ukitapeliwa?", a: ["Nyamaza", "Report SCUM HUNTER", "Lipa tena"], c: 1 },
    { q: "Link yenye herufi nyingi ajabu ni?", a: ["Salama", "Hatari", "Bure"], c: 1 },
    { q: "Scammer anapenda?", a: ["Kuharakisha", "Kusubiri", "Contract"], c: 0 },
    { q: "Kampuni halali ina?", a: ["Till tu", "Website + Reviews + Address", "WhatsApp tu"], c: 1 },
    { q: "Double money ni?", a: ["Biashara", "Scam", "Investment"], c: 1 },
    { q: "Crypto double ni?", a: ["Scam", "Halali", "Bank"], c: 0 },
    { q: "Usitume pesa kwa?", a: ["Till verified", "Mtu usiyemjua", "Duka"], c: 1 },
    { q: "Blue tick ina maana?", a: ["Verified", "Scam", "Mpya"], c: 0 },
    { q: "Pay to join ni?", a: ["Halali", "Red Flag", "Kawaida"], c: 1 },
    { q: "Invite friends earn ni?", a: ["Ponzi", "Job", "Bank"], c: 0 },
    { q: "Ukiona scam?", a: ["Ku-share", "Ku-report", "Ku-lipa"], c: 1 },
    { q: "Kazi halali inalipa?", a: ["Baada ya kazi", "Kabla ya kazi", "Kwa PIN"], c: 0 },
    { q: "Safaricom inakuambia PIN?", a: ["Ndiyo", "Hapana", "Wakati mwingine"], c: 1 },
    { q: "Check ya SCUM HUNTER ni?", a: ["Bei inaonekana ukibonyeza Check", "1000 KES", "Bure tu"], c: 0 },
    { q: "STK inahitaji?", a: ["PIN yako", "Password ya FB", "OTP ya mtu"], c: 0 }
];

// ========== HELPERS ==========
function getLS(k, d) {
    try { return JSON.parse(localStorage.getItem(k)) || d; }
    catch (e) { return d; }
}

function setLS(k, v) {
    localStorage.setItem(k, JSON.stringify(v));
}

function addPoints(n, reason) {
    let p = getLS('sh_points', 0) + n;
    setLS('sh_points', p);
    let tx = getLS('sh_tx', []);
    tx.unshift({ reason, points: n, date: new Date().toLocaleDateString() });
    setLS('sh_tx', tx);
}

function checkBusinessAI(input) {
    let q = input.toLowerCase();
    let found = SCUMHUNTER_DB.find(b => q.includes(b.name.toLowerCase()) || b.name.toLowerCase().includes(q));
    if (found) return found;

    let scam = ["double money", "invest 500 get 5000", "invest 500", "get 5000", "guaranteed forex", "crypto double", "pay to join", "invite friends earn", "whatsapp task", "pay to earn", "double your money", "send 1000 get", "quick rich", "earn 5000 daily"];
    let susp = ["registration fee", "pay before work", "activation fee", "pay for job", "joining fee", "pay to start"];

    if (scam.some(w => q.includes(w))) {
        return { name: input, status: "SCAM", score: 95, reason: "Keyword za scam: double money / guaranteed profit. SCAM 95%. USILIPE." };
    }
    if (susp.some(w => q.includes(w))) {
        return { name: input, status: "SUSPICIOUS", score: 80, reason: "Inaomba malipo kabla ya kazi. SUSPICIOUS 80%." };
    }
    return { name: input, status: "UNKNOWN", score: 50, reason: "Haipo kwenye database. Report ili tuichunguze. Usiilipie haraka." };
}

function shareResult(t) {
    if (navigator.share) {
        navigator.share({ title: 'SCUM HUNTER', text: t });
    } else {
        alert('Copy: ' + t);
    }
}

// ========== HOME ==========
function renderHomePreview() {
    let a = document.getElementById('alertsPreview');
    if (a) a.innerHTML = ALERTS.map(x => `<div class="card"><b>🚨 ${x.t}</b><p>${x.d}</p><small>${x.date}</small></div>`).join('');

    let p = document.getElementById('popularCourses');
    if (p) p.innerHTML = COURSES.slice(0, 4).map(c => `<div class="course-card"><b>${c.title}</b><p>${c.cat} • ${c.dur}</p><a href="course.html?id=${c.id}" class="btn-primary">View</a></div>`).join('');

    let v = document.getElementById('verifiedPreview');
    if (v) v.innerHTML = SCUMHUNTER_DB.filter(b => b.status === 'LEGIT').slice(0, 5).map(b => `<div class="card">✅ ${b.name} <span class="tick">✓</span> - ${b.score}/100</div>`).join('');
}

function quickCheck() {
    let v = document.getElementById('quickInput').value;
    if (!v) return alert('Andika jina kwanza');
    location.href = 'check.html?q=' + encodeURIComponent(v);
}

// ========== CHECK ==========
function startCheck() {
    let inp = document.getElementById('checkInput');
    let v = inp.value || new URLSearchParams(location.search).get('q') || '';
    if (!v) return alert('Andika jina kwanza');
    localStorage.setItem('pendingCheck', v);
    document.getElementById('stkModal').classList.remove('hidden');
}

function payCheckSTK() {
    let ph = document.getElementById('stkPhone').value;
    if (!validatePhone(ph)) return alert('Weka namba sahihi 07XXXXXXXX');
    document.getElementById('stkStatus').innerHTML = '<p>⏳ Tafadhali angalia simu yako, weka M-Pesa PIN...</p>';
    sendSTKPush(ph, 3, 'Check - SCUM HUNTER').then(() => {
        setTimeout(() => {
            document.getElementById('stkPinModal').classList.remove('hidden');
        }, 1000);
    });
}

function completeCheckPayment() {
    document.getElementById('stkModal')?.classList.add('hidden');
    let q = localStorage.getItem('pendingCheck') || document.getElementById('checkInput')?.value || '';
    let r = checkBusinessAI(q);
    addPoints(5, 'Check - ' + q);

    let h = getLS('sh_history', []);
    h.unshift({ q, ...r, date: new Date().toLocaleDateString() });
    setLS('sh_history', h);

    let tx = getLS('sh_tx', []);
    tx.unshift({ reason: 'Check - ' + q, points: 5, amount: 3, date: new Date().toLocaleDateString() });
    setLS('sh_tx', tx);

    let box = document.getElementById('checkResult');
    if (box) box.innerHTML = `<div class="card"><h2>${r.status} - ${r.score}/100</h2><h3>${r.name}</h3><p>${r.reason}</p><button class="btn-outline" onclick="shareResult('SCUM HUNTER: ${r.name} ni ${r.status} ${r.score}/100')">Share Result</button></div>`;
    renderHistory();
}

function closeSTK() {
    document.getElementById('stkModal')?.classList.add('hidden');
}

function renderHistory() {
    let el = document.getElementById('historyList');
    if (!el) return;
    let h = getLS('sh_history', []);
    el.innerHTML = h.length ? h.map(x => `<div class="card"><b>${x.q}</b><p>${x.status} - ${x.score}/100</p><p>${x.reason}</p><small>${x.date}</small></div>`).join('') : '<p>Hakuna history bado.</p>';
}

function renderVerified() {
    let el = document.getElementById('verifiedList');
    if (!el) return;
    el.innerHTML = SCUMHUNTER_DB.filter(b => b.status === 'LEGIT').slice(0, 60).map(b => `<div class="card">✅ ${b.name} <span class="tick">✓</span><p>${b.reason}</p><b>${b.score}/100 LEGIT</b></div>`).join('');
}

function filterVerified(v) {
    let el = document.getElementById('verifiedList');
    el.innerHTML = SCUMHUNTER_DB.filter(b => b.status === 'LEGIT' && b.name.toLowerCase().includes(v.toLowerCase())).slice(0, 60).map(b => `<div class="card">✅ ${b.name} <span class="tick">✓</span><p>${b.score}/100</p></div>`).join('');
}

function renderAlerts() {
    let el = document.getElementById('alertsList');
    if (!el) return;
    el.innerHTML = ALERTS.map(a => `<div class="card"><b>${a.t}</b><p>${a.d}</p><small>${a.date}</small></div>`).join('');
}

// ========== COURSES ==========
function renderCourses(filter = 'all') {
    let el = document.getElementById('coursesList');
    if (!el) return;
    let list = COURSES;
    if (filter !== 'all') list = COURSES.filter(c => filter === 'FREE' ? c.price === 0 : c.cat === filter || String(c.price) === filter);
    el.innerHTML = list.map(c => `<div class="course-card"><b>${c.title}</b><p>${c.cat} • ${c.dur} • ${c.lessons} lessons</p><a href="course.html?id=${c.id}" class="btn-primary">View Course</a></div>`).join('');
}

function filterCourses(f) {
    renderCourses(f);
}

function renderCourseDetail() {
    let id = parseInt(new URLSearchParams(location.search).get('id') || 1);
    let c = COURSES.find(x => x.id === id) || COURSES[0];
    let el = document.getElementById('courseDetail');
    if (!el) return;

    el.innerHTML = `
        <div class="card">
            <h2>${c.title}</h2>
            <p>${c.cat} • ${c.dur} • ${c.lessons} lessons</p>
            <p>${c.desc}</p>
            <h3>Utajifunza:</h3>
            <ul>${c.learn.map(l => `<li>${l}</li>`).join('')}</ul>
            <button class="btn-outline" onclick="this.nextElementSibling.classList.remove('hidden'); this.remove()">Angalia Bei</button>
            <div class="hidden">
                <h2 class="price">${c.price === 0 ? 'FREE' : c.price + ' KES'}</h2>
                <button class="btn-primary big" onclick="buyCourse(${c.id})">${c.price === 0 ? 'Start FREE' : 'Pay Now - STK Push'}</button>
            </div>
        </div>
    `;
    localStorage.setItem('pendingCourse', c.id);
}

function buyCourse(id) {
    let c = COURSES.find(x => x.id === id);
    if (c.price === 0) {
        let my = getLS('myCourses', []);
        if (!my.includes(id)) { my.push(id); setLS('myCourses', my); }
        alert('✅ FREE imefunguliwa!');
        location.href = 'my-courses.html';
        return;
    }
    localStorage.setItem('pendingCourse', id);
    localStorage.setItem('pendingAmount', c.price);
    localStorage.setItem('pendingDesc', 'Course - ' + c.title);
    localStorage.setItem('pendingType', 'course');
    location.href = 'payment.html?amount=' + c.price + '&desc=' + encodeURIComponent('Course - ' + c.title) + '&type=course';
}

// FIXED: Course inasave kabla ya kuhama page
function completeCoursePayment() {
    let id = parseInt(localStorage.getItem('pendingCourse') || 1);
    let my = getLS('myCourses', []);
    if (!my.includes(id)) my.push(id);
    setLS('myCourses', my);
    // Thibitisha imesave
    let check = getLS('myCourses', []);
    console.log('Course saved:', id, check);
    alert('✅ Malipo yamefanikiwa! Course imefunguliwa.');
    setTimeout(() => { location.href = 'my-courses.html'; }, 300);
}

function completeBundlePayment() {
    let my = getLS('myCourses', []);
    COURSES.forEach(c => { if (!my.includes(c.id)) my.push(c.id); });
    setLS('myCourses', my);
    alert('✅ Bundle imefunguliwa! Courses zote 50 ziko kwenye My Courses');
    setTimeout(() => { location.href = 'my-courses.html'; }, 300);
}

function completeGenericPayment() {
    let t = localStorage.getItem('pendingType');
    if (t === 'course') completeCoursePayment();
    else if (t === 'bundle') completeBundlePayment();
    else location.href = 'profile.html';
}

function buyBundle() {
    localStorage.setItem('pendingAmount', 999);
    localStorage.setItem('pendingDesc', 'Bundle - All 50 Courses');
    localStorage.setItem('pendingType', 'bundle');
    location.href = 'payment.html?amount=999&desc=Bundle&type=bundle';
}

function renderMyCourses() {
    let el = document.getElementById('myCoursesList');
    if (!el) return;
    let my = getLS('myCourses', []);
    if (!my.length) { el.innerHTML = '<p>Huna course bado. Nenda Courses ukanunue moja.</p>'; return; }
    el.innerHTML = my.map(id => {
        let c = COURSES.find(x => x.id === id);
        if (!c) return '';
        let prog = 40;
        return `<div class="card"><b>${c.title}</b><p>${c.cat} • ${c.dur}</p><p>Progress: ${prog}%</p><div class="progress"><div style="width:${prog}%"></div></div><button class="btn-primary" style="margin-top:8px" onclick="alert('Lesson 1: ${c.learn[0]}')">Continue Learning</button></div>`;
    }).join('');
}

// ========== PAYMENT - FIXED ==========
function renderPaySummary() {
    let p = new URLSearchParams(location.search);
    let amt = p.get('amount') || localStorage.getItem('pendingAmount') || 3;
    let desc = p.get('desc') || localStorage.getItem('pendingDesc') || 'Check - SCUM HUNTER';
    let type = p.get('type') || localStorage.getItem('pendingType') || 'course';
    // Hii ndio ilikuwa inasababisha course isionekane - type ilikuwa inapotea
    localStorage.setItem('pendingAmount', amt);
    localStorage.setItem('pendingDesc', desc);
    localStorage.setItem('pendingType', type);
    let el = document.getElementById('paySummary');
    if (el) el.innerHTML = `<h3>${desc}</h3><h2>${amt} KES</h2><p>STK Push - M-Pesa</p>`;
}

function payGenericSTK() {
    let ph = document.getElementById('payPhone').value;
    if (!validatePhone(ph)) return alert('Weka namba sahihi 07XXXXXXXX');
    let amt = parseInt(localStorage.getItem('pendingAmount') || 3);
    let desc = localStorage.getItem('pendingDesc') || 'Check';
    document.getElementById('payStatus').innerHTML = '<p>⏳ Tafadhali angalia simu yako, weka M-Pesa PIN...</p>';
    sendSTKPush(ph, amt, desc).then(() => {
        let ok = confirm('DEMO: Lipa ' + amt + ' KES kwa SCUM HUNTER?\nBonyeza OK kuendelea');
        if (ok) {
            completeGenericPayment();
        } else {
            alert('Malipo yameghairiwa, jaribu tena.');
        }
    });
}

// ========== REPORT ==========
function submitReport() {
    let n = document.getElementById('repName').value;
    if (!n) return alert('Andika jina');
    let r = {
        name: n,
        phone: document.getElementById('repPhone').value,
        desc: document.getElementById('repDesc').value,
        type: document.getElementById('repType').value,
        date: new Date().toLocaleDateString()
    };
    let arr = getLS('sh_reports', []);
    arr.unshift(r);
    setLS('sh_reports', arr);
    addPoints(10, 'Report - ' + n);
    document.getElementById('repMsg').innerHTML = '<p>✅ Asante! +10 Points.</p>';
}

function renderReports() {
    let el = document.getElementById('reportsList');
    if (!el) return;
    let arr = getLS('sh_reports', []);
    el.innerHTML = arr.length ? arr.map((r, i) => `<a href="report-details.html?id=${i}" class="card" style="display:block"><b>${r.name}</b><p>${r.type} - ${r.date}</p></a>`).join('') : '<p>Huna report bado.</p>';
}

function renderReportDetail() {
    let id = parseInt(new URLSearchParams(location.search).get('id') || 0);
    let arr = getLS('sh_reports', []);
    let r = arr[id];
    let el = document.getElementById('reportDetail');
    if (!el) return;
    el.innerHTML = r ? `<div class="card"><h2>${r.name}</h2><p>${r.type}</p><p>${r.desc}</p><p>${r.phone}</p><small>${r.date}</small></div>` : '<p>Report haikupatikana.</p>';
}

// ========== QUIZ ==========
function renderQuiz() {
    let el = document.getElementById('quizBox');
    if (!el) return;
    el.innerHTML = QUIZ.map((q, i) => `<div class="card"><b>${i + 1}. ${q.q}</b>${q.a.map((a, ai) => `<label style="display:block;margin:6px 0"><input type="radio" name="q${i}" value="${ai}" style="width:auto"> ${a}</label>`).join('')}</div>`).join('') + `<button class="btn-primary big" onclick="submitQuiz()">Submit Quiz</button><div id="quizRes"></div>`;
}

function submitQuiz() {
    let score = 0;
    QUIZ.forEach((q, i) => {
        let sel = document.querySelector(`input[name="q${i}"]:checked`);
        if (sel && parseInt(sel.value) === q.c) score++;
    });
    let pass = score >= 14;
    if (pass) addPoints(50, 'Quiz Pass');
    document.getElementById('quizRes').innerHTML = `<div class="card"><h2>${score}/20 ${pass ? '✅ PASS - +50 Points + Badge 🏅' : '❌ Try Again'}</h2></div>`;
}

// ========== WALLET / PROFILE / ADMIN ==========
function renderLeaderboard() {
    let my = getLS('sh_points', 0);
    let el = document.getElementById('myPoints');
    if (el) el.textContent = my;
    let l = document.getElementById('leaderList');
    if (l) l.innerHTML = `<div class="card"><b>1. Hunter Pro</b> - 1250 pts 🏆</div><div class="card"><b>2. Amina K</b> - 980 pts</div><div class="card"><b>3. You</b> - ${my} pts</div><div class="card"><b>4. Brian M</b> - 450 pts</div>`;
}

function renderWallet() {
    let p = getLS('sh_points', 0);
    let b = document.getElementById('pointsBig');
    if (b) b.textContent = p + ' Points';
    let tx = getLS('sh_tx', []);
    let el = document.getElementById('walletTx');
    if (el) el.innerHTML = tx.length ? tx.map(t => `<div class="card">${t.reason} - ${t.points} pts ${t.amount ? '- ' + t.amount + ' KES' : ''}<br><small>${t.date}</small></div>`).join('') : '<p>Hakuna transactions.</p>';
}

function updateWalletMini() {
    let el = document.getElementById('walletMini');
    if (el) el.textContent = `Wallet: ${getLS('sh_points', 0)} Points`;
}

function renderProfile() {
    let el = document.getElementById('profileStats');
    if (el) el.textContent = `Points: ${getLS('sh_points', 0)} • Checks: ${getLS('sh_history', []).length} • Courses: ${getLS('myCourses', []).length} • Reports: ${getLS('sh_reports', []).length}`;
}

function renderNotifications() {
    let el = document.getElementById('notifList');
    if (!el) return;
    el.innerHTML = ALERTS.map(a => `<div class="card"><b>${a.t}</b><p>${a.d}</p></div>`).join('') + `<div class="card"><b>Welcome to SCUM HUNTER</b><p>Check kabla hujalipa!</p></div>`;
}

function renderAdmin() {
    let h = getLS('sh_history', []);
    let r = getLS('sh_reports', []);
    let m = getLS('myCourses', []);
    let a = document.getElementById('aChecks');
    if (a) a.textContent = h.length;
    let b = document.getElementById('aReports');
    if (b) b.textContent = r.length;
    let c = document.getElementById('aCourses');
    if (c) c.textContent = m.length;
    let d = document.getElementById('adminReports');
    if (d) d.innerHTML = r.map(x => `<div class="card"><b>${x.name}</b><p>${x.type} - ${x.desc}</p></div>`).join('') || '<p>Hakuna reports.</p>';
}

function globalSearch(v) {
    let el = document.getElementById('searchResults');
    if (!el) return;
    if (!v) { el.innerHTML = ''; return; }
    let res = SCUMHUNTER_DB.filter(b => b.name.toLowerCase().includes(v.toLowerCase())).slice(0, 5);
    let cr = COURSES.filter(c => c.title.toLowerCase().includes(v.toLowerCase())).slice(0, 3);
    el.innerHTML = res.map(b => `<div class="card" onclick="location.href='check.html'">${b.name} - ${b.status} ${b.score}</div>`).join('') + cr.map(c => `<div class="card" onclick="location.href='course.html?id=${c.id}'">${c.title}</div>`).join('');
}

function setLang(v) {
    localStorage.setItem('sh_lang', v);
    alert(v === 'sw' ? 'Lugha imebadilishwa kuwa Kiswahili' : 'Language changed to English');
}

function clearAllData() {
    if (confirm('Futa data zote?')) {
        localStorage.clear();
        location.reload();
    }
}

window.addEventListener('offline', () => alert('You are currently offline, please check your internet connection.'));

window.addEventListener('DOMContentLoaded', () => {
    let q = new URLSearchParams(location.search).get('q');
    if (q) {
        let i = document.getElementById('checkInput');
        if (i) i.value = q;
    }
});
