/* NS İlan — uygulama */
(() => {
  "use strict";

  // ------------------------------------------------------------ ikonlar
  const P = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const I = {
    home: P('<path d="M3.5 10.5 12 3.8l8.5 6.7V20a.8.8 0 0 1-.8.8H15v-6h-6v6H4.3a.8.8 0 0 1-.8-.8z"/>'),
    homeOn: P('<path d="M3.5 10.5 12 3.8l8.5 6.7V20a.8.8 0 0 1-.8.8H15v-6h-6v6H4.3a.8.8 0 0 1-.8-.8z" fill="currentColor"/>'),
    search: P('<circle cx="10.8" cy="10.8" r="6.8"/><path d="m20.5 20.5-4.9-4.9"/>'),
    searchOn: P('<circle cx="10.8" cy="10.8" r="6.8" stroke-width="2.6"/><path d="m20.5 20.5-4.9-4.9" stroke-width="2.6"/>'),
    news: P('<path d="M4 5.5h12.5v13A2 2 0 0 0 18.5 20.5H6a2 2 0 0 1-2-2z"/><path d="M16.5 9h3.5v9.5a2 2 0 0 1-2 2"/><path d="M7.5 9h5.5M7.5 12.5h5.5M7.5 16h3.5"/>'),
    newsOn: P('<path d="M4 5.5h12.5v13A2 2 0 0 0 18.5 20.5H6a2 2 0 0 1-2-2z" fill="currentColor"/><path d="M16.5 9h3.5v9.5a2 2 0 0 1-2 2"/><path d="M7.5 9h5.5M7.5 12.5h5.5M7.5 16h3.5" stroke="var(--bg)"/>'),
    pin: P('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'),
    pinOn: P('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" fill="currentColor"/><circle cx="12" cy="10" r="2.4" fill="var(--bg)" stroke="var(--bg)"/>'),
    user: P('<circle cx="12" cy="8.3" r="4"/><path d="M4.5 20.5c.9-3.8 3.9-5.8 7.5-5.8s6.6 2 7.5 5.8"/>'),
    userOn: P('<circle cx="12" cy="8.3" r="4" fill="currentColor"/><path d="M4.5 20.5c.9-3.8 3.9-5.8 7.5-5.8s6.6 2 7.5 5.8z" fill="currentColor"/>'),
    bell: P('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2H4.5z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>'),
    bookmark: P('<path d="M6 3.8h12v17l-6-4.6-6 4.6z"/>'),
    bookmarkOn: P('<path d="M6 3.8h12v17l-6-4.6-6 4.6z" fill="currentColor"/>'),
    heart: P('<path d="M12 20.3S3.5 15.2 3.5 9.1A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.5 2.5c0 6.1-8.5 11.2-8.5 11.2z"/>'),
    heartOn: P('<path d="M12 20.3S3.5 15.2 3.5 9.1A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.5 2.5c0 6.1-8.5 11.2-8.5 11.2z" fill="currentColor"/>'),
    send: P('<path d="M21 3.5 10.2 13.8"/><path d="M21 3.5 14.3 20.5l-4.1-6.7L3.5 9.7z"/>'),
    out: P('<path d="M7 17 17 7M8.5 7H17v8.5"/>'),
    plus: P('<path d="M12 5v14M5 12h14"/>'),
    x: P('<path d="M6 6l12 12M18 6 6 18"/>'),
    check: P('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 'stroke-width="3"'),
    down: P('<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>', 'stroke-width="2.4"'),
    grid: P('<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>'),
    moon: P('<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>'),
    phone: P('<rect x="6.5" y="2.8" width="11" height="18.4" rx="2.4"/><path d="M10.5 18h3"/>'),
    pulse: P('<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>'),
    clock: P('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    edit: P('<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>'),
    share: P('<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v7.5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V12a1 1 0 0 0-1-1h-1"/>'),
    verified: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l2.4 1.8 3-.2 1 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-1 2.8-3-.2L12 22.2l-2.4-1.8-3 .2-1-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7 1-2.8 3 .2z"/><path d="m8 12.2 2.7 2.6L16.2 9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    // kurum
    Belediye: P('<path d="M3.5 20.5h17M5 20.5v-8.5M19 20.5v-8.5M9 20.5v-5h6v5"/><path d="M4 12h16L12 5.5z"/><path d="M12 5.5V3"/>'),
    "Kamu Kurumu": P('<path d="M3.5 20.5h17M4.5 9h15L12 4z"/><path d="M6.5 9v9M10 9v9M14 9v9M17.5 9v9M4.5 18h15"/>'),
    "Üniversite": P('<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v5c1.6 1.4 3.6 2 5.5 2s3.9-.6 5.5-2v-5M21.5 9v5.5"/>'),
    "Sağlık": P('<path d="M9.3 3.8h5.4v5.5h5.5v5.4h-5.5v5.5H9.3v-5.5H3.8V9.3h5.5z"/>'),
    saglikOn: P('<path d="M9.3 3.8h5.4v5.5h5.5v5.4h-5.5v5.5H9.3v-5.5H3.8V9.3h5.5z" fill="currentColor"/>'),
    "Güvenlik": P('<path d="M12 3 4.5 5.8v5.6c0 4.6 3.1 8.1 7.5 9.6 4.4-1.5 7.5-5 7.5-9.6V5.8z"/><path d="m8.8 12 2.3 2.3 4.2-4.4"/>'),
    Kamu: P('<rect x="3.5" y="7" width="17" height="12.5" rx="2"/><path d="M9 7V5.3a1.3 1.3 0 0 1 1.3-1.3h3.4A1.3 1.3 0 0 1 15 5.3V7M3.5 12.5h17"/>'),
  };
  const KURUMLAR = ["Belediye", "Kamu Kurumu", "Üniversite", "Sağlık", "Güvenlik", "Kamu"];
  const KVAR = { Belediye: "belediye", "Kamu Kurumu": "kurum", "Üniversite": "uni", "Sağlık": "saglik", "Güvenlik": "guvenlik", Kamu: "kamu" };
  const kstyle = (k) => { const v = KVAR[k] || "kamu"; return `--kbg:var(--k-${v}-bg);--kc:var(--k-${v})`; };

  const ILLER = ["Adana","Adıyaman","Afyonkarahisar","Ağrı","Aksaray","Amasya","Ankara","Antalya","Ardahan","Artvin","Aydın","Balıkesir","Bartın","Batman","Bayburt","Bilecik","Bingöl","Bitlis","Bolu","Burdur","Bursa","Çanakkale","Çankırı","Çorum","Denizli","Diyarbakır","Düzce","Edirne","Elazığ","Erzincan","Erzurum","Eskişehir","Gaziantep","Giresun","Gümüşhane","Hakkari","Hatay","Iğdır","Isparta","İstanbul","İzmir","Kahramanmaraş","Karabük","Karaman","Kars","Kastamonu","Kayseri","Kilis","Kırıkkale","Kırklareli","Kırşehir","Kocaeli","Konya","Kütahya","Malatya","Manisa","Mardin","Mersin","Muğla","Muş","Nevşehir","Niğde","Ordu","Osmaniye","Rize","Sakarya","Samsun","Şanlıurfa","Siirt","Sinop","Şırnak","Sivas","Tekirdağ","Tokat","Trabzon","Tunceli","Uşak","Van","Yalova","Yozgat","Zonguldak"];
  const guvenliUrl = (u) => (/^https?:\/\/[^\s"'<>]+$/i.test(String(u || "").trim()) ? String(u).trim() : "#");
  const temizKayit = (k) => k && typeof k === "object" && /^[0-9a-f]{14}$/.test(k.id) && typeof k.baslik === "string" &&
    ({ ...k, url: guvenliUrl(k.url), foto: k.foto && guvenliUrl(k.foto) !== "#" ? k.foto : undefined,
       kurum: KVAR[k.kurum] ? k.kurum : "Kamu", il: ILLER.includes(k.il) ? k.il : null });

  // ------------------------------------------------------------ yardımcılar
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lower = (s) => String(s || "").replace(/I/g, "ı").replace(/İ/g, "i").toLocaleLowerCase("tr");
  const norm = (s) => lower(s).replace(/[çğıöşüâîû]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" }[c]));
  const upper = (s) => String(s || "").replace(/i/g, "İ").replace(/ı/g, "I").toLocaleUpperCase("tr");
  const kaynakHarf = (s) => { let x = String(s || "").replace(/^https?:\/\//, "").replace(/^www\./i, ""); if (/\.[a-z]{2,}/i.test(x) && !/\s/.test(x)) x = x.split(".")[0]; return initials(x); };
  const initials = (s) => { const w = String(s || "").trim().split(/\s+/).filter(Boolean); return (w.length > 1 ? w[0][0] + w[1][0] : (w[0] || "").slice(0, 2)).toLocaleUpperCase("tr"); };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("nsi." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("nsi." + k, JSON.stringify(v)); } catch { /* özel mod */ } },
  };
  const zaman = (k) => { const t = Date.parse(k.tarih || k.ilk || ""); return Number.isFinite(t) ? t : 0; };
  const sirala = (a, b) => (a.eski ? 1 : 0) - (b.eski ? 1 : 0) || zaman(b) - zaman(a);
  function once(t) {
    if (!t) return "";
    const s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 60) return "az önce";
    if (s < 3600) return `${Math.floor(s / 60)} dk önce`;
    if (s < 86400) return `${Math.floor(s / 3600)} saat önce`;
    const g = Math.floor(s / 86400);
    if (g < 7) return g === 1 ? "dün" : `${g} gün önce`;
    return new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
  }
  const zamanYazi = (k) => (k.eski ? "Tarih belirtilmemiş" : once(zaman(k)));
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }
  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h).toString(36); }

  // ------------------------------------------------------------ durum
  const S = {
    data: [], byId: new Map(), guncelleme: null, durum: null, yuklendi: false, hata: null,
    tab: "akis", il: null, chip: "hepsi", saglikChip: "hepsi", haberChip: "hepsi", yerelChip: "hepsi",
    yerelPersonel: store.get("yerelPersonel", false), q: "", ptab: "kayit",
    likes: new Set(store.get("likes", []).filter((x) => /^[0-9a-f]{14}$/.test(x))), saves: {},
    follow: store.get("follow", ["Sakarya"]), seen: store.get("seen", {}),
    prevVisit: store.get("lastVisit", 0), scroll: {},
  };
  store.set("lastVisit", Date.now());
  { const il = store.get("il", null); S.il = ILLER.includes(il) ? il : null; }
  S.follow = (Array.isArray(S.follow) ? S.follow : []).filter((x) => ILLER.includes(x));
  if (!S.follow.includes("Sakarya")) S.follow.unshift("Sakarya");
  for (const [id, k] of Object.entries(store.get("saves", {}))) { const t = temizKayit(k); if (t && t.id === id) S.saves[id] = t; }
  const yeniMi = (k) => S.prevVisit && !k.eski && Date.parse(k.ilk || 0) > S.prevVisit;

  // ------------------------------------------------------------ tema
  function temaUygula() {
    const t = store.get("tema", "oto");
    if (t === "oto") document.documentElement.removeAttribute("data-tema");
    else document.documentElement.setAttribute("data-tema", t);
  }
  temaUygula();

  // ------------------------------------------------------------ veri
  async function yukle(sessiz = false) {
    let akistaAsagida = false;
    try {
      const [r1, r2] = await Promise.all([
        fetch(`data/ilanlar.json?t=${Date.now()}`, { cache: "no-store" }),
        fetch(`data/durum.json?t=${Date.now()}`, { cache: "no-store" }).catch(() => null),
      ]);
      if (!r1.ok) throw new Error("Veri dosyası okunamadı (" + r1.status + ")");
      const j = await r1.json();
      if (sessiz && j.guncelleme === S.guncelleme) return;
      akistaAsagida = sessiz && S.tab === "akis" && scrollY > 300 && S.data.length;
      S.data = (Array.isArray(j.kayitlar) ? j.kayitlar : []).map(temizKayit).filter(Boolean).sort(sirala);
      S.byId = new Map(S.data.map((k) => [k.id, k]));
      S.guncelleme = j.guncelleme;
      S.durum = r2 && r2.ok ? await r2.json() : null;
      S.hata = null;
    } catch (e) {
      S.hata = e.message || String(e);
      if (!sessiz) toast("İnternet bağlantısını kontrol et");
    }
    S.yuklendi = true;
    if (akistaAsagida) { rozet(); toast("Yeni ilanlar geldi, görmek için en üste çıkıp aşağı çek"); return; }
    render();
  }

  // ------------------------------------------------------------ filtreler
  const akisKaynak = () => S.data.filter((k) => k.tur === "ilan" || (k.tur === "yerel" && k.personel));
  const CHIPS = [
    ["hepsi", "Tümü", () => true],
    ["kpss", "KPSS'siz", (k) => k.kpss === "yok" || (k.isci && k.kpss !== "var")],
    ["onlisans", "Önlisans", (k) => (k.egitim || []).includes("Önlisans")],
    ["cocuk", "Çocuk gelişimi", (k) => !!k.cocuk],
    ["Belediye", "Belediye", (k) => k.kurum === "Belediye"],
    ["isci", "İşçi", (k) => !!k.isci],
    ["Kamu Kurumu", "Kamu kurumu", (k) => k.kurum === "Kamu Kurumu"],
    ["Üniversite", "Üniversite", (k) => k.kurum === "Üniversite"],
    ["Sağlık", "Sağlık", (k) => k.kurum === "Sağlık"],
    ["Güvenlik", "Güvenlik", (k) => k.kurum === "Güvenlik"],
    ["lise", "Lise", (k) => (k.egitim || []).includes("Lise")],
    ["engelli", "Engelli", (k) => !!k.engelli],
  ];
  const chipFn = (id) => (CHIPS.find((c) => c[0] === id) || CHIPS[0])[2];
  const ilSay = () => { const m = {}; for (const k of akisKaynak()) if (k.il) m[k.il] = (m[k.il] || 0) + 1; return m; };

  // ------------------------------------------------------------ bileşenler
  function seal(k, pre) {
    const id = `sp-${pre}-${k.id}`;
    const ust = upper(k.il || "Türkiye");
    const alt = upper(k.kurum || "Kamu");
    return `<svg class="seal" viewBox="0 0 100 100" aria-hidden="true">
      <defs><path id="${id}" d="M50,50 m-35.5,0 a35.5,35.5 0 1,1 71,0 a35.5,35.5 0 1,1 -71,0"/></defs>
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="2.6"/>
      <circle cx="50" cy="50" r="26" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <text font-size="10" fill="currentColor"><textPath href="#${id}" textLength="218" lengthAdjust="spacing">${esc(ust)} ★ ${esc(alt)} ★</textPath></text>
      ${(I[k.kurum] || I.Kamu).replace('<svg viewBox="0 0 24 24"', '<svg x="36" y="36" width="28" height="28" viewBox="0 0 24 24"')}
    </svg>`;
  }
  function tagsHtml(k) {
    const t = [];
    if (k.kpss === "yok") t.push(["KPSS şartı yok", 1]);
    else if (k.kpss === "var") t.push(["KPSS'li", 0]);
    if (k.isci) t.push(["İşçi", 0]);
    for (const e of k.egitim || []) t.push([e, 0]);
    if (k.cocuk) t.push(["Çocuk gelişimi", 1]);
    if (k.engelli) t.push(["Engelli", 0]);
    if (k.tur === "yerel" && k.personel) t.push(["Belediye duyurusu", 0]);
    if (k.tur === "haber") t.push(["Haber", 0]);
    return `<div class="tags">${t.map(([x, s]) => `<span class="tag${s ? " solid" : ""}">${esc(x)}</span>`).join("")}</div>`;
  }
  const resmi = (k) => k.tur === "yerel" && /Belediyesi$/.test(k.kaynak || "");
  function postHtml(k) {
    const liked = S.likes.has(k.id), saved = !!S.saves[k.id];
    const yer = [k.il || "Türkiye geneli", k.kurum].filter(Boolean).join(", ");
    return `<article class="post" data-id="${k.id}" style="${kstyle(k.kurum)}">
      <header class="post-head">
        <div class="av">${I[k.kurum] || I.Kamu}</div>
        <div class="post-who"><b><span>${esc(k.kaynak)}</span>${resmi(k) ? I.verified : ""}</b><small>${esc(yer)}</small></div>
        ${yeniMi(k) ? '<span class="yeni">Yeni</span>' : ""}
      </header>
      ${k.foto ? `<img class="photo" src="${esc(guvenliUrl(k.foto))}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}
      <div class="paper${k.foto ? " has-photo" : ""}" data-dbl>
        ${k.foto ? "" : seal(k, "p")}
        <h3${k.baslik.length > 85 ? ' class="uzun"' : ""}>${esc(k.baslik)}</h3>
        ${k.ozet ? `<p class="ozet">${esc(k.ozet)}</p>` : ""}
        ${tagsHtml(k)}
      </div>
      <div class="actions">
        <button class="act${liked ? " liked" : ""}" data-act="like" aria-label="Beğen" aria-pressed="${liked}">${liked ? I.heartOn : I.heart}</button>
        <button class="act" data-act="share" aria-label="Paylaş">${I.send}</button>
        <button class="act${saved ? " saved" : ""}" data-act="save" aria-label="Kaydet" aria-pressed="${saved}">${saved ? I.bookmarkOn : I.bookmark}</button>
        <span class="spacer"></span>
        <a class="git" href="${esc(guvenliUrl(k.url))}" target="_blank" rel="noopener" data-act="open">İlana git ${I.out}</a>
      </div>
      <div class="caption"><div class="meta">${esc(zamanYazi(k))}</div></div>
    </article>`;
  }
  function rowHtml(k, opt = {}) {
    const saved = !!S.saves[k.id];
    const ico = opt.harf ? `<div class="row-ico" style="${kstyle(k.kurum)}">${esc(kaynakHarf(k.kaynak))}</div>` : `<div class="row-ico" style="${kstyle(k.kurum)}">${I[k.kurum] || I.Kamu}</div>`;
    const alt = [k.kaynak, k.il && k.il !== "Sakarya" || opt.ilGoster ? k.il : null, zamanYazi(k)].filter(Boolean).join(", ");
    return `<div class="row" data-id="${k.id}">
      ${k.foto ? `<img class="row-thumb" src="${esc(guvenliUrl(k.foto))}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ico}
      <a class="row-body" href="${esc(guvenliUrl(k.url))}" target="_blank" rel="noopener">
        <b>${k.personel && k.tur === "yerel" ? '<span class="pers">İşe alım: </span>' : ""}${esc(k.baslik)}</b>
        ${k.ozet ? `<div class="ozet">${esc(k.ozet)}</div>` : ""}
        <small>${esc(alt)}${yeniMi(k) ? ' <span class="yeni">Yeni</span>' : ""}</small>
      </a>
      <button class="row-save${saved ? " saved" : ""}" data-act="save" aria-label="Kaydet">${saved ? I.bookmarkOn : I.bookmark}</button>
    </div>`;
  }
  const empty = (ico, h, p, btn = "") => `<div class="empty">${ico}<h3>${esc(h)}</h3><p>${esc(p)}</p>${btn}</div>`;
  const skeleton = () => Array.from({ length: 3 }, () => `<div class="skel"><div style="height:36px;width:55%;margin:10px 12px"></div><div style="height:250px;border-radius:0"></div><div style="height:14px;width:40%;margin:12px"></div></div>`).join("");

  // ------------------------------------------------------------ AKIŞ
  let akisListe = [], akisSayfa = 0, gozlemci = null;
  function renderStories() {
    const sayac = {}, sonGorulen = {};
    const kaynak = akisKaynak();
    const ucGun = Date.now() - 3 * 864e5;
    for (const k of kaynak) {
      if (!k.il) continue;
      const t = Date.parse(k.ilk || 0);
      sonGorulen[k.il] = Math.max(sonGorulen[k.il] || 0, t);
      if (zaman(k) > ucGun) sayac[k.il] = (sayac[k.il] || 0) + 1;
    }
    const liste = ["Sakarya", ...S.follow.filter((x) => x !== "Sakarya")];
    Object.entries(sayac).sort((a, b) => b[1] - a[1]).forEach(([il]) => { if (liste.length < 14 && !liste.includes(il)) liste.push(il); });
    $("#stories").innerHTML = liste.map((il) => {
      const unseen = (sonGorulen[il] || 0) > (S.seen[il] || 0);
      return `<button class="st${il === "Sakarya" ? " sakarya" : ""}${unseen ? " unseen" : ""}" data-story="${esc(il)}" role="listitem" aria-label="${esc(il)} hikâyesi">
        <span class="st-ring"><span class="st-face"><b>${esc(il.slice(0, 3))}</b></span></span><span class="st-name">${esc(il)}</span></button>`;
    }).join("") + `<button class="st st-add" data-act="follow" aria-label="İl takip et"><span class="st-ring"><span class="st-face">${I.plus}</span></span><span class="st-name">İl ekle</span></button>`;
  }
  function renderChips() {
    const taban = akisKaynak().filter((k) => !S.il || k.il === S.il);
    $("#chips").innerHTML = CHIPS.map(([id, ad, fn]) => {
      const n = id === "hepsi" ? taban.length : taban.filter(fn).length;
      if (!n && id !== "hepsi" && S.chip !== id) return "";
      return `<button class="chip${S.chip === id ? " on" : ""}" data-chip="${esc(id)}">${esc(ad)}<span class="n">${n}</span></button>`;
    }).join("");
    const p = $("#ilPicker");
    p.className = "il-picker" + (S.il === "Sakarya" ? " sakarya" : "");
    p.innerHTML = `${I.pin}<span>${esc(S.il || "Tüm Türkiye")}</span>${I.down}`;
  }
  function renderAkis() {
    renderStories(); renderChips();
    const kutu = $("#akisIcerik");
    if (!S.yuklendi) { kutu.innerHTML = skeleton(); return; }
    if (S.hata && !S.data.length) { kutu.innerHTML = empty(I.pulse, "İlanlar yüklenemedi", "İnternet bağlantını kontrol edip tekrar dene.", '<button class="btn" data-act="reload">Tekrar dene</button>'); return; }
    const fn = chipFn(S.chip);
    akisListe = akisKaynak().filter((k) => (!S.il || k.il === S.il) && fn(k));
    let html = installHtml();
    if (!S.il && S.chip === "hepsi") {
      const sinir = Date.now() - 14 * 864e5;
      const sak = akisKaynak().filter((k) => k.il === "Sakarya" && !k.eski && zaman(k) > sinir).slice(0, 12);
      if (sak.length) {
        html += `<section class="strip"><div class="strip-head"><h2>Sakarya'da <i>bu hafta</i></h2><button data-act="ilsec" data-il="Sakarya">Tümünü gör</button></div><div class="strip-row">
          ${sak.map((k) => `<a class="mini${k.tur === "yerel" ? " yerel" : ""}" href="${esc(guvenliUrl(k.url))}" target="_blank" rel="noopener"><small>${esc(k.kaynak)}</small><strong>${esc(k.baslik)}</strong><span class="mini-foot">${esc(zamanYazi(k))}</span></a>`).join("")}
        </div></section>`;
      }
    }
    if (!akisListe.length) {
      html += empty(I.search, "Bu filtrede ilan yok", S.il ? `${S.il} için son 45 günde bu türde ilan bulunamadı.` : "Başka bir filtre seçmeyi dene.", '<button class="btn ghost" data-act="temizle">Filtreleri temizle</button>');
      kutu.innerHTML = html; return;
    }
    html += `<div class="feed" id="feed"></div><div class="sentinel" id="sentinel"></div>`;
    kutu.innerHTML = html;
    akisSayfa = 0; dahaFazla();
    if (gozlemci) gozlemci.disconnect();
    gozlemci = new IntersectionObserver((e) => { if (e[0].isIntersecting) dahaFazla(); }, { rootMargin: "900px" });
    gozlemci.observe($("#sentinel"));
  }
  function dahaFazla() {
    const feed = $("#feed"); if (!feed) return;
    const dilim = akisListe.slice(akisSayfa * 12, (akisSayfa + 1) * 12);
    if (!dilim.length) return;
    feed.insertAdjacentHTML("beforeend", dilim.map(postHtml).join(""));
    akisSayfa++;
  }
  const iosSafari = () => /iP(hone|ad|od)/.test(navigator.userAgent) && !window.navigator.standalone;
  function installHtml() {
    if (!iosSafari() || store.get("installGizle", false)) return "";
    return `<div class="install">${I.phone}<div><b>Ana ekrana ekle</b>Safari'de alttaki Paylaş düğmesine dokun, sonra Ana Ekrana Ekle'yi seç.</div><button data-act="installGizle" aria-label="Kapat">${I.x}</button></div>`;
  }

  // ------------------------------------------------------------ ARA
  function renderAra() {
    const kutu = $("#araIcerik");
    const q = norm(S.q.trim());
    if (q.length >= 2) {
      const sonuc = S.data.filter((k) => norm(`${k.baslik} ${k.kaynak} ${k.il || ""} ${k.kurum || ""} ${k.ozet || ""}`).includes(q)).slice(0, 120);
      kutu.innerHTML = sonuc.length ? `<div class="rows">${sonuc.map((k) => rowHtml(k, { ilGoster: true })).join("")}</div>`
        : empty(I.search, "Sonuç yok", `"${S.q}" için bir şey bulunamadı. Daha kısa bir kelime dene.`);
      return;
    }
    const say = ilSay();
    const kurumSay = {}; for (const k of akisKaynak()) kurumSay[k.kurum] = (kurumSay[k.kurum] || 0) + 1;
    kutu.innerHTML = `
      <h2 class="sec-title">İller</h2>
      <div class="il-grid">
        <button class="il-tile sakarya" data-act="ilsec" data-il="Sakarya"><b>Sakarya</b><small>${say.Sakarya || 0} ilan</small></button>
        ${ILLER.filter((x) => x !== "Sakarya").map((il) => `<button class="il-tile${say[il] ? "" : " zero"}" data-act="ilsec" data-il="${esc(il)}"><b>${esc(il)}</b><small>${say[il] || 0} ilan</small></button>`).join("")}
      </div>
      <h2 class="sec-title">Kurumlar</h2>
      <div class="kurum-grid">
        ${KURUMLAR.map((k) => `<button class="kurum-tile" style="${kstyle(k)}" data-act="kurumsec" data-k="${esc(k)}">${I[k]}<span><b>${esc(k === "Kamu" ? "Diğer kamu" : k)}</b><small>${kurumSay[k] || 0} ilan</small></span></button>`).join("")}
      </div><div style="height:20px"></div>`;
  }

  // ------------------------------------------------------------ SAĞLIK BAKANLIĞI
  const SCHIPS = [
    ["hepsi", "Tümü", () => true],
    ["ilan", "İlanlar", (k) => k.tur === "ilan"],
    ["isci", "Sürekli işçi", (k) => k.tur === "ilan" && !!k.isci],
    ["haber", "Kura ve atama", (k) => k.tur === "haber"],
    ["sakarya", "Sakarya", (k) => k.il === "Sakarya"],
  ];
  let saglikListe = [], saglikSayfa = 0, saglikGoz = null;
  function renderSaglik() {
    const taban = S.data.filter((k) => k.saglik && (k.tur === "ilan" || k.tur === "haber"));
    if (!SCHIPS.some((c) => c[0] === S.saglikChip)) S.saglikChip = "hepsi";
    $("#saglikChips").innerHTML = SCHIPS.map(([id, ad, fn]) => {
      const n = taban.filter(fn).length;
      return `<button class="chip${S.saglikChip === id ? " on" : ""}" data-schip="${id}">${esc(ad)}<span class="n">${n}</span></button>`;
    }).join("");
    const kutu = $("#saglikIcerik");
    if (!S.yuklendi) { kutu.innerHTML = skeleton(); return; }
    const fn = SCHIPS.find((c) => c[0] === S.saglikChip)[2];
    const gorulen = new Set();
    saglikListe = taban.filter(fn).filter((k) => {
      const anahtar = norm(k.baslik).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).slice(0, 6).join(" ");
      if (gorulen.has(anahtar)) return false; gorulen.add(anahtar); return true;
    });
    if (!saglikListe.length) {
      kutu.innerHTML = empty(I["Sağlık"], "Bu başlıkta şu an bir şey yok", "Bakanlık yeni bir ilan ya da duyuru yayınladığında burada görünecek.");
      return;
    }
    kutu.innerHTML = `<div class="feed" id="saglikFeed"></div><div class="sentinel" id="saglikSon"></div>`;
    saglikSayfa = 0; saglikDaha();
    if (saglikGoz) saglikGoz.disconnect();
    saglikGoz = new IntersectionObserver((e) => { if (e[0].isIntersecting) saglikDaha(); }, { rootMargin: "900px" });
    saglikGoz.observe($("#saglikSon"));
  }
  function saglikDaha() {
    const feed = $("#saglikFeed"); if (!feed) return;
    const dilim = saglikListe.slice(saglikSayfa * 12, (saglikSayfa + 1) * 12);
    if (!dilim.length) return;
    feed.insertAdjacentHTML("beforeend", dilim.map(postHtml).join(""));
    saglikSayfa++;
  }

  // ------------------------------------------------------------ HABER
  const HCHIPS = [
    ["hepsi", "Tümü", () => true],
    ["kpss", "KPSS ve ÖSYM", (k) => /kpss|ösym|osym|tercih|atama/i.test(norm(k.baslik))],
    ["kadro", "Kadro ve işçi", (k) => /kadro|taseron|isci|typ/.test(norm(k.baslik))],
    ["sakarya", "Sakarya", (k) => k.il === "Sakarya"],
  ];
  function renderHaber() {
    const taban = S.data.filter((k) => k.tur === "haber");
    $("#haberChips").innerHTML = HCHIPS.map(([id, ad, fn]) => `<button class="chip${S.haberChip === id ? " on" : ""}" data-hchip="${id}">${esc(ad)}<span class="n">${taban.filter(fn).length}</span></button>`).join("");
    const fn = HCHIPS.find((c) => c[0] === S.haberChip)[2];
    const gorulen = new Set();
    const liste = taban.filter(fn).filter((k) => {
      const anahtar = norm(k.baslik).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).slice(0, 5).join(" ");
      if (gorulen.has(anahtar)) return false; gorulen.add(anahtar); return true;
    });
    const kutu = $("#haberIcerik");
    if (!S.yuklendi) { kutu.innerHTML = skeleton(); return; }
    kutu.innerHTML = liste.length ? liste.slice(0, S.haberSinir || 60).map((k) => rowHtml(k, { harf: true })).join("") + (liste.length > (S.haberSinir || 60) ? '<button class="loadmore" data-act="haberDaha">Daha fazla göster</button>' : "")
      : empty(I.news, "Haber yok", "Bu başlıkta son günlerde haber çıkmadı.");
  }

  // ------------------------------------------------------------ YEREL
  const YEREL = ["Büyükşehir", "Adapazarı", "Serdivan", "Erenler"];
  function renderYerel() {
    const taban = S.data.filter((k) => k.tur === "yerel" && (!S.yerelPersonel || k.personel));
    $("#yerelChips").innerHTML = [["hepsi", "Tümü"], ...YEREL.map((y) => [y, y])].map(([id, ad]) => {
      const n = id === "hepsi" ? taban.length : taban.filter((k) => k.yerel === id).length;
      return `<button class="chip${S.yerelChip === id ? " on" : ""}" data-ychip="${esc(id)}">${esc(ad)}<span class="n">${n}</span></button>`;
    }).join("");
    $("#yerelPersonel").checked = S.yerelPersonel;
    const liste = taban.filter((k) => S.yerelChip === "hepsi" || k.yerel === S.yerelChip);
    const kutu = $("#yerelIcerik");
    if (!S.yuklendi) { kutu.innerHTML = skeleton(); return; }
    kutu.innerHTML = liste.length ? liste.slice(0, 150).map((k) => rowHtml(k)).join("")
      : empty(I.pin, S.yerelPersonel ? "Şu an işe alım duyurusu yok" : "Duyuru yok", S.yerelPersonel ? "Belediyeler yeni bir personel duyurusu yayınladığında burada görünecek." : "Bu belediyeden henüz duyuru alınamadı.");
  }

  // ------------------------------------------------------------ PROFİL
  function renderProfil() {
    const ad = store.get("ad", "");
    const kayit = Object.values(S.saves).sort(sirala);
    const begen = [...S.likes].map((id) => S.byId.get(id) || S.saves[id]).filter(Boolean).sort(sirala);
    const liste = S.ptab === "kayit" ? kayit : begen;
    const tema = store.get("tema", "oto");
    $("#profilIcerik").innerHTML = `
      <div class="prof">
        <div class="prof-av">${esc(initials(ad) || "NS")}</div>
        <div class="prof-stats">
          <div><b>${kayit.length}</b><small>kayıtlı</small></div>
          <div><b>${begen.length}</b><small>beğeni</small></div>
          <div><b>${S.follow.length}</b><small>il</small></div>
        </div>
      </div>
      <div class="prof-name"><b>${esc(ad || "Profilim")}</b><p>Takip: ${esc(S.follow.join(", "))}</p></div>
      <div class="prof-btns"><button class="btn ghost" data-act="adDuzenle">Profili düzenle</button><button class="btn ghost" data-act="follow">İlleri düzenle</button></div>
      <div class="ptabs"><button class="${S.ptab === "kayit" ? "on" : ""}" data-ptab="kayit" aria-label="Kaydedilenler">${S.ptab === "kayit" ? I.bookmarkOn : I.bookmark}</button><button class="${S.ptab === "begeni" ? "on" : ""}" data-ptab="begeni" aria-label="Beğenilenler">${S.ptab === "begeni" ? I.heartOn : I.heart}</button></div>
      ${liste.length ? `<div class="pgrid">${liste.map((k) => `<a class="pcell" style="${kstyle(k.kurum)}" href="${esc(guvenliUrl(k.url))}" target="_blank" rel="noopener"><b>${esc(k.baslik)}</b><small>${esc(k.il || "Türkiye")}</small></a>`).join("")}</div>`
        : empty(S.ptab === "kayit" ? I.bookmark : I.heart, S.ptab === "kayit" ? "Kaydettiğin ilanlar burada" : "Beğendiğin ilanlar burada", S.ptab === "kayit" ? "Bir ilanın altındaki kaydet işaretine dokun, ilan süresi dolsa bile burada kalır." : "Bir ilanı beğenmek için kalbe ya da ilana iki kez dokun.")}
      <div class="set">
        <button class="set-row" data-act="bildirim">${I.bell}<span>Bildirimler</span><small>Sakarya ilanları</small></button>
        <button class="set-row" data-act="tema">${I.moon}<span>Görünüm</span><small>${{ oto: "Otomatik", acik: "Açık", koyu: "Koyu" }[tema]}</small></button>
        <button class="set-row" data-act="kurulum">${I.phone}<span>Ana ekrana ekle</span></button>
        <button class="set-row" data-act="kaynak">${I.pulse}<span>Kaynak durumu</span><small>${S.durum ? Object.values(S.durum.kaynaklar || {}).filter((x) => !x.ok).length + " sorun" : ""}</small></button>
        <button class="set-row" data-act="reload">${I.clock}<span>Son güncelleme</span><small>${S.guncelleme ? esc(once(Date.parse(S.guncelleme))) : "bilinmiyor"}</small></button>
      </div>
      <p class="foot">NS İlan, ilanları her saat kendiliğinden toplar. Başvurudan önce ilanın resmî metnini kurumun sitesinden kontrol et.</p>`;
  }

  // ------------------------------------------------------------ çizim
  function rozet() {
    const yeniAkis = S.prevVisit ? akisKaynak().filter(yeniMi).length : 0;
    const yeniYerel = S.prevVisit ? S.data.filter((k) => k.tur === "yerel" && k.personel && yeniMi(k)).length : 0;
    const yeniSaglik = S.prevVisit ? S.data.filter((k) => k.saglik && k.tur === "ilan" && yeniMi(k)).length : 0;
    const tabs = { akis: [I.home, I.homeOn, yeniAkis], ara: [I.search, I.searchOn, 0], saglik: [I["Sağlık"], I.saglikOn, yeniSaglik], haber: [I.news, I.newsOn, 0], yerel: [I.pin, I.pinOn, yeniYerel], profil: [I.user, I.userOn, 0] };
    for (const b of document.querySelectorAll("#tabbar button")) {
      const [off, on, n] = tabs[b.dataset.tab];
      const aktif = b.dataset.tab === S.tab;
      b.classList.toggle("on", aktif);
      b.innerHTML = (aktif ? on : off) + (n && !aktif ? `<span class="badge">${n > 99 ? "99+" : n}</span>` : "");
      b.setAttribute("aria-current", aktif ? "page" : "false");
    }
    $("#btnBildirim").innerHTML = I.bell;
    $("#btnKayit").innerHTML = I.bookmark + (Object.keys(S.saves).length ? "" : "");
  }
  function render() {
    rozet();
    ({ akis: renderAkis, ara: renderAra, saglik: renderSaglik, haber: renderHaber, yerel: renderYerel, profil: renderProfil })[S.tab]();
  }
  function sekme(t) {
    if (t === S.tab) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    S.scroll[S.tab] = window.scrollY;
    S.tab = t;
    document.querySelectorAll(".view").forEach((v) => (v.hidden = v.dataset.view !== t));
    render();
    window.scrollTo(0, S.scroll[t] || 0);
  }

  // ------------------------------------------------------------ eylemler
  function begen(id, zorla = false) {
    const k = S.byId.get(id) || S.saves[id]; if (!k) return false;
    const vardi = S.likes.has(id);
    if (vardi && zorla) return true;
    vardi ? S.likes.delete(id) : S.likes.add(id);
    store.set("likes", [...S.likes]);
    document.querySelectorAll(`[data-id="${id}"] [data-act="like"]`).forEach((b) => {
      const on = S.likes.has(id); b.classList.toggle("liked", on); b.innerHTML = on ? I.heartOn : I.heart; b.setAttribute("aria-pressed", on);
    });
    return S.likes.has(id);
  }
  function kaydet(id) {
    const k = S.byId.get(id) || S.saves[id]; if (!k) return;
    if (S.saves[id]) { delete S.saves[id]; toast("Kayıtlardan çıkarıldı"); }
    else { S.saves[id] = k; toast("Kaydedildi"); }
    store.set("saves", S.saves);
    document.querySelectorAll(`[data-id="${id}"] [data-act="save"]`).forEach((b) => {
      const on = !!S.saves[id]; b.classList.toggle("saved", on); b.innerHTML = on ? I.bookmarkOn : I.bookmark;
    });
    if (S.tab === "profil") renderProfil();
  }
  async function paylas(id) {
    const k = S.byId.get(id) || S.saves[id]; if (!k) return;
    const url = guvenliUrl(k.url);
    const metin = `${k.baslik}\n${url}`;
    try {
      if (navigator.share) await navigator.share({ title: k.baslik, text: k.baslik, url });
      else { await navigator.clipboard.writeText(metin); toast("Bağlantı kopyalandı"); }
    } catch { /* paylaşım iptal */ }
  }
  function ilSec(il) {
    il = ILLER.includes(il) ? il : null;
    S.il = il; store.set("il", il); S.chip = "hepsi";
    if (S.tab !== "akis") sekme("akis"); else render();
    window.scrollTo(0, 0);
  }

  // ------------------------------------------------------------ alt sayfa
  function sheet(html, onOpen) {
    $("#sheetBody").innerHTML = html;
    $("#sheet").hidden = false; $("#sheetBack").hidden = false;
    document.body.style.overflow = "hidden";
    onOpen && onOpen($("#sheetBody"));
  }
  function sheetKapat() { $("#sheet").hidden = true; $("#sheetBack").hidden = true; document.body.style.overflow = ""; }

  function ilSheet(mod) {
    const say = ilSay();
    const sirali = ["Sakarya", ...ILLER.filter((x) => x !== "Sakarya")];
    const ciz = (q = "") => {
      const n = norm(q);
      const list = sirali.filter((il) => !n || norm(il).includes(n));
      const sat = (il, ad, on) => `<button class="il-opt${on ? " on" : ""}${il === "Sakarya" ? " sak" : ""}" data-il="${esc(il)}"><span>${esc(ad)}</span><small>${il ? (say[il] || 0) : akisKaynak().length}</small><i class="chk">${on ? I.check : ""}</i></button>`;
      return (mod === "filtre" && !n ? sat("", "Tüm Türkiye", !S.il) : "") +
        list.map((il) => sat(il, il, mod === "filtre" ? S.il === il : S.follow.includes(il))).join("");
    };
    sheet(`<h2>${mod === "filtre" ? "İl seç" : "Takip ettiğin iller"}</h2>
      <p>${mod === "filtre" ? "Akışta sadece seçtiğin ilin ilanları görünür." : "Takip ettiğin iller hikâyelerde en başta durur."}</p>
      <input class="field" type="search" placeholder="İl ara" id="ilAra" autocomplete="off">
      <div class="il-list" id="ilList">${ciz()}</div>
      ${mod === "takip" ? '<button class="btn wide" data-act="sheetKapat" style="margin-top:14px">Tamam</button>' : ""}`, (b) => {
      $("#ilAra", b).addEventListener("input", (e) => { $("#ilList", b).innerHTML = ciz(e.target.value); });
      $("#ilList", b).addEventListener("click", (e) => {
        const o = e.target.closest(".il-opt"); if (!o) return;
        const il = o.dataset.il;
        if (mod === "filtre") { sheetKapat(); ilSec(il || null); return; }
        if (il === "Sakarya" && S.follow.includes("Sakarya")) { toast("Sakarya hep en başta kalır"); return; }
        S.follow = S.follow.includes(il) ? S.follow.filter((x) => x !== il) : [...S.follow, il];
        store.set("follow", S.follow);
        $("#ilList", b).innerHTML = ciz($("#ilAra", b).value);
        render();
      });
    });
  }
  function bildirimSheet() {
    sheet(`<h2>Bildirimler</h2>
      <p>Sakarya'da yeni ilan ya da çocuk gelişimi ilanı çıktığında telefonuna bildirim gelir. Bunun için ücretsiz ntfy uygulaması kullanılıyor.</p>
      <ol class="steps">
        <li><div>App Store'dan <b>ntfy</b> uygulamasını indir.</div></li>
        <li><div>Uygulamayı aç, sağ üstteki <b>+</b> düğmesine dokun.</div></li>
        <li><div>Konu adını Samet'ten iste, yapıştır ve <b>Subscribe</b>'a bas.</div></li>
      </ol>
      <p style="color:var(--ink-3);font-size:13px;margin-top:10px">Konu adı güvenlik için uygulamada yazmıyor. Bilen herkes bildirim gönderebileceği için kimseyle paylaşma.</p>
      <a class="btn wide sak" href="https://apps.apple.com/app/ntfy/id1625396347" target="_blank" rel="noopener">ntfy'yi App Store'da aç</a>`);
  }
  function temaSheet() {
    const t = store.get("tema", "oto");
    sheet(`<h2>Görünüm</h2><p>Otomatik seçersen telefonunun ayarına uyar.</p>
      <div class="seg">${[["oto", "Otomatik"], ["acik", "Açık"], ["koyu", "Koyu"]].map(([id, ad]) => `<button class="${t === id ? "on" : ""}" data-tema="${id}">${ad}</button>`).join("")}</div>`, (b) => {
      b.addEventListener("click", (e) => {
        const x = e.target.closest("[data-tema]"); if (!x) return;
        store.set("tema", x.dataset.tema); temaUygula();
        b.querySelectorAll("[data-tema]").forEach((y) => y.classList.toggle("on", y === x));
        render();
      });
    });
  }
  function kurulumSheet() {
    sheet(`<h2>Ana ekrana ekle</h2><p>Böylece NS İlan telefonda normal bir uygulama gibi açılır.</p>
      <ol class="steps">
        <li><div>Bu sayfayı <b>Safari</b> ile aç.</div></li>
        <li><div>Alttaki <b>Paylaş</b> düğmesine dokun (yukarı ok olan kare).</div></li>
        <li><div>Listeyi kaydırıp <b>Ana Ekrana Ekle</b>'ye dokun, sonra <b>Ekle</b>'ye bas.</div></li>
      </ol>
      <p style="margin-top:12px;color:var(--ink-2)">Android'de Chrome menüsünden <b>Ana ekrana ekle</b>'yi seçmen yeterli.</p>`);
  }
  function kaynakSheet() {
    const k = (S.durum && S.durum.kaynaklar) || {};
    const satir = Object.entries(k).sort((a, b) => (a[1].ok ? 1 : 0) - (b[1].ok ? 1 : 0));
    sheet(`<h2>Kaynak durumu</h2><p>Kırmızı olan kaynak son taramada okunamadı. Sitenin tasarımı değişmiş olabilir.</p>
      ${satir.map(([ad, d]) => `<div class="src${d.ok ? "" : " bad"}"><i></i><div><b>${esc(ad)}</b><small>${d.ok ? `${d.adet} kayıt, ${esc(once(Date.parse(d.zaman)))}` : `Hata: ${esc(d.hata || "bilinmiyor")}`}</small></div></div>`).join("") || "<p>Henüz tarama yapılmadı.</p>"}`);
  }
  function adSheet() {
    sheet(`<h2>Profili düzenle</h2><p>Adın sadece bu telefonda görünür.</p>
      <input class="field" id="adInput" maxlength="30" placeholder="Adın" value="${esc(store.get("ad", ""))}">
      <button class="btn wide" data-act="adKaydet">Kaydet</button>`, (b) => setTimeout(() => $("#adInput", b).focus(), 250));
  }

  // ------------------------------------------------------------ hikâye
  let ST = null;
  function hikaye(il) {
    const liste = akisKaynak().filter((k) => k.il === il && !k.eski).slice(0, 20);
    if (!liste.length) { toast(`${il} için şu an ilan yok`); return; }
    const sonGor = S.seen[il] || 0;
    // en eski görülmemiş ilandan başla
    const gorulmemis = liste.filter((k) => Date.parse(k.ilk || 0) > sonGor).length;
    ST = { il, liste, i: gorulmemis ? Math.max(0, gorulmemis - 1) : 0, t0: 0, gecen: 0, dur: false, raf: 0 };
    S.seen[il] = Math.max(...liste.map((k) => Date.parse(k.ilk || 0)), Date.now() - 1000);
    store.set("seen", S.seen);
    const el = $("#story"); el.hidden = false; document.body.style.overflow = "hidden";
    hikayeCiz();
  }
  function hikayeCiz() {
    const { il, liste, i } = ST; const k = liste[i];
    const liked = S.likes.has(k.id);
    $("#story").innerHTML = `<div class="story-frame" data-id="${k.id}">
      <div class="story-bars">${liste.map((_, j) => `<i class="${j < i ? "done" : ""}"><b${j === i ? ' id="stBar"' : ""}></b></i>`).join("")}</div>
      <div class="story-head"><span class="st-face"><b>${esc(il.slice(0, 3))}</b></span><div><b>${esc(il)}</b><small>${esc(zamanYazi(k))}</small></div><button data-act="stKapat" aria-label="Kapat">${I.x}</button></div>
      <div class="story-card" style="${kstyle(k.kurum)}">${k.foto ? `<img src="${esc(guvenliUrl(k.foto))}" alt="" referrerpolicy="no-referrer">` : ""}${seal(k, "s")}<h3>${esc(k.baslik)}</h3>${tagsHtml(k)}<div class="meta">${esc(k.kaynak)}</div></div>
      <div class="story-tap l" data-st="-1"></div><div class="story-tap r" data-st="1"></div>
      <div class="story-foot"><a href="${esc(guvenliUrl(k.url))}" target="_blank" rel="noopener" data-act="stAc">İlana git</a><button class="${liked ? "liked" : ""}" data-act="stLike" aria-label="Beğen">${liked ? I.heartOn : I.heart}</button><button data-act="share" aria-label="Paylaş">${I.send}</button></div>
    </div>`;
    ST.gecen = 0; ST.t0 = performance.now();
    cancelAnimationFrame(ST.raf); ST.raf = requestAnimationFrame(hikayeTik);
  }
  const SURE = 6000;
  function hikayeTik(now) {
    if (!ST) return;
    if (!ST.dur) { ST.gecen += now - ST.t0; }
    ST.t0 = now;
    const bar = $("#stBar"); if (bar) bar.style.width = Math.min(100, (ST.gecen / SURE) * 100) + "%";
    if (ST.gecen >= SURE) { hikayeGit(1); return; }
    ST.raf = requestAnimationFrame(hikayeTik);
  }
  function hikayeGit(d) {
    if (!ST) return;
    const n = ST.i + d;
    if (n < 0) { ST.gecen = 0; return; }
    if (n >= ST.liste.length) { hikayeKapat(); return; }
    ST.i = n; hikayeCiz();
  }
  function hikayeKapat() {
    if (ST) cancelAnimationFrame(ST.raf);
    ST = null; $("#story").hidden = true; $("#story").innerHTML = ""; document.body.style.overflow = "";
    renderStories();
  }

  // ------------------------------------------------------------ olay dinleyiciler
  document.addEventListener("click", (e) => {
    const t = e.target;
    const tab = t.closest("#tabbar button"); if (tab) { sekme(tab.dataset.tab); return; }
    const chip = t.closest("[data-chip]"); if (chip) { S.chip = chip.dataset.chip; render(); window.scrollTo(0, Math.min(window.scrollY, $("#stories").offsetHeight)); return; }
    const sc = t.closest("[data-schip]"); if (sc) { S.saglikChip = sc.dataset.schip; renderSaglik(); window.scrollTo(0, 0); return; }
    const hc = t.closest("[data-hchip]"); if (hc) { S.haberChip = hc.dataset.hchip; S.haberSinir = 60; renderHaber(); return; }
    const yc = t.closest("[data-ychip]"); if (yc) { S.yerelChip = yc.dataset.ychip; renderYerel(); return; }
    const pt = t.closest("[data-ptab]"); if (pt) { S.ptab = pt.dataset.ptab; renderProfil(); return; }
    const st = t.closest("[data-story]"); if (st) { hikaye(st.dataset.story); return; }
    const stt = t.closest("[data-st]"); if (stt) { hikayeGit(+stt.dataset.st); return; }
    const a = t.closest("[data-act]"); if (!a) return;
    const id = a.closest("[data-id]")?.dataset.id;
    switch (a.dataset.act) {
      case "like": begen(id); break;
      case "save": e.preventDefault(); kaydet(id); break;
      case "share": paylas(id); break;
      case "follow": ilSheet("takip"); break;
      case "ilsec": ilSec(a.dataset.il); break;
      case "kurumsec": if (a.dataset.k === "Sağlık") { sekme("saglik"); window.scrollTo(0, 0); break; } { const m = { Belediye: "Belediye", "Kamu Kurumu": "Kamu Kurumu", "Üniversite": "Üniversite", "Sağlık": "Sağlık", "Güvenlik": "Güvenlik" }; S.il = null; store.set("il", null); S.chip = m[a.dataset.k] || "hepsi"; sekme("akis"); window.scrollTo(0, 0); break; }
      case "temizle": S.il = null; store.set("il", null); S.chip = "hepsi"; render(); break;
      case "reload": yukle(); toast("Yenileniyor"); break;
      case "installGizle": store.set("installGizle", true); a.closest(".install").remove(); break;
      case "haberDaha": S.haberSinir = (S.haberSinir || 60) + 60; renderHaber(); break;
      case "bildirim": bildirimSheet(); break;
      case "tema": temaSheet(); break;
      case "kurulum": kurulumSheet(); break;
      case "kaynak": kaynakSheet(); break;
      case "adDuzenle": adSheet(); break;
      case "adKaydet": store.set("ad", $("#adInput").value.trim()); sheetKapat(); renderProfil(); toast("Kaydedildi"); break;
      case "sheetKapat": sheetKapat(); break;
      case "stKapat": hikayeKapat(); break;
      case "stLike": { const on = begen(ST.liste[ST.i].id); a.classList.toggle("liked", on); a.innerHTML = on ? I.heartOn : I.heart; break; }
      case "stAc": if (ST) ST.dur = true; break;
    }
  });
  $("#ilPicker").addEventListener("click", () => ilSheet("filtre"));
  $("#btnBildirim").addEventListener("click", bildirimSheet);
  $("#btnKayit").addEventListener("click", () => { S.ptab = "kayit"; sekme("profil"); });
  $("#wordmark").addEventListener("click", () => { if (S.tab !== "akis") sekme("akis"); window.scrollTo({ top: 0, behavior: "smooth" }); });
  $("#sheetBack").addEventListener("click", sheetKapat);
  $("#yerelPersonel").addEventListener("change", (e) => { S.yerelPersonel = e.target.checked; store.set("yerelPersonel", S.yerelPersonel); renderYerel(); });
  let qT; $("#q").addEventListener("input", (e) => { clearTimeout(qT); qT = setTimeout(() => { S.q = e.target.value; renderAra(); }, 160); });
  $("#searchIco").innerHTML = I.search;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (ST) hikayeKapat(); else sheetKapat(); }
    if (ST && e.key === "ArrowRight") hikayeGit(1);
    if (ST && e.key === "ArrowLeft") hikayeGit(-1);
  });

  // çift dokunuşla beğen
  let sonDokunus = { id: null, t: 0 };
  document.addEventListener("pointerup", (e) => {
    const p = e.target.closest("[data-dbl]"); if (!p) return;
    const id = p.closest("[data-id]").dataset.id; const now = Date.now();
    if (sonDokunus.id === id && now - sonDokunus.t < 320) {
      begen(id, true);
      const h = document.createElement("div"); h.className = "big-heart"; h.innerHTML = I.heartOn; p.appendChild(h);
      setTimeout(() => h.remove(), 950);
      sonDokunus = { id: null, t: 0 };
    } else sonDokunus = { id, t: now };
  });

  // hikâyede basılı tut = duraklat, aşağı kaydır = kapat
  let stY = 0;
  const storeEl = $("#story");
  storeEl.addEventListener("pointerdown", (e) => { if (ST) { ST.dur = true; stY = e.clientY; } });
  storeEl.addEventListener("pointerup", (e) => { if (!ST) return; ST.dur = false; if (e.clientY - stY > 110) hikayeKapat(); });
  storeEl.addEventListener("pointercancel", () => { if (ST) ST.dur = false; });
  document.addEventListener("visibilitychange", () => { if (ST) ST.dur = document.hidden; if (!document.hidden) yukle(true); });

  // üst çubuk çizgisi
  addEventListener("scroll", () => $("#top").classList.toggle("scrolled", scrollY > 4), { passive: true });

  // aşağı çekip yenile
  const ptr = $("#ptr"); let ptrY = null, ptrD = 0;
  addEventListener("touchstart", (e) => { ptrY = (scrollY <= 0 && !ST && $("#sheet").hidden) ? e.touches[0].clientY : null; ptrD = 0; }, { passive: true });
  addEventListener("touchmove", (e) => {
    if (ptrY == null) return; ptrD = e.touches[0].clientY - ptrY;
    if (ptrD > 0) { ptr.style.transform = `translate(-50%, ${Math.min(ptrD * .5, 70) - 48}px) rotate(${ptrD * 2}deg)`; }
  }, { passive: true });
  addEventListener("touchend", async () => {
    if (ptrY == null) return; ptrY = null;
    if (ptrD > 90) {
      ptr.classList.add("loading"); ptr.style.transform = "translate(-50%, 14px)";
      await yukle(); toast("Güncel");
      ptr.classList.remove("loading");
    }
    ptr.style.transform = "";
  });

  // ------------------------------------------------------------ başlat
  render();
  yukle();
  setInterval(() => { if (!document.hidden) yukle(true); }, 10 * 60 * 1000);
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
