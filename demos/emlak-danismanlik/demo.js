window.DEMO_CONFIG = {
  otomoKey: 'otm_ESYKYmxGAMiqAuA5vfHzEhxH-VoytrWIAQpoTmSqfCU',
  brand: 'Kora Prime Realty',
  showcase: true,
  sector: 'Lüks Gayrimenkul',
  consoleTitle: 'Kora Prime Portföy Asistanı',
  placeholder: 'Örn. Boğaz manzaralı 4+1',
  barButton: 'Sor →',
  dockText: 'Portföy asistanı',
  welcome: 'Merhaba! **Kora Prime Realty** örnek portföyündeki konutları konum, oda sayısı, bütçe veya kira getirisine göre karşılaştırabiliriz.',
  bookingTitle: 'Portföy talebi',
  bookingSubtitle: 'Bu demoda talebinizi önizleyebilirsiniz. Bilgileriniz gönderilmez.',
  bookingServiceLabel: 'Konut veya görüşme konusu',
  bookingOptions: [
    'Özel gösterim',
    'Bebek · Çatı dubleksi',
    'Viyana · Çatı katı dosyası',
    'Yalıkavak · Taş villa',
    'Kandilli · Bahçe katı',
    'Kısa liste görüşmesi',
    'Getiri senaryosu görüşmesi',
    'Off-market gizlilik sözleşmesi',
    'Özel arama ve yatırım görüşmesi',
  ],
  bookingSubmit: 'Talebi önizle',
  bookingCta: 'Gösterim iste',
  fallbackSection: { label: 'Portföyü incele', href: '#portfoy' },
  chips: [
    { label: 'Boğaz manzaralı 4+1', prompt: 'Boğaz manzaralı 4+1 portföyleriniz hangileri?' },
    { label: 'Viyana’da kira getirisi', prompt: 'Viyana’da kira getirisi nasıl hesaplanır?' },
    { label: 'Bodrum özel iskeleli villa', prompt: 'Bodrum’da özel iskeleli villanız var mı?' },
    { label: 'Off-market nasıl işler?', prompt: 'İlanlarda olmayan evler için özel arama talebi nasıl oluşturulur?' },
  ],
  index: [
    { title: 'Bebek · Çatı dubleksi', desc: '340 m² · 4+1 · Gösterim iste', booking: true, service: 'Bebek · Çatı dubleksi', keywords: 'bebek bogaz 4+1 dubleks istanbul manzara teras' },
    { title: 'Viyana · Teraslı çatı katı', desc: '148 m² · 3+1 · Dosya iste', booking: true, service: 'Viyana · Çatı katı dosyası', keywords: 'viyana avusturya avrupa yatirim kira euro 3+1 getiri' },
    { title: 'Yalıkavak · Taş villa', desc: '480 m² · 5+1 · Gösterim iste', booking: true, service: 'Yalıkavak · Taş villa', keywords: 'bodrum yalikavak villa iskele deniz havuz 5+1' },
    { title: 'Kandilli · Bahçe katı', desc: '265 m² · 4+1 · Gösterim iste', booking: true, service: 'Kandilli · Bahçe katı', keywords: 'kandilli anadolu yakasi bahce yali 4+1' },
    { title: 'Getiri hesaplayıcı', desc: '10 yıllık kira ve değer projeksiyonu', href: '#hesap', keywords: 'getiri kredi pesinat hesap kira projeksiyon' },
    { title: 'Off-market özel liste', desc: 'Gizlilik sözleşmesiyle kapalı portföy', booking: true, service: 'Off-market gizlilik sözleşmesi', keywords: 'off-market gizli nda sozlesme ilan disi' },
  ],
  kb: [
    {
      patterns: ['bogaz', 'bebek', 'kandilli', '4+1', 'istanbul'],
      reply: 'Boğaziçi’nde iki **4+1** örneği var:\n• **Bebek (€3.450.000):** 340 m² dubleks, 120 m² teras ve Boğaz manzarası.\n• **Kandilli (€2.150.000):** 265 m², 110 m² özel bahçe, restore edilmiş ahşap konak.',
      actions: [
        { label: 'Bebek için gösterim iste', booking: true, service: 'Bebek · Çatı dubleksi' },
        { label: 'Kandilli için gösterim iste', booking: true, service: 'Kandilli · Bahçe katı' },
      ],
    },
    {
      patterns: ['viyana', 'avusturya', 'avrupa', 'yatirim', 'kira', 'euro', 'getiri', 'kredi', 'pesinat'],
      reply: '**Viyana’daki 148 m² çatı katının** örnek fiyatı €1.680.000. Örnek varsayımla (%3,6 brüt getiri) yıllık kira yaklaşık **€60.480**, aylık **€5.040** eder. Brüt getiri, yıllık kira gelirinin satış fiyatına bölünmesiyle bulunur. Kendi senaryonuzu sayfadaki **getiri hesaplayıcıda** peşinat, faiz ve 10 yıllık projeksiyonla deneyebilirsiniz.',
      actions: [
        { label: 'Hesaplayıcıya git', href: '#hesap' },
        { label: 'Viyana dosyasını iste', booking: true, service: 'Viyana · Çatı katı dosyası' },
      ],
    },
    {
      patterns: ['bodrum', 'yalikavak', 'villa', 'iskele', 'deniz', 'havuz'],
      reply: '**Yalıkavak’taki 5+1 taş villa** 1.400 m² arsa üzerine kurulu. 480 m² kapalı alanı, ısıtmalı sonsuzluk havuzu, 24 m’lik özel iskelesi ve misafir evi var. Örnek fiyatı €4.200.000.',
      actions: [{ label: 'Villa için gösterim iste', booking: true, service: 'Yalıkavak · Taş villa' }],
    },
    {
      patterns: ['off-market', 'off market', 'gizli', 'ozel arama', 'ilanlarda', 'nda', 'sozlesme'],
      reply: 'Portföyümüzün yaklaşık **%40’ı ilan edilmiyor**. Gizlilik sözleşmesini imzaladıktan sonra bütçenize ve bölgenize göre kapalı portföy sunumunu 48 saat içinde hazırlıyoruz.',
      actions: [
        { label: 'Sözleşmeyle listeyi aç', booking: true, service: 'Off-market gizlilik sözleşmesi' },
        { label: 'Özel arama görüşmesi', booking: true, service: 'Özel arama ve yatırım görüşmesi' },
      ],
    },
    {
      patterns: ['kisa liste', 'favori', 'kalp'],
      reply: 'Beğendiğiniz konutların kalp simgesine dokunarak **kısa listenizi** oluşturabilir, sonra tek adımda danışmanımıza gönderebilirsiniz.',
      actions: [{ label: 'Portföye git', href: '#portfoy' }],
    },
  ],
};

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  root.classList.add('js');

  /* ---------- Data ---------- */
  const rates = {
    EUR: { sym: '€', mult: 1 },
    USD: { sym: '$', mult: 1.09 },
    TRY: { sym: '₺', mult: 40.5 },
  };
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.7 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.3 0 5.4 3.1 4.2 6.6-1.7 4.8-9.2 9.4-9.2 9.4z" stroke-linejoin="round"/></svg>';
  const L = {
    bebek: {
      name: 'Boğaz manzaralı çatı dubleksi', short: 'Bebek · Çatı dubleksi', loc: 'Bebek · Boğaziçi', eur: 3450000, yield: 3.4, growth: 5,
      img: '/demos/assets/emlak-danismanlik-bebek.jpg', alt: 'Bebek çatı dubleksinin salonu ve terası', service: 'Bebek · Çatı dubleksi',
      lead: 'Bebek sahiline beş dakika mesafedeki binanın iki üst katı. Salon, teras ve şömine aynı Boğaz manzarasına bakar.',
      specs: [['Net alan', '340 m²'], ['Oda', '4+1 dubleks'], ['Teras', '120 m²'], ['Otopark', '3 araç']],
      feats: ['Daireye açılan özel asansör', 'Traverten şömine ve yerden ısıtma', 'Tam cam cephe, Boğaz manzarası', '7/24 güvenlik ve vale hizmeti'],
      near: [['Bebek sahil yolu', '4 dk yürüyüş'], ['Boğaziçi Üniversitesi', '8 dk'], ['İstanbul Havalimanı', '45 dk']],
      yieldNote: 'Lüks kiralamada örnek varsayım; sezon ve mobilyalı kiralama durumuna göre değişir.',
    },
    viyana: {
      name: 'Tarihi binada teraslı çatı katı', short: 'Viyana · Çatı katı', loc: 'Viyana · Innere Stadt', eur: 1680000, yield: 3.6, growth: 3.5,
      img: '/demos/assets/emlak-danismanlik-viyana.jpg', alt: 'Viyana çatı katının yüksek tavanlı salonu', service: 'Viyana · Çatı katı dosyası',
      lead: 'Gründerzeit dönemi bir binanın son katında, alçı kabartmalı 3,60 m tavanlar ve Stephansdom çatılarına bakan teras.',
      specs: [['Net alan', '148 m²'], ['Oda', '3+1'], ['Teras', '22 m²'], ['Tavan', '3,60 m']],
      feats: ['Restore edilmiş parke ve alçı kabartmalı tavanlar', 'Yerden ısıtma, asansörlü bina', 'Teras ve ayrı kiler', 'AB dışı alıcılar için izin sürecini danışman ekibimiz yürütür'],
      near: [['Stephansplatz metro (U1/U3)', '3 dk yürüyüş'], ['Stephansdom', '5 dk yürüyüş'], ['Viyana Havalimanı', '25 dk']],
      yieldNote: 'Viyana kira piyasası için örnek varsayım: yıllık brüt kira ≈ fiyatın %3,6’sı.',
    },
    bodrum: {
      name: 'Özel iskeleli taş villa', short: 'Yalıkavak · Taş villa', loc: 'Yalıkavak · Bodrum', eur: 4200000, yield: 5.2, growth: 6,
      img: '/demos/assets/emlak-danismanlik-bodrum.jpg', alt: 'Yalıkavak taş villa, havuz ve iskele', service: 'Yalıkavak · Taş villa',
      lead: '1.400 m² denize sıfır arsada, kireçtaşı cepheli ana villa, ayrı misafir evi ve körfeze uzanan ahşap iskele.',
      specs: [['Kapalı alan', '480 m²'], ['Oda', '5+1'], ['Arsa', '1.400 m²'], ['İskele', '24 m özel']],
      feats: ['Isıtmalı sonsuzluk havuzu', '60 m² ayrı misafir evi', 'Zeytin ağaçlı peyzaj ve akıllı ev sistemi', 'Yabancı alıcıya uygun, müstakil tapu'],
      near: [['Yalıkavak Marina', '6 dk'], ['Bodrum merkez', '25 dk'], ['Milas-Bodrum Havalimanı', '40 dk']],
      yieldNote: 'Yaz sezonu kiralama senaryosuna dayalı örnek varsayım; doluluk oranı belirleyicidir.',
    },
    kandilli: {
      name: 'Koru içinde bahçe katı', short: 'Kandilli · Bahçe katı', loc: 'Kandilli · Boğaziçi', eur: 2150000, yield: 3.1, growth: 5,
      img: '/demos/assets/emlak-danismanlik-kandilli.jpg', alt: 'Kandilli konağının özel bahçesi', service: 'Kandilli · Bahçe katı',
      lead: 'Restore edilmiş ahşap konağın bahçe katı. Salonun kapıları 110 m² özel bahçeye, oradan Boğaz kıyısına açılır.',
      specs: [['Net alan', '265 m²'], ['Oda', '4+1'], ['Özel bahçe', '110 m²'], ['Yapı', 'Restore konak']],
      feats: ['Salondan doğrudan bahçeye çıkış', 'Orijinal ahşap işçiliği, modern tesisat', 'Asırlık çınar ve servi ağaçları', 'Özel park yeri'],
      near: [['Kandilli iskelesi', '4 dk yürüyüş'], ['Üsküdar', '15 dk'], ['Marmaray', '20 dk']],
      yieldNote: 'Uzun dönem kiralama için örnek varsayım.',
    },
  };

  let region = 'all';
  let currency = 'EUR';
  let favs = [];
  try { favs = JSON.parse(sessionStorage.getItem('kora-short') || '[]').filter((id) => L[id]); } catch (e) { favs = []; }

  const fmtNum = (n) => Math.round(n).toLocaleString('tr-TR');
  const money = (eur) => rates[currency].sym + fmtNum(eur * rates[currency].mult);
  const pct = (n) => '%' + n.toLocaleString('tr-TR', { maximumFractionDigits: 2 });

  /* ---------- Portfolio: filter, currency, alternating layout ---------- */
  const rows = $$('.lst');
  const tabs = $$('.r-tab');
  const curBtns = $$('.cur-btn');
  const resTxt = $('.res-txt');

  function updatePortfolio() {
    const rate = rates[currency];
    let count = 0;
    tabs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.region === region)));
    curBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cur === currency)));
    rows.forEach((row) => {
      row.hidden = region !== 'all' && row.dataset.region !== region;
      if (!row.hidden) {
        row.classList.toggle('flip', count % 2 === 1);
        count++;
      }
      $('.dyn-price', row).textContent = money(Number(row.dataset.eur));
    });
    const pricing = currency === 'EUR' ? 'Fiyatlar örnektir.' : `Örnek kur: 1 EUR = ${rate.mult.toLocaleString('tr-TR')} ${currency}`;
    resTxt.textContent = `${count} konut · ${pricing}`;
    renderCalc(true);
    if (sheetState) renderSheet();
  }

  $$('.r-tab, a[data-region]').forEach((b) => b.addEventListener('click', () => { region = b.dataset.region; updatePortfolio(); }));
  curBtns.forEach((b) => b.addEventListener('click', () => { currency = b.dataset.cur; updatePortfolio(); }));

  /* ---------- Shortlist ---------- */
  const shortBtn = $('#shortOpen');
  const toast = $('#toast');
  let toastTimer;

  function saveFavs() { try { sessionStorage.setItem('kora-short', JSON.stringify(favs)); } catch (e) { /* ignore */ } }
  function syncFavs() {
    $$('.heart').forEach((h) => {
      const on = favs.includes(h.dataset.fav);
      h.setAttribute('aria-pressed', String(on));
      h.setAttribute('aria-label', (on ? 'Kısa listeden çıkar: ' : 'Kısa listeye ekle: ') + L[h.dataset.fav].short);
    });
    $('#shortN').textContent = favs.length;
    $('#shortN2').textContent = favs.length;
    shortBtn.classList.toggle('has', favs.length > 0);
    shortBtn.setAttribute('aria-label', `Kısa listeyi aç, ${favs.length} konut`);
  }
  function showToast(text) {
    $('#toastTxt').textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
  }
  function toggleFav(id) {
    const on = favs.includes(id);
    favs = on ? favs.filter((x) => x !== id) : favs.concat(id);
    saveFavs();
    syncFavs();
    if (!on) {
      shortBtn.classList.remove('bump');
      void shortBtn.offsetWidth;
      shortBtn.classList.add('bump');
      if (!sheetState) showToast(`${L[id].short} kısa listede`);
    }
    if (sheetState) renderSheet();
  }
  $$('.heart').forEach((h) => h.addEventListener('click', () => toggleFav(h.dataset.fav)));
  $('#toastBtn').addEventListener('click', () => { toast.classList.remove('show'); openSheet('list'); });
  $('#shortOpen').addEventListener('click', () => openSheet('list'));
  $('#shortOpen2').addEventListener('click', () => openSheet('list'));

  /* ---------- Slide-over sheet ---------- */
  const sheet = $('#sheet');
  const sheetBack = $('#sheetBack');
  const sheetBody = $('#sheetBody');
  const sheetFoot = $('#sheetFoot');
  const sheetKicker = $('#sheetKicker');
  let sheetState = null;
  let lastFocus = null;

  function detailHTML(id) {
    const p = L[id];
    const annual = p.eur * p.yield / 100;
    const hl = id === 'viyana' ? ' hl' : '';
    return `
      <div class="sheet-img"><img src="${p.img}" alt="${p.alt}" width="1200" height="900"></div>
      <div class="sheet-pad">
        <span class="kicker">${p.loc}</span>
        <h3>${p.name}</h3>
        <div class="sheet-price"><strong class="dyn-price">${money(p.eur)}</strong><small>Örnek fiyat</small></div>
        <p class="lead">${p.lead}</p>
        <p class="sh-h">Özellikler</p>
        <dl class="spec-grid">${p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <ul class="feat" style="margin-top:16px">${p.feats.map((f) => `<li>${f}</li>`).join('')}</ul>
        <p class="sh-h">Konum ve ulaşım</p>
        <ul class="near">${p.near.map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join('')}</ul>
        <p class="sh-h">${id === 'viyana' ? 'Kira getirisi · yatırım dosyası' : 'Tahmini kira getirisi'}</p>
        <div class="yield-box${hl}">
          <div><span>Brüt getiri</span><strong>${pct(p.yield)}</strong></div>
          <div><span>Yıllık kira</span><strong>${money(annual)}</strong></div>
          <div><span>Aylık kira</span><strong>${money(annual / 12)}</strong></div>
          <div><span>Projeksiyon</span><strong>10 yıl</strong></div>
          <p class="yn">${p.yieldNote}</p>
          <button type="button" class="btn-line" data-calc="${id}">Hesaplayıcıda aç →</button>
        </div>
      </div>`;
  }
  function listHTML() {
    if (!favs.length) {
      return `<div class="sheet-pad"><div class="sl-empty">${HEART.replace('<svg', '<svg')}<p><strong>Kısa listeniz boş.</strong></p><p>Konut fotoğraflarındaki kalp simgesine dokunarak beğendiğiniz evleri buraya ekleyin.</p></div></div>`;
    }
    const total = favs.reduce((s, id) => s + L[id].eur, 0);
    return `<div class="sheet-pad">
      <h3>${favs.length} konut seçtiniz</h3>
      <p class="lead">Listeyi danışmanımıza gönderin; her biri için gösterim takvimi ve detaylı dosya hazırlasın.</p>
      <div style="margin-top:14px">${favs.map((id) => `
        <div class="sl-item">
          <img src="${L[id].img}" alt="" width="92" height="72">
          <div><b>${L[id].short}</b><span>${L[id].specs[0][1]} · ${L[id].specs[1][1]} · ${money(L[id].eur)}</span></div>
          <button type="button" class="sl-rm" data-rm="${id}" aria-label="Listeden çıkar: ${L[id].short}">×</button>
        </div>`).join('')}</div>
      <div class="sl-total"><span>Toplam değer</span><strong>${money(total)}</strong></div>
    </div>`;
  }
  function renderSheet() {
    const { type, id } = sheetState;
    if (type === 'detail') {
      sheetKicker.textContent = 'Konut detayı';
      sheetBody.innerHTML = detailHTML(id);
      const on = favs.includes(id);
      sheetFoot.innerHTML = `
        <button type="button" class="btn-dark" data-book="${id}">Özel gösterim iste</button>
        <button type="button" class="btn-line" data-fav-toggle="${id}" aria-pressed="${on}">${on ? 'Kısa listede ✓' : 'Kısa listeye ekle'}</button>`;
    } else {
      sheetKicker.textContent = `Kısa liste · ${favs.length}`;
      sheetBody.innerHTML = listHTML();
      sheetFoot.innerHTML = favs.length
        ? `<button type="button" class="btn-dark" data-send>Danışmana gönder</button>
           <button type="button" class="btn-line" data-clear>Listeyi temizle</button>`
        : `<button type="button" class="btn-dark" data-close>Portföye dön</button>`;
    }
  }
  function openSheet(type, id) {
    if (!sheetState) lastFocus = document.activeElement;
    sheetState = { type, id };
    renderSheet();
    sheet.classList.add('open');
    sheetBack.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
    root.classList.add('k-lock');
    sheetBody.scrollTop = 0;
    $('#sheetX').focus({ preventScroll: true });
  }
  function closeSheet(restore = true) {
    if (!sheetState) return;
    sheetState = null;
    sheet.classList.remove('open');
    sheetBack.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
    root.classList.remove('k-lock');
    if (restore && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function shortlistNote() {
    const total = favs.reduce((s, id) => s + L[id].eur, 0);
    return `Kısa listem (${favs.length}): ${favs.map((id) => `${L[id].short} (${money(L[id].eur)})`).join('; ')}. Toplam yaklaşık ${money(total)}. Gösterim takvimi ve dosya paylaşımı rica ederim.`;
  }
  $$('[data-detail]').forEach((b) => b.addEventListener('click', () => openSheet('detail', b.dataset.detail)));
  $('#sheetX').addEventListener('click', () => closeSheet());
  sheetBack.addEventListener('click', () => closeSheet());
  sheet.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.dataset.book) {
      const p = L[t.dataset.book];
      closeSheet(false);
      window.DEMO_OPEN_BOOKING && window.DEMO_OPEN_BOOKING(p.service, `${p.short} için özel gösterim talep ediyorum.`);
    } else if (t.dataset.favToggle) {
      toggleFav(t.dataset.favToggle);
    } else if (t.dataset.rm) {
      toggleFav(t.dataset.rm);
    } else if (t.hasAttribute('data-send')) {
      const note = shortlistNote();
      closeSheet(false);
      window.DEMO_OPEN_BOOKING && window.DEMO_OPEN_BOOKING('Kısa liste görüşmesi', note);
    } else if (t.hasAttribute('data-clear')) {
      favs = []; saveFavs(); syncFavs(); renderSheet();
    } else if (t.hasAttribute('data-close')) {
      closeSheet(); document.getElementById('portfoy').scrollIntoView();
    } else if (t.dataset.calc) {
      closeSheet(false);
      propSel.value = t.dataset.calc;
      applyProp();
      document.getElementById('hesap').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (!sheetState) return;
    if (e.key === 'Escape') { closeSheet(); return; }
    if (e.key !== 'Tab') return;
    const f = $$('button, a[href], input, select', sheet).filter((x) => !x.disabled && x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Calculator ---------- */
  const propSel = $('#c-prop');
  const priceInp = $('#c-price');
  const down = $('#c-down');
  const yld = $('#c-yield');
  const growth = $('#c-growth');
  const rate = $('#c-rate');
  const term = $('#c-term');
  const bars = $('#bars');
  let calcEur = L.bebek.eur;

  bars.innerHTML = Array.from({ length: 10 }, () => '<div class="bar"><div class="gain"></div><div class="rent"></div></div>').join('');
  const barEls = $$('.bar', bars);

  function applyProp() {
    const id = propSel.value;
    if (id !== 'custom') {
      calcEur = L[id].eur;
      yld.value = L[id].yield;
      growth.value = L[id].growth;
    }
    renderCalc(true);
  }
  function renderCalc(syncPrice) {
    $('#c-cur').textContent = rates[currency].sym;
    if (syncPrice) priceInp.value = fmtNum(calcEur * rates[currency].mult);
    $('#o-down').textContent = pct(Number(down.value));
    $('#o-yield').textContent = pct(Number(yld.value));
    $('#o-growth').textContent = pct(Number(growth.value));
    $('#o-rate').textContent = pct(Number(rate.value));
    const P = calcEur;
    const y = Number(yld.value) / 100;
    const g = Number(growth.value) / 100;
    const loan = P * (1 - Number(down.value) / 100);
    const r = Number(rate.value) / 100 / 12;
    const n = Number(term.value) * 12;
    const pmt = loan <= 0 ? 0 : r === 0 ? loan / n : loan * r / (1 - Math.pow(1 + r, -n));
    let cumRent = 0;
    const series = [];
    for (let i = 1; i <= 10; i++) {
      cumRent += P * Math.pow(1 + g, i - 1) * y;
      series.push({ rent: cumRent, gain: P * Math.pow(1 + g, i) - P });
    }
    const last = series[9];
    const val10 = P * Math.pow(1 + g, 10);
    $('#r-year').textContent = money(P * y);
    $('#r-month').textContent = money(P * y / 12);
    $('#r-pmt').textContent = loan > 0 ? money(pmt) : '—';
    $('#r-rent10').textContent = money(last.rent);
    $('#r-val10').textContent = money(val10);
    $('#r-total').textContent = money(last.rent + last.gain);
    const max = Math.max(last.rent + last.gain, 1);
    series.forEach((s, i) => {
      $('.rent', barEls[i]).style.height = (s.rent / max * 100) + '%';
      $('.gain', barEls[i]).style.height = (s.gain / max * 100) + '%';
      barEls[i].title = `${i + 1}. yıl: ${money(s.rent + s.gain)}`;
    });
    bars.setAttribute('aria-label', `On yıllık birikimli getiri ${money(last.rent + last.gain)}; bunun ${money(last.rent)} tutarı kira, ${money(last.gain)} tutarı değer artışıdır.`);
  }
  propSel.addEventListener('change', applyProp);
  [down, yld, growth, rate, term].forEach((el) => el.addEventListener('input', () => renderCalc(false)));
  priceInp.addEventListener('input', () => {
    const digits = priceInp.value.replace(/\D/g, '');
    calcEur = (Number(digits) || 0) / rates[currency].mult;
    propSel.value = 'custom';
    renderCalc(false);
  });
  priceInp.addEventListener('blur', () => renderCalc(true));
  $('#calcSend').addEventListener('click', () => {
    const label = propSel.options[propSel.selectedIndex].text;
    const note = `Getiri senaryosu: ${label}, fiyat ${money(calcEur)}, peşinat ${pct(Number(down.value))}, kira getirisi ${pct(Number(yld.value))}, yıllık değer artışı ${pct(Number(growth.value))}. 10 yıllık toplam getiri ${$('#r-total').textContent}.`;
    window.DEMO_OPEN_BOOKING && window.DEMO_OPEN_BOOKING('Getiri senaryosu görüşmesi', note);
  });

  /* ---------- Header, active nav, reveal, counters ---------- */
  const nav = $('#siteNav');
  const navLinks = $$('nav.links a');
  const secs = navLinks.map((a) => document.getElementById(a.dataset.nav));
  let ticking = false;
  function onScroll() {
    ticking = false;
    nav.classList.toggle('scrolled', window.scrollY > 40);
    const mark = window.innerHeight * 0.4;
    let current = '';
    secs.forEach((s) => { if (s && s.getBoundingClientRect().top <= mark) current = s.id; });
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === current));
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  function countUp(el) {
    const end = Number(el.dataset.count);
    if (reduce) { el.textContent = end; return; }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / 1100, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        $$('[data-count]', en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
    rv.forEach((el) => io.observe(el));
  } else {
    rv.forEach((el) => el.classList.add('in'));
  }

  syncFavs();
  updatePortfolio();
  applyProp();
});
