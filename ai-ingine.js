const AI_ENGINE = {
  scamDatabase: {
    moneyTaking: [
      { k: "m-pesa pin", w: 50, why: "RED FLAG: Site inaomba M-PESA PIN - Hakuna kampuni halali inayoomba PIN" },
      { k: "enter pin", w: 50, why: "RED FLAG: Inaomba PIN - phishing" },
      { k: "otp", w: 40, why: "RED FLAG: Inaomba OTP - OTP ni ya kuiba account yako" },
      { k: "deposit", w: 35, why: "RED FLAG: Inaomba DEPOSIT kabla hujapata bidhaa" },
      { k: "activation fee", w: 45, why: "RED FLAG: Activation fee - kazi halali haina activation" },
      { k: "registration fee", w: 45, why: "RED FLAG: Registration fee - kazi halali haina fee" },
      { k: "pay to join", w: 45, why: "RED FLAG: Pay to join - unalipia kujiunga, sio bidhaa" },
      { k: "pay before", w: 35, why: "RED FLAG: Lipa kabla hujapata kitu" },
      { k: "send money", w: 35, why: "RED FLAG: Inakuambia utume pesa kwa namba" },
      { k: "invest", w: 25, why: "Site inahusu uwekezaji - angalia ahadi" },
      { k: "double your money", w: 50, why: "RED FLAG: Double money - pesa haijiongezi" },
      { k: "guaranteed profit", w: 45, why: "RED FLAG: Guaranteed profit - hakuna biashara yenye uhakika" },
      { k: "earn daily", w: 35, why: "RED FLAG: Earn daily bila kazi - uongo" },
      { k: "invite friends", w: 30, why: "RED FLAG: Invite friends earn - Ponzi, pesa inatoka kwa watu wapya" },
      { k: "whatsapp task", w: 45, why: "RED FLAG: WhatsApp task - scam maarufu" },
      { k: "crypto double", w: 50, why: "RED FLAG: Crypto double - scam" },
      { k: "forex guaranteed", w: 45, why: "RED FLAG: Forex guaranteed - hakuna guarantee" },
      { k: "quick rich", w: 35, why: "RED FLAG: Quick rich - lugha ya scammers" },
      { k: "free money", w: 40, why: "RED FLAG: Free money - hakuna pesa bure" },
      { k: "win big", w: 30, why: "RED FLAG: Win big - lottery scam" },
      { k: "claim your prize", w: 40, why: "RED FLAG: Claim prize - hujashinda chochote, wanakutisha pesa" },
      { k: "you have won", w: 40, why: "RED FLAG: You have won - hujashiriki chochote" },
      { k: "limited offer", w: 15, why: "Inakuharakisha - limited offer ili usifikirie" },
      { k: "hurry", w: 15, why: "Inakuharakisha kulipa" },
      { k: "pay now", w: 20, why: "Ina button ya PAY NOW - angalia unalipia nini" },
      { k: "checkout", w: 15, why: "Ina checkout - angalia kama kuna bidhaa halisi" },
      { k: "no refund", w: 30, why: "RED FLAG: No refund - kampuni halali ina refund policy" },
      { k: "no refunds", w: 30, why: "RED FLAG: No refunds" }
    ],
    phishing: [
      { k: "login", w: 10, why: "Site ina login - angalia kama ni login halisi" },
      { k: "verify your account", w: 35, why: "RED FLAG: Verify account - phishing inakuambia u-verify ili uibe password" },
      { k: "update your account", w: 30, why: "RED FLAG: Update account - phishing" },
      { k: "suspended", w: 30, why: "RED FLAG: Account suspended - inakutisha uingie haraka" },
      { k: "click here to verify", w: 35, why: "RED FLAG: Click to verify - link ya phishing" }
    ],
    fakeBrand: [
      { k: "safaricom", official: ["safaricom.co.ke", "safaricom.com"] },
      { k: "jumia", official: ["jumia.co.ke", "jumia.com"] },
      { k: "kcb", official: ["kcb.co.ke"] },
      { k: "equity", official: ["equitybank.co.ke"] },
      { k: "airtel", official: ["airtelkenya.com"] },
      { k: "kplc", official: ["kplc.co.ke"] },
      { k: "mpesa", official: ["safaricom.co.ke", "mpesa.co.ke"] },
      { k: "bolt", official: ["bolt.eu"] },
      { k: "glovo", official: ["glovoapp.com"] },
      { k: "naivas", official: ["naivas.co.ke"] },
      { k: "carrefour", official: ["carrefour.ke"] }
    ],
    legit: [
      { k: "safaricom", score: -40 },
      { k: "jumia", score: -35 },
      { k: "kcb", score: -38 },
      { k: "equity", score: -38 },
      { k: "airtel", score: -35 },
      { k: "kplc", score: -38 },
      { k: "upwork", score: -35 },
      { k: "fiverr", score: -34 },
      { k: "amazon", score: -38 },
      { k: "bolt", score: -34 },
      { k: "glovo", score: -33 },
      { k: "naivas", score: -35 }
    ]
  },
  openAndAnalyseLink: async function(rawUrl) {
    let url = rawUrl.trim();
    if (!url.startsWith("http")) url = "https://" + url;
    let result = { opened: false, content: "", error: "" };
    let proxies = ["https://api.allorigins.win/raw?url=" + encodeURIComponent(url), "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(url)];
    for (let p of proxies) {
      try {
        let res = await fetch(p, { signal: AbortSignal.timeout(8000) });
        if (res.ok) {
          let text = await res.text();
          if (text && text.length > 200) { result.opened = true; result.content = text.toLowerCase(); break; }
        }
      } catch (e) { result.error = e.message; }
    }
    return result;
  },
  analyseSiteContent: function(content, url) {
    let flags = [];
    let danger = 0;
    let q = content.toLowerCase();
    let domain = url.replace("https://", "").replace("http://", "").replace("www.", "").split("/")[0];
    this.scamDatabase.moneyTaking.forEach(function(p) {
      if (q.includes(p.k)) { danger += p.w; flags.push("MONEY: " + p.why + " (imepatikana ndani ya site: " + p.k + ")"); }
    });
    this.scamDatabase.phishing.forEach(function(p) {
      if (q.includes(p.k)) { danger += p.w; flags.push("PHISHING: " + p.why); }
    });
    if (!q.includes("contact") && !q.includes("about") && !q.includes("address") && !q.includes("phone")) {
      danger += 20; flags.push("MISSING: Site haina Contact / About / Address / Phone - kampuni halali ina anwani wazi");
    }
    if (!q.includes("refund") && !q.includes("terms") && !q.includes("privacy")) {
      danger += 15; flags.push("MISSING: Site haina Refund Policy / Terms / Privacy - kampuni halali ina hizo");
    }
    if (q.includes("07") && q.includes("send")) {
      danger += 25; flags.push("MONEY: Site inakuambia utume pesa kwa namba ya simu 07... - kampuni halali hutumia Till yenye jina la kampuni");
    }
    let hasPay = q.includes("pay") || q.includes("checkout") || q.includes("deposit");
    let hasProduct = q.includes("product") || q.includes("shop") || q.includes("buy") || q.includes("cart") || q.includes("price");
    if (hasPay && !hasProduct) {
      danger += 25; flags.push("MISSING PRODUCT: Site ina button ya PAY / CHECKOUT lakini haina bidhaa halisi - unalipia nini?");
    }
    if (domain.endsWith(".xyz") || domain.endsWith(".top") || domain.endsWith(".click") || domain.endsWith(".site") || domain.endsWith(".online")) {
      danger += 30; flags.push("DOMAIN: Domain ni ." + domain.split(".").pop() + " - cheap domain, scammers wanatengeneza site kwa 100 KES, wanatisha pesa, wanafuta wiki 1");
    }
    if ((domain.match(/-/g) || []).length >= 2) { danger += 15; flags.push("DOMAIN: Dash nyingi kwenye domain - inajifanya ni brand kubwa"); }
    if (url.startsWith("http://")) { danger += 20; flags.push("SECURITY: Haina HTTPS - taarifa zako za M-Pesa haziko salama"); }
    if (url.includes("bit.ly") || url.includes("tinyurl")) { danger += 30; flags.push("LINK: Link fupi iliyofichwa - inaficha wapi pesa yako itaenda"); }
    this.scamDatabase.fakeBrand.forEach(function(b) {
      if (domain.includes(b.k)) {
        let isOfficial = b.official.some(function(d) { return domain === d || domain.endsWith("." + d); });
        if (!isOfficial) { danger += 50; flags.push("FAKE BRAND: Inatumia jina " + b.k + " lakini domain " + domain + " sio rasmi. Rasmi ni: " + b.official.join(" / ") + ". Inajifanya ni kampuni kubwa ili ukutishe pesa"); }
        else { danger -= 40; flags.push("OFFICIAL: Domain ni rasmi ya " + b.k); }
      }
    });
    this.scamDatabase.legit.forEach(function(l) { if (domain.includes(l.k) || q.includes(l.k)) danger += l.score; });
    return { danger: danger, flags: flags, domain: domain };
  },
  check: async function(input) {
    let raw = input.trim();
    let q = raw.toLowerCase().trim();
    let isLink = q.includes("http") || q.includes("www.") || q.includes(".com") || q.includes(".ke") || q.includes(".xyz") || q.includes(".top") || q.includes("bit.ly") || q.includes("/");
    let isPhone = /^07\d{8}$/.test(q) || /^\+254/.test(q);
    if (isPhone) {
      let reports = JSON.parse(localStorage.getItem('sh_reports') || '[]');
      let reported = reports.find(function(r) { return r.phone && r.phone === q; });
      if (reported) {
        return { name: raw, status: "SCAM", score: 94, reason: "AI Analysis:\n1. Namba hii imereportiwa kama " + reported.type + "\n2. " + (reported.desc || "") + "\n\nVerdict: SCAM - Namba inayotisha pesa + imereportiwa = SCAM.", ai: true, opened: false };
      }
      return { name: raw, status: "SUSPICIOUS", score: 74, reason: "AI Analysis:\n1. Hii ni namba ya mtu binafsi, sio Till / Paybill\n2. Ukimtumia pesa, M-Pesa itaonyesha JINA LA MTU, sio kampuni\n3. Huwezi kupata refund kutoka kwa mtu\n\nVerdict: SUSPICIOUS 74% - Mwambie akupe Till yenye jina la kampuni. Akikataa, ni SCAM.", ai: true, opened: false };
    }
    if (isLink) {
      let opened = await this.openAndAnalyseLink(raw);
      let url = raw.startsWith("http") ? raw : "https://" + raw;
      if (opened.opened) {
        let analysis = this.analyseSiteContent(opened.content, url);
        let danger = analysis.danger;
        let score = Math.max(5, Math.min(98, 50 + danger));
        if (danger >= 40) {
          return { name: raw, status: "SCAM", score: score, reason: "AI IMEFUNGUA LINK NA KUCHAMBUA SITE:\nAI imefungua site yenyewe\n\nRED FLAGS " + analysis.flags.length + " ZIMEPATIKANA:\n" + analysis.flags.map(function(f, i) { return (i + 1) + ". " + f; }).join("\n") + "\n\nAI FINAL: Hii site imeundwa KUTISHA PESA. USILIPE, USIWEKE PIN.", ai: true, opened: true, flags: analysis.flags };
        }
        if (danger >= 10) {
          return { name: raw, status: "SUSPICIOUS", score: score, reason: "AI IMEFUNGUA LINK NA KUCHAMBUA SITE:\nAI imefungua site\n\nRED FLAGS " + analysis.flags.length + ":\n" + analysis.flags.map(function(f, i) { return (i + 1) + ". " + f; }).join("\n") + "\n\nAI FINAL: SUSPICIOUS - Kabla hujalipa, uliza Till, shop, bidhaa. Kama hawana, USILIPE.", ai: true, opened: true, flags: analysis.flags };
        }
        return { name: raw, status: "LEGIT", score: 92, reason: "AI IMEFUNGUA LINK NA KUCHAMBUA SITE:\nAI imefungua site\nHakuna red flag kubwa\nIna HTTPS, ina Contact, ina Refund, haina kuomba PIN\n\nAI FINAL: Site inaonekana safi. Bado lipa kwa STK Push kwa Till, sio namba ya mtu.", ai: true, opened: true, flags: [] };
      } else {
        let analysis = this.analyseSiteContent("", url);
        let danger = analysis.danger;
        let score = Math.max(5, Math.min(97, 50 + danger));
        if (danger >= 40) {
          return { name: raw, status: "SCAM", score: score, reason: "AI IMEJARIBU KUFUNGUA LINK (site imezuia kufunguliwa - yenyewe ni red flag):\n\nRED FLAGS KUTOKA KWA URL:\n" + analysis.flags.map(function(f, i) { return (i + 1) + ". " + f; }).join("\n") + "\n\nAI FINAL: Site inayozuia AI kuifungua + ina red flags = SCAM. USILIPE.", ai: true, opened: false, flags: analysis.flags };
        }
        if (danger >= 10) {
          return { name: raw, status: "SUSPICIOUS", score: score, reason: "AI IMEJARIBU KUFUNGUA LINK lakini site haikufunguka (inaweza kuwa imezima au inazuia):\n\nRED FLAGS:\n" + analysis.flags.map(function(f, i) { return (i + 1) + ". " + f; }).join("\n") + "\n\nAI FINAL: SUSPICIOUS - Usilipe kabla hujathibitisha kwa njia nyingine.", ai: true, opened: false, flags: analysis.flags };
        }
        return { name: raw, status: "LEGIT", score: 88, reason: "AI IMECHAM```js
A URL:\nHakuna red flag kubwa kwenye URL\nDomain inaonekana safi\n\nAI FINAL: Inaonekana safi, lakini site haikufunguka kwa AI - jaribu kuifungua mwenyewe na uangalie kama inaomba PIN / deposit.", ai: true, opened: false, flags: [] };
        }
      }
    }
    let analysis = this.analyseSiteContent(q, q);
    let danger = analysis.danger;
    let reports = JSON.parse(localStorage.getItem('sh_reports') || '[]');
    let found = reports.find(function(r) { return q.includes(r.name.toLowerCase()) || r.name.toLowerCase().includes(q); });
    if (found) {
      return { name: raw, status: "SCAM", score: 92, reason: "AI MONEY ANALYSIS: Biashara hii imereportiwa kwa kutisha pesa: " + found.type + " - " + (found.desc || "") + " | Verdict: SCAM.", ai: true, opened: false };
    }
    let score = Math.max(5, Math.min(97, 50 + danger));
    if (danger >= 30) {
      return { name: raw, status: "SCAM", score: score, reason: "AI MONEY ANALYSIS:\n" + analysis.flags.map(function(f, i) { return (i + 1) + ". " + f; }).join("\n") + "\n\nAI FINAL: SCAM - Biashara inatisha pesa bila bidhaa.", ai: true, opened: false };
    }
    if (danger >= 5) {
      return { name: raw, status: "SUSPICIOUS", score: score, reason: "AI MONEY ANALYSIS:\n" + (analysis.flags.length ? analysis.flags.map(function(f, i) { return (i + 1) + ". " + f; }).join("\n") : "1. Jina fupi, hakuna website, hakuna Till, hakuna shop inayojulikana") + "\n\nAI FINAL: SUSPICIOUS - Uliza: Bidhaa ni nini? Till ni nini? Shop iko wapi? Kama hakuna jibu, USILIPE.", ai: true, opened: false };
    }
    return { name: raw, status: "LEGIT", score: 90, reason: "AI MONEY ANALYSIS:\n1. Hakuna kuomba PIN / deposit\n2. Hakuna scam model\n3. Hakuna report\n\nAI FINAL: Inaonekana safi. Lipa kwa Till, sio namba ya mtu.", ai: true, opened: false };
  },
  learnFromReport: function(name, type) {
    let learned = JSON.parse(localStorage.getItem('ai_learned') || '[]');
    learned.push({ name: name.toLowerCase(), type: type, date: new Date().toISOString() });
    localStorage.setItem('ai_learned', JSON.stringify(learned));
  }
};
async function checkBusinessAI(input) { return await AI_ENGINE.check(input); }
