window.DEMO_CONFIG = {
  showcase: true,
  otomoKey: 'otm_VM89LmBjDC7JsOamIxt7GnmqFoL20NlleZcJ2KefqI0',
  brand: 'Casa Solis Urla',
  sector: 'Butik Otel',
  consoleTitle: 'Casa Solis Concierge',
  placeholder: 'Süitler, tarihler, kahvaltı veya transfer hakkında sorun…',
  barButton: 'Concierge’a sor →',
  dockText: 'Concierge’a sor',
  welcome: 'Casa Solis Urla’ya hoş geldiniz. Süitler, örnek fiyatlar, müsaitlik ve havalimanı transferi hakkında ne öğrenmek istersiniz?',
  bookingTitle: 'Konaklama talebi',
  bookingSubtitle: 'Bu bir demo. Fiyatlar ve müsaitlik örnektir, rezervasyon yapılmaz.',
  bookingServiceLabel: 'Konaklama tercihi',
  bookingOptions: [
    'Doğrudan Konaklama Talebi',
    'Olive Garden Süit (€240/gece)',
    'Aegean Terrace Süit (€330/gece)',
    'Solis Pool Villa (€520/gece)',
    'Hammam & Spa Randevusu',
  ],
  bookingNoteLabel: 'Giriş–çıkış tarihleriniz ve kişi sayısı',
  bookingNotePlaceholder: 'Örn. 14–16 Mayıs, 2 yetişkin, havalimanı transferi istiyoruz.',
  bookingSubmit: 'Talebi önizle',
  bookingCta: 'Konaklama talebi hazırla',
  fallbackSection: { label: 'Tarih seç ve fiyat gör', href: '#musaitlik' },
  chips: [
    { label: 'Hafta sonu süit fiyatları', prompt: 'Hafta sonu için süit fiyatları ve kahvaltı dahil mi?' },
    { label: 'Evcil hayvanla konaklama', prompt: 'Köpeğimizle konaklayabilir miyiz?' },
    { label: 'Havalimanı transferi', prompt: 'İzmir Havalimanı’ndan transfer ne kadar sürer?' },
    { label: 'Balayı için hangi süit?', prompt: 'Balayı için hangi süiti önerirsin?' },
    { label: 'Gün batımı tadımı', prompt: 'Gün batımı şarap tadımı nasıl ayarlanır?' },
  ],
  index: [
    { title: 'Olive Garden Süit (€240/gece)', desc: '42 m², özel taş avlu, evcil hayvan dostu', href: '#suitler', keywords: 'olive garden bahce suit fiyat oda' },
    { title: 'Aegean Terrace Süit (€330/gece)', desc: '58 m², deniz manzaralı teras ve açık hava küveti', href: '#suitler', keywords: 'aegean teras deniz manzara suit kuvet' },
    { title: 'Solis Pool Villa (€520/gece)', desc: '85 m², müstakil ısıtmalı havuz, VIP transfer dahil', href: '#suitler', keywords: 'villa ozel havuz mahremiyet 4 kisi' },
    { title: 'Müsaitlik takvimi', desc: 'Giriş–çıkış seçin, süit durumunu görün', href: '#musaitlik', keywords: 'musaitlik takvim tarih rezervasyon dolu bos' },
    { title: 'Doğrudan rezervasyon tasarrufu', desc: 'Aracı platforma göre %12 avantaj', href: '#hesapla', keywords: 'hesapla fiyat dogrudan tasarruf indirim' },
    { title: 'Urla’da bir gün', desc: 'Kahvaltı, bağ rotası, gün batımı tadımı, akşam yemeği', href: '#gun', keywords: 'kahvalti bag rotasi sarap tadim aksam yemegi' },
    { title: 'Hammam & Spa', desc: 'Kese köpük, zeytinyağı masajı, çiftler için hammam', href: '#spa', keywords: 'hamam spa masaj kese' },
    { title: 'Konum ve transfer', desc: 'Havalimanı 45 dk, Alaçatı 25 dk, Bağ Yolu 10 dk', href: '#konum', keywords: 'transfer havalimani alacati ulasim evcil hayvan kopek kedi' },
    { title: 'Politikalar', desc: 'Giriş-çıkış, iptal, çocuk ve evcil hayvan', href: '#politikalar', keywords: 'iptal giris cikis cocuk politika depozito' },
  ],
  kb: [
    {
      patterns: ['evcil', 'kopek', 'kedi', 'patili', 'hayvan'],
      reply: '**Olive Garden** süitinde 10 kg’a kadar evcil hayvanınızla kalabilirsiniz. Yatak ve mama kabı odanızda hazır olur; zeytinlikte serbest dolaşım alanı vardır. Ortak alanlarda tasma zorunludur.',
      actions: [
        { label: 'Olive Garden Süit için talep bırak', booking: true, service: 'Olive Garden Süit (€240/gece)', note: 'Evcil dostumuzla konaklama planlıyoruz.' },
      ],
    },
    {
      patterns: ['transfer', 'havalimani', 'izmir', 'ulasim', 'alacati', 'uzak'],
      reply: 'İzmir Adnan Menderes Havalimanı’ndan yolculuk yaklaşık **45 dakika**, Alaçatı **25 dakika**, Urla Bağ Yolu **10 dakika**. Solis Pool Villa’da gidiş dönüş VIP transfer dahildir. Diğer süitlerde tek yön €65.',
      actions: [
        { label: 'Transferli rezervasyon iste', booking: true, service: 'Doğrudan Konaklama Talebi', note: 'İzmir Havalimanı transferi dahil fiyat rica ediyorum.' },
      ],
    },
    {
      patterns: ['villa', 'havuz', 'ozel havuz', 'mahremiyet'],
      reply: '**Solis Pool Villa** 85 m² ve dört kişilik. Özel bahçesi, ısıtmalı havuzu ve şöminesi var. Örnek gecelik fiyat €520; kahvaltı ve gidiş dönüş transfer dahil.',
      actions: [
        { label: 'Takvimde müsaitliğe bak', href: '#musaitlik' },
        { label: 'Solis Pool Villa müsaitliğini sor', booking: true, service: 'Solis Pool Villa (€520/gece)' },
      ],
    },
    {
      patterns: ['balayi', 'romantik', 'cift', 'evlilik yildonumu'],
      reply: 'Balayı için **Aegean Terrace Süit** öneririm: gün batımına bakan teras, açık hava küveti ve akşam fener servisi var. Mahremiyet isterseniz **Solis Pool Villa** özel havuzuyla daha uygun olur. Çiftler için hammam ritüeli de ekleyebiliriz.',
      actions: [
        { label: 'Tarih seç', href: '#musaitlik' },
        { label: 'Aegean Terrace için talep bırak', booking: true, service: 'Aegean Terrace Süit (€330/gece)', note: 'Balayı konaklaması.' },
      ],
    },
    {
      patterns: ['hamam', 'spa', 'masaj', 'kese'],
      reply: 'Konuklara özel kubbeli taş hammamımızda **kese & köpük** (50 dk, €60), **zeytinyağı masajı** (60 dk, €85) ve **çiftler için hammam** (90 dk, €140) var. Randevu önceden alınır; saatinizde ortam size ayrılır.',
      actions: [
        { label: 'Spa randevusu iste', booking: true, service: 'Hammam & Spa Randevusu' },
      ],
    },
    {
      patterns: ['tadim', 'sarap', 'bag', 'gun batimi', 'rota'],
      reply: 'Gün batımı tadımı için Urla Bağ Yolu’ndaki butik üreticilere gidiyoruz; yerel üzümlerden şaraplar, peynir ve zeytin tabağı eşlik eder. Dönüş aracı bizden. Sabah ise rehberli iki saatlik **bağ rotası** yürüyüşü yapılır.',
      actions: [
        { label: 'Urla’da bir gün', href: '#gun' },
        { label: 'Talep bırak', booking: true, service: 'Doğrudan Konaklama Talebi', note: 'Gün batımı şarap tadımı ve bağ rotası eklemek istiyoruz.' },
      ],
    },
    {
      patterns: ['iptal', 'giris', 'cikis', 'saat', 'depozito', 'odeme', 'cocuk'],
      reply: 'Giriş **14:00**, çıkış **12:00**. Girişten 7 gün öncesine kadar ücretsiz iptal. Otel **16 yaş ve üzeri** içindir; villada ailelerle gelen çocuklar için özel düzenleme yapılabilir. Rezervasyonda ilk gece ön provizyon alınır.',
      actions: [{ label: 'Politikaları gör', href: '#politikalar' }],
    },
    {
      patterns: ['musait', 'tarih', 'dolu', 'bos', 'takvim'],
      reply: 'Müsaitliği sayfadaki **takvimden** görebilirsiniz: giriş ve çıkış gününü seçince üç süitin durumu (müsait, son oda, dolu) ve doğrudan rezervasyon tutarı görünür.',
      actions: [{ label: 'Takvime git', href: '#musaitlik' }],
    },
    {
      patterns: ['fiyat', 'hafta sonu', 'kahvalti', 'gecelik', 'suit', 'oda', 'indirim', 'ucret', 'dogrudan'],
      reply: 'Kahvaltı dahil **örnek gecelik fiyatlar**:\n• Olive Garden Süit: €240\n• Aegean Terrace Süit: €330\n• Solis Pool Villa: €520\nWeb sitemizden doğrudan rezervasyon, aracı platformlara göre yaklaşık **%12 daha uygundur**.',
      actions: [
        { label: 'Tarih seç ve fiyat gör', href: '#musaitlik' },
        { label: 'Konaklama talebi hazırla', booking: true, service: 'Doğrudan Konaklama Talebi' },
      ],
    },
  ],
};

(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Reveal on scroll ---------- */
  const rvEls = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rvEls.forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    rvEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Header: solid on scroll, mobile menu, active nav ---------- */
  const head = $('#siteHead');
  const menuBtn = $('#menuBtn');
  const nav = $('#navLinks');
  const onScroll = () => head.classList.toggle('is-solid', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  function closeMenu() {
    nav.classList.remove('is-open');
    head.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Menüyü aç');
  }
  menuBtn.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    head.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  });
  $$('a', nav).forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  const navLinks = $$('[data-nav]');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === e.target.id));
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  navLinks.forEach((a) => { const s = document.getElementById(a.dataset.nav); if (s) spy.observe(s); });

  /* ---------- Hero slideshow ---------- */
  const slides = $$('.hs');
  const dots = $$('#heroDots i');
  let cur = 0;
  if (slides.length > 1 && !reduce) {
    setInterval(() => {
      slides[cur].classList.remove('is-on');
      dots[cur].classList.remove('on');
      cur = (cur + 1) % slides.length;
      slides[cur].classList.add('is-on');
      dots[cur].classList.add('on');
    }, 7000);
  }

  /* ---------- Carousels (scroll-snap + buttons + dots) ---------- */
  $$('[data-carousel]').forEach((car) => {
    const track = $('.car-track', car);
    const slidesC = $$('.car-slide', track);
    const prev = $('.prev', car);
    const next = $('.next', car);
    const dotsBox = $('.car-dots', car);
    dotsBox.innerHTML = slidesC.map(() => '<i></i>').join('');
    const dotsC = $$('i', dotsBox);
    let ticking = false;
    function update() {
      const w = track.clientWidth || 1;
      const idx = Math.round(track.scrollLeft / w);
      dotsC.forEach((d, i) => d.classList.toggle('on', i === idx));
      prev.disabled = idx <= 0;
      next.disabled = idx >= slidesC.length - 1;
      ticking = false;
    }
    const go = (dir) => {
      const w = track.clientWidth;
      const idx = Math.round(track.scrollLeft / w) + dir;
      track.scrollTo({ left: Math.max(0, Math.min(slidesC.length - 1, idx)) * w, behavior: reduce ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    track.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- Suite tabs ---------- */
  const tabs = $$('.s-tab');
  function selectTab(key, focus) {
    tabs.forEach((t) => {
      const on = t.dataset.tab === key;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    $$('.suite-panel').forEach((p) => { p.hidden = p.id !== 'panel-' + key; });
    $$('.suite-panel:not([hidden]) [data-carousel]').forEach((c) => window.dispatchEvent(new Event('resize')));
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t.dataset.tab));
    t.addEventListener('keydown', (e) => {
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      if (j !== null) { e.preventDefault(); selectTab(tabs[j].dataset.tab, true); }
    });
  });

  /* ---------- Policies accordion (exclusive) ---------- */
  const details = $$('#acc details');
  details.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) details.forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* ---------- Availability + savings calculator ---------- */
  const SUITES = {
    olive:  { name: 'Olive Garden Süit',   short: 'Olive Garden',   option: 'Olive Garden Süit (€240/gece)',   rate: 240, total: 6, freeTransfer: false },
    aegean: { name: 'Aegean Terrace Süit', short: 'Aegean Terrace', option: 'Aegean Terrace Süit (€330/gece)', rate: 330, total: 5, freeTransfer: false },
    villa:  { name: 'Solis Pool Villa',    short: 'Solis Pool Villa', option: 'Solis Pool Villa (€520/gece)',  rate: 520, total: 3, freeTransfer: true },
  };
  const ORDER = ['olive', 'aegean', 'villa'];
  const TRANSFER = 65;
  const OTA_FACTOR = 0.88; // doğrudan = aracı × 0,88
  const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const MON_S = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const DOW_S = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

  const mk = (y, m, d) => new Date(y, m, d, 12);
  const addDays = (dt, n) => mk(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
  const key = (dt) => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  const diffDays = (a, b) => Math.round((b - a) / 86400000);
  const fmtShort = (dt) => dt.getDate() + ' ' + MON_S[dt.getMonth()];
  const fmtLong = (dt) => dt.getDate() + ' ' + MONTHS[dt.getMonth()] + ' ' + dt.getFullYear();
  const fmtEur = (n) => '€' + Math.round(n).toLocaleString('tr-TR');

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  // Deterministik sahte müsaitlik: gece başına kalan oda sayısı
  function roomsLeft(suite, dt) {
    const r = hash(key(dt) + suite) % 100;
    const dow = dt.getDay();
    const wk = dow === 5 || dow === 6;
    const peak = dt.getMonth() >= 5 && dt.getMonth() <= 8;
    const t0 = (wk ? 24 : 9) + (peak ? 10 : 0);
    const t1 = (wk ? 48 : 27) + (peak ? 12 : 0);
    if (r < t0) return 0;
    if (r < t1) return 1;
    return Math.min(SUITES[suite].total, 2 + (r % 3));
  }
  function statusFor(suite, start, end) {
    let min = 99;
    for (let d = start; d < end; d = addDays(d, 1)) min = Math.min(min, roomsLeft(suite, d));
    return min === 0 ? 'full' : (min === 1 ? 'last' : 'ok');
  }

  const today = mk(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
  const minDate = addDays(today, 1);
  const maxDate = addDays(today, 330);
  const state = { start: null, end: null, hover: null, suite: 'aegean', view: mk(today.getFullYear(), today.getMonth(), 1) };

  const el = {
    months: $('#calMonths'), range: $('#calRange'), prev: $('#calPrev'), next: $('#calNext'),
    avDates: $('#avDates'), avNights: $('#avNights'), avRows: $$('.av-row'),
    title: $('#calcTitle'), dates: $('#calcDates'), rate: $('#calcRate'), stay: $('#calcStay'),
    ota: $('#calcOta'), save: $('#calcSave'), total: $('#calcTotal'),
    tRow: $('#calcTransferRow'), tLabel: $('#calcTransferLabel'), tVal: $('#calcTransferVal'), tHint: $('#calcTransferHint'), tCheck: $('#calcTransfer'),
    book: $('#calcBook'), hsIn: $('#hsIn'), hsOut: $('#hsOut'),
  };

  function buildMonth(y, m) {
    const first = mk(y, m, 1);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(y, m + 1, 0).getDate();
    let html = '<div class="cal-month"><h4>' + MONTHS[m] + ' ' + y + '</h4><div class="cal-grid" role="grid">';
    ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].forEach((d) => { html += '<div class="cal-dow" aria-hidden="true">' + d + '</div>'; });
    for (let i = 0; i < offset; i++) html += '<span class="cal-day is-blank"></span>';
    for (let d = 1; d <= count; d++) {
      const dt = mk(y, m, d);
      const disabled = dt < minDate || dt > maxDate;
      const left = disabled ? 1 : roomsLeft(state.suite, dt);
      const cls = ['cal-day'];
      const { start, end } = state;
      const hov = state.hover;
      const effEnd = end || (start && hov && hov > start ? hov : null);
      if (start && +dt === +start) { cls.push('is-start'); if (effEnd) cls.push('has-end'); }
      if (effEnd && +dt === +effEnd) cls.push('is-end');
      if (start && effEnd && dt > start && dt < effEnd) cls.push('in-range');
      if (!disabled && left === 1) cls.push('is-last');
      if (!disabled && left === 0) cls.push('is-full');
      const lbl = DOW_S[dt.getDay()] + ' ' + fmtLong(dt) + (disabled ? ', seçilemez' : (left === 0 ? ', seçili süit dolu' : (left === 1 ? ', seçili süitte son oda' : '')));
      const sel = (start && +dt === +start) || (end && +dt === +end);
      html += '<button type="button" class="' + cls.join(' ') + '" data-date="' + key(dt) + '"' + (disabled ? ' disabled' : '') + ' aria-label="' + lbl + '" aria-pressed="' + (sel ? 'true' : 'false') + '"><span class="d-n">' + d + '</span></button>';
    }
    html += '</div></div>';
    return html;
  }

  function renderCal() {
    const y = state.view.getFullYear(), m = state.view.getMonth();
    const n = mk(y, m + 1, 1);
    el.months.innerHTML = buildMonth(y, m) + buildMonth(n.getFullYear(), n.getMonth());
    const twoUp = window.matchMedia('(min-width: 641px)').matches;
    el.range.textContent = twoUp
      ? (MONTHS[m] + ' – ' + MONTHS[n.getMonth()] + ' ' + n.getFullYear())
      : (MONTHS[m] + ' ' + y);
    el.prev.disabled = y === today.getFullYear() && m === today.getMonth();
    const lim = mk(maxDate.getFullYear(), maxDate.getMonth(), 1);
    el.next.disabled = +mk(y, m + (twoUp ? 2 : 1), 1) > +lim;
    document.querySelectorAll('.quick-nights [data-q]').forEach((b) => {
      b.classList.toggle('is-active', !!(state.start && state.end && diffDays(state.start, state.end) === Number(b.dataset.q)));
    });
  }

  function priceFor(suite, nights) {
    const s = SUITES[suite];
    const stay = s.rate * nights;
    const ota = Math.round(stay / OTA_FACTOR);
    return { stay, ota, save: ota - stay };
  }

  function renderPlan() {
    const { start, end } = state;
    const has = start && end;
    const nights = has ? diffDays(start, end) : 0;
    const set = (r, n) => { if (r && r.el) r.el.textContent = n; };

    // Hero strip
    el.hsIn.textContent = start ? DOW_S[start.getDay()] + ', ' + fmtShort(start) : 'Tarih seçin';
    el.hsOut.textContent = end ? DOW_S[end.getDay()] + ', ' + fmtShort(end) : 'Tarih seçin';

    if (!has) {
      el.avDates.textContent = start ? fmtShort(start) + ' → ?' : 'Tarih seçin';
      el.avNights.textContent = start ? 'Şimdi çıkış gününü seçin' : 'Giriş gününü seçin';
      el.avRows.forEach((r) => {
        r.dataset.status = 'pending';
        $('[data-state]', r).textContent = '—';
        $('[data-price]', r).textContent = 'gecelik ' + fmtEur(SUITES[r.dataset.suite].rate);
      });
      el.title.textContent = SUITES[state.suite].name;
      el.dates.textContent = 'Fiyat için giriş ve çıkış tarihini seçin';
      el.rate.textContent = '—'; el.stay.textContent = '—'; el.ota.textContent = '—'; el.save.textContent = '—'; el.total.textContent = '—';
      el.tRow.hidden = true;
      el.book.disabled = true;
      el.book.textContent = 'Önce tarih seçin';
      return;
    }

    el.avDates.textContent = fmtShort(start) + ' → ' + fmtShort(end);
    el.avNights.textContent = nights + ' gece · ' + DOW_S[start.getDay()] + ' – ' + DOW_S[end.getDay()];

    const statuses = {};
    ORDER.forEach((k) => { statuses[k] = statusFor(k, start, end); });
    if (statuses[state.suite] === 'full') {
      const alt = ORDER.find((k) => statuses[k] !== 'full');
      if (alt) state.suite = alt;
    }
    el.avRows.forEach((r) => {
      const k = r.dataset.suite;
      const st = statuses[k];
      const p = priceFor(k, nights);
      r.dataset.status = st;
      $('[data-state]', r).textContent = st === 'full' ? 'Dolu' : (st === 'last' ? 'Son 1 oda' : 'Müsait');
      $('[data-price]', r).textContent = fmtEur(p.stay);
      const active = k === state.suite && st !== 'full';
      r.classList.toggle('is-active', active);
      r.setAttribute('aria-checked', String(active));
      r.setAttribute('aria-disabled', String(st === 'full'));
    });

    const allFull = ORDER.every((k) => statuses[k] === 'full');
    const s = SUITES[state.suite];
    const p = priceFor(state.suite, nights);
    const tCost = el.tCheck.checked && !s.freeTransfer ? TRANSFER : 0;
    el.title.textContent = s.name;
    el.dates.textContent = fmtLong(start) + ' – ' + fmtLong(end) + ' · ' + nights + ' gece';
    el.rate.textContent = nights + ' gece × ' + fmtEur(s.rate);
    el.stay.textContent = fmtEur(p.stay);
    el.ota.textContent = fmtEur(p.ota);
    el.save.textContent = '−' + fmtEur(p.save);
    el.total.textContent = fmtEur(p.stay + tCost);
    el.tRow.hidden = !el.tCheck.checked;
    el.tLabel.textContent = s.freeTransfer ? 'Gidiş dönüş VIP transfer' : 'Tek yön transfer';
    el.tVal.textContent = s.freeTransfer ? 'Dahil' : fmtEur(tCost);
    el.tHint.textContent = s.freeTransfer ? 'Gidiş dönüş fiyata dahil' : 'Tek yön ' + fmtEur(TRANSFER);
    el.book.disabled = allFull;
    el.book.textContent = allFull ? 'Bu tarihler dolu, başka tarih deneyin' : 'Bu planla talep oluştur →';
    if (allFull) el.total.textContent = '—';
  }

  function renderAll() { renderCal(); renderPlan(); }

  function pickDate(dt) {
    if (!state.start || state.end || dt <= state.start) {
      state.start = dt; state.end = null; state.hover = null;
    } else {
      state.end = dt;
      if (diffDays(state.start, dt) > 21) state.end = addDays(state.start, 21);
    }
    renderAll();
  }

  el.months.addEventListener('click', (e) => {
    const b = e.target.closest('.cal-day[data-date]');
    if (!b || b.disabled) return;
    const [y, m, d] = b.dataset.date.split('-').map(Number);
    pickDate(mk(y, m - 1, d));
  });
  el.months.addEventListener('mouseover', (e) => {
    if (!state.start || state.end) return;
    const b = e.target.closest('.cal-day[data-date]');
    if (!b || b.disabled) return;
    const [y, m, d] = b.dataset.date.split('-').map(Number);
    const h = mk(y, m - 1, d);
    if (!state.hover || +state.hover !== +h) { state.hover = h; renderCal(); }
  });
  el.months.addEventListener('mouseleave', () => { if (state.hover) { state.hover = null; renderCal(); } });
  el.prev.addEventListener('click', () => { state.view = mk(state.view.getFullYear(), state.view.getMonth() - 1, 1); renderCal(); });
  el.next.addEventListener('click', () => { state.view = mk(state.view.getFullYear(), state.view.getMonth() + 1, 1); renderCal(); });
  window.addEventListener('resize', () => renderCal());
  $('#calClear').addEventListener('click', () => { state.start = null; state.end = null; state.hover = null; renderAll(); });

  document.querySelectorAll('.quick-nights [data-q]').forEach((b) => b.addEventListener('click', () => {
    if (!state.start) state.start = defaultStart();
    state.end = addDays(state.start, Number(b.dataset.q));
    state.view = mk(state.start.getFullYear(), state.start.getMonth(), 1);
    renderAll();
  }));

  el.avRows.forEach((r) => r.addEventListener('click', () => {
    if (r.dataset.status === 'full') return;
    state.suite = r.dataset.suite;
    renderAll();
  }));
  el.tCheck.addEventListener('change', renderPlan);

  el.book.addEventListener('click', () => {
    if (!state.start || !state.end) return;
    const s = SUITES[state.suite];
    const nights = diffDays(state.start, state.end);
    const p = priceFor(state.suite, nights);
    const tr = el.tCheck.checked ? ' · ' + el.tLabel.textContent.toLowerCase() : '';
    const note = 'Giriş: ' + fmtLong(state.start) + ' · Çıkış: ' + fmtLong(state.end) + ' · ' + nights + ' gece' + tr +
      '\nÖrnek toplam: ' + el.total.textContent + ' (aracı platforma göre ' + fmtEur(p.save) + ' tasarruf)\n';
    if (window.DEMO_OPEN_BOOKING) window.DEMO_OPEN_BOOKING(s.option, note);
  });

  // Süit kartından "Tarih seç"
  $$('[data-pick-suite]').forEach((b) => b.addEventListener('click', () => {
    state.suite = b.dataset.pickSuite;
    renderAll();
    const t = document.getElementById('musaitlik');
    t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));

  // Varsayılan: en az 2 hafta sonrası, 3 gece, üç süit de müsait bir cuma
  function defaultStart() {
    let d = addDays(today, 16);
    for (let i = 0; i < 120; i++) {
      const e = addDays(d, 3);
      if (d.getDay() === 5 && ORDER.every((k) => statusFor(k, d, e) === 'ok')) return d;
      d = addDays(d, 1);
    }
    return addDays(today, 16);
  }
  // Bir süit "son oda" gösterilsin diye hafta içi başlangıçları da tara
  function pickInitial() {
    let d = addDays(today, 16);
    for (let i = 0; i < 150; i++) {
      const e = addDays(d, 3);
      const sts = ORDER.map((k) => statusFor(k, d, e));
      if (d.getDay() === 5 && sts.every((s) => s !== 'full') && sts.filter((s) => s === 'last').length === 1 && statusFor('aegean', d, e) !== 'full') return d;
      d = addDays(d, 1);
    }
    return defaultStart();
  }
  const initial = pickInitial();
  state.start = initial;
  state.end = addDays(initial, 3);
  state.view = mk(initial.getFullYear(), initial.getMonth(), 1);
  renderAll();

  // Ay başlangıcı geçmişte kalmasın
  if (+state.view < +mk(today.getFullYear(), today.getMonth(), 1)) state.view = mk(today.getFullYear(), today.getMonth(), 1);
})();
