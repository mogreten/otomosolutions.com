window.DEMO_CONFIG = {
  otomoKey: 'otm_aBkzGGOancNrLOai82MpZC43Zj6tPAhMOTTzp83ROlw',
  brand: 'Mera Şef Mutfağı',
  sector: 'Fine Dining Restoran',
  consoleTitle: 'Mera Masa & Sommelier Asistanı',
  placeholder: 'Alerjen, vegan tabaklar, şarap eşleşmesi veya grup yemeği sor…',
  barButton: 'Şefe Sor →',
  dockText: 'Bu akşamki masalar, glütensiz menü veya özel yemek sor…',
  welcome: 'Hoş geldiniz! **Mera Karaköy** menüsü, alerjen seçenekleri, şarap eşleşmesi veya 8–16 kişilik özel yemek odamız hakkında her şeyi sorabilirsiniz.',
  bookingTitle: 'Masa Rezervasyonu',
  bookingSubtitle: 'Karaköy restoranımızda masanızı hemen ayıralım.',
  bookingServiceLabel: 'Rezervasyon Tipi',
  bookingOptions: [
    'Akşam Masa Rezervasyonu',
    'Şefin Tadım Menüsü (6 Aşamalı)',
    'Özel Oda / Grup Yemeği (8–16 Kişi)',
    'Doğum Günü / Kutlama Masası',
  ],
  bookingNoteLabel: 'Kişi sayısı, saat ve alerjen notunuz',
  bookingNotePlaceholder: 'Örn. 4 kişi, 1 kişi glütensiz besleniyor.',
  bookingSubmit: 'Masanızı Ayırtın',
  bookingCta: 'Masa rezervasyonu yap',
  fallbackSection: { label: 'Menüye git', href: '#menu' },
  chips: [
    { label: 'Glütensiz & vegan tabaklar', prompt: 'Glütensiz ve vegan menü seçenekleriniz neler?' },
    { label: '12 kişilik iş yemeği', prompt: '12 kişilik özel grup / iş yemeği için odanız var mı?' },
    { label: 'Şefin tadım menüsü', prompt: 'Şefin tadım menüsü ve şarap eşleşmesi nasıl?' },
    { label: 'Bu akşam masa var mı?', prompt: 'Bu akşam 4 kişi için uygun masa var mı?' },
    { label: 'Vale ve otopark var mı?', prompt: 'Karaköy’de vale veya otopark imkânı var mı?' },
  ],
  index: [
    { title: 'Bu Akşamki Müsait Masa Saatleri', desc: '19:00 · 19:30 · 20:00 · 21:00 · 21:30', href: '#masalar', keywords: 'masa saat rezervasyon bugun aksam' },
    { title: 'Akşam Menüsü & Alerjen Filtresi', desc: 'Glütensiz, vegan ve imza tabaklar', href: '#menu', keywords: 'menu yemek glutensiz vegan kuzu levrek tatli' },
    { title: 'Şefin 6 Aşamalı Tadım Menüsü', desc: '₺2.850 kişi başı · şarap eşleşmesi +₺1.450', href: '#tadim', keywords: 'tadim menusu sarap eslesme fiyat asama' },
    { title: 'Özel Yemek Odası (8–16 kişi)', desc: 'Taş Oda · kurumsal ve kutlama yemekleri', href: '#ozel', keywords: 'ozel oda grup is yemegi kutlama dogum gunu' },
    { title: 'Şef Tezgâhı', desc: '20:00 seansı · 6 koltuk', href: '#tadim', keywords: 'sef tezgahi tezgah tadim' },
    { title: 'Mahzen & Sommelier', desc: '140 etiket · yerli butik bağlar', href: '#mahzen', keywords: 'sarap mahzen sommelier kadeh' },
    { title: 'Şef Aras Demirel', desc: 'Şefin hikâyesi', href: '#sef', keywords: 'sef hikaye aras demirel' },
  ],
  kb: [
    {
      patterns: ['glutensiz', 'vegan', 'vejetaryen', 'alerjen'],
      reply: 'Menümüzün neredeyse tamamı doğal olarak **glütensiz**dir:\n• **Vegan & Glütensiz:** Odun fırınında Karnabahar Steak (₺740) ve sebze başlangıçları.\n• **Glütensiz İmza Tabaklar:** Ege Levrek Crudo (₺680), 14 Saat Kuzu İncik (₺1.290), Kömürde Ahtapot (₺1.180) ve Yanık Sütlaç (₺420).',
      actions: [
        { label: 'Alerjen notuyla masa ayırt', booking: true, service: 'Akşam Masa Rezervasyonu', note: 'Glütensiz / vegan seçeneklerle ilgileniyoruz.' },
        { label: 'Menüde filtrele', href: '#menu' },
      ],
    },
    {
      patterns: ['grup', '12', 'is yemegi', 'ozel oda', 'kutlama'],
      reply: '**8–16 kişilik gruplar** için ses yalıtımlı özel yemek odamız bulunur. 6 aşamalı Şefin Tadım Menüsü (₺2.850/kişi) ve kurumsal faturalama sunulur.',
      actions: [{ label: 'Özel oda rezervasyonu iste', booking: true, service: 'Özel Oda / Grup Yemeği (8–16 Kişi)' }],
    },
    {
      patterns: ['tadim', 'sarap', 'eslesme', 'fiyat'],
      reply: '**6 aşamalı Şefin Tadım Menüsü** kişi başı **₺2.850**, 4 kadeh yerli butik bağ şarap eşleşmesi ise **+₺1.450**’dir.',
      actions: [{ label: 'Tadım menüsü ayırt', booking: true, service: 'Şefin Tadım Menüsü (6 Aşamalı)' }],
    },
    {
      patterns: ['vale', 'otopark', 'adres', 'karakoy', 'saat'],
      reply: 'Kemankeş Cad. No: 18, Karaköy’deyiz. **Kapıda vale hizmetimiz** her akşam 18:00–00:00 arasında aktiftir.',
      actions: [{ label: 'Bu akşam için masa ayırt', booking: true, service: 'Akşam Masa Rezervasyonu' }],
    },
  ],
};


(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var tl = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var book = function (service, note) {
    if (window.DEMO_OPEN_BOOKING) window.DEMO_OPEN_BOOKING(service, note);
  };

  /* ---------- shared state ---------- */
  var MAXP = 12;
  var state = { party: 2, wine: false, course: 0 };
  var listeners = [];
  function setParty(n) {
    state.party = Math.max(1, Math.min(MAXP, n));
    $$('[data-party]').forEach(function (box) {
      $('.step-val', box).textContent = state.party;
      $('[data-d="-1"]', box).disabled = state.party <= 1;
      $('[data-d="1"]', box).disabled = state.party >= MAXP;
    });
    listeners.forEach(function (fn) { fn(); });
  }
  $$('[data-party]').forEach(function (box) {
    $$('.step', box).forEach(function (b) {
      b.addEventListener('click', function () { setParty(state.party + parseInt(b.dataset.d, 10)); });
    });
  });

  /* ---------- header, nav, reveal ---------- */
  var head = $('.site-head');
  var burger = $('#burger');
  var nav = $('#nav');
  function onScroll() { head.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Gezinme menüsünü aç'); }
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Gezinme menüsünü kapat' : 'Gezinme menüsünü aç');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  var links = {};
  $$('.nav a[data-sec]').forEach(function (a) { links[a.dataset.sec] = a; });
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('active', k === e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (k) { var s = doc.getElementById(k); if (s) secObs.observe(s); });

    var rvObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rvObs.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    $$('.rv').forEach(function (el) { rvObs.observe(el); });
  } else {
    $$('.rv').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Bu akşam: live table picker ---------- */
  var d = new Date();
  if (d.getDay() === 1) d.setDate(d.getDate() + 1); // Pazartesi kapalı
  var dateLabel = d.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
  var todayIsService = new Date().getDay() !== 1;
  var dateEl = $('#tonight-date');
  dateEl.textContent = 'Canlı müsaitlik · ' + (todayIsService ? 'bu akşam, ' : 'yarın akşam, ') + dateLabel;

  var SLOTS = [
    { t: '18:30', area: 'Ana Salon', kind: 'table', c: [2, 2, 1] },
    { t: '19:00', area: 'Ana Salon', kind: 'table', c: [1, 2, 1] },
    { t: '19:30', area: 'Teras', kind: 'table', c: [2, 1, 0] },
    { t: '20:00', area: 'Şef Tezgâhı', kind: 'counter', seats: 4 },
    { t: '21:00', area: 'Ana Salon', kind: 'table', c: [1, 1, 2] },
    { t: '21:30', area: 'Teras', kind: 'table', c: [1, 2, 0] }
  ];
  function remaining(s, n) {
    if (s.kind === 'counter') return n <= s.seats ? s.seats : 0;
    var a = s.c[0], b = s.c[1], c = s.c[2];
    if (n <= 2) return a + b + c;
    if (n <= 4) return b + c;
    if (n <= 6) return c;
    return Math.floor(c / 2);
  }
  var grid = $('#slot-grid');
  var status = $('#slot-status');
  var partyNote = $('#party-note');
  var selected = null;
  function renderSlots() {
    var n = state.party, open = 0, html = '';
    SLOTS.forEach(function (s) {
      var left = remaining(s, n);
      var unit = s.kind === 'counter' ? 'koltuk' : 'masa';
      var dots = '';
      var total = Math.min(left, 6);
      for (var i = 0; i < total; i++) dots += '<i></i>';
      if (!left) dots = '<i class="off"></i>';
      var cls = 'slot' + (left ? '' : ' full') + (selected === s.t ? ' sel' : '');
      var lastOne = left > 0 && (s.kind === 'counter' ? left <= 2 : left === 1);
      var label = left
        ? (s.kind === 'counter' ? left + ' koltuk kaldı' : (left === 1 ? 'Son masa' : left + ' masa kaldı'))
        : 'Dolu · bekleme listesi';
      if (left) open++;
      html += '<button type="button" class="' + cls + '" data-slot="' + s.t + '" data-left="' + left + '">' +
        (lastOne ? '<span class="badge">Son ' + unit + '</span>' : '') +
        '<span class="t">' + s.t + '</span><span class="area">' + s.area + '</span>' +
        '<span class="dots" aria-hidden="true">' + dots + '</span>' +
        '<span class="left">' + label + '</span></button>';
    });
    grid.innerHTML = html;
    var who = n + ' kişilik';
    if (!open) {
      status.innerHTML = who + ' masa için tüm saatler dolu. Bekleme listesine yazılabilir veya <a href="#ozel">özel odamıza</a> göz atabilirsiniz.';
    } else {
      status.textContent = who + ' masa için ' + open + ' saat diliminde yer var.';
    }
    partyNote.textContent = n === 1 ? 'Tek kişilik masa: şef tezgâhı en keyiflisi.' :
      n > 6 ? 'Kalabalık grupta masaları birleştiriyoruz. 8 kişiden fazlası için özel oda daha rahat.' :
      n > 4 ? '5–6 kişi için büyük masalar sınırlıdır, erken saatleri öneririz.' :
      'İki ve dört kişilik masalar akşam boyu açıktır.';
  }
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.slot');
    if (!b) return;
    var s = SLOTS.filter(function (x) { return x.t === b.dataset.slot; })[0];
    var left = parseInt(b.dataset.left, 10);
    selected = s.t;
    renderSlots();
    var n = state.party;
    var note = left
      ? dateLabel + ', saat ' + s.t + ', ' + n + ' kişi, ' + s.area + ' için masa talebi.'
      : dateLabel + ', saat ' + s.t + ', ' + n + ' kişi, ' + s.area + ' — bekleme listesine yazılmak istiyorum.';
    book('Akşam Masa Rezervasyonu', note);
  });
  listeners.push(renderSlots);

  /* ---------- Tadım menüsü ---------- */
  var COURSES = [
    { n: 'Ateşte ekmek & isli tereyağı', k: 'Karşılama', d: 'Köy ekşi mayası odun ateşinde ısıtılır; yanında kül altında olgunlaşmış tereyağı ve ilk hasat zeytinyağı gelir.', w: 'Eşleşme bir sonraki aşamada başlar; karşılamada soğuk kaynak suyu ve ev yapımı kefir servis edilir.' },
    { n: 'Ege levreği crudo', k: '2. aşama · Deniz', d: 'Sabah tutulan levrek ince dilimlenir, fermente turunç suyu, rezene ve soğuk sıkım zeytinyağı ile tamamlanır.', w: 'Vasilaki · Bozcaada — mineral, taze ve tuzlu bir ilk kadeh.' },
    { n: 'Kömürde ahtapot ve fava', k: '3. aşama · Kömür', d: 'Yavaş haşlanıp kömürde mühürlenen ahtapot; sarı fava, deniz börülcesi ve sarımsaklı zeytinyağı ile.', w: 'Narince · Tokat — yuvarlak gövdeli, taş meyveli ikinci kadeh.' },
    { n: 'Odun fırınında karnabahar', k: '4. aşama · Fırın', d: 'Bütün pişen karnabahar dilimi, kavrulmuş tahin kreması, çıtır nohut, sumak ve nar ile (vegan).', w: 'İkinci kadeh bu aşamada da devam eder; tahinle şaşırtıcı bir uyum kurar.' },
    { n: '14 saat pişmiş kuzu incik', k: '5. aşama · Ocak', d: 'Gece boyu kısık ateşte pişen kuzu; karamelize arpacık, isli kereviz püresi ve nar ekşisi sosu.', w: 'Öküzgözü & Boğazkere · Elazığ — baharatlı, yapılı üçüncü kadeh.' },
    { n: 'Giresun fındıklı yanık sütlaç', k: '6. aşama · Tatlı', d: 'Yüzeyi ocakta yakılan sütlaç, kavrulmuş fındık pralin ve serin mandalina sorbe ile kapanış.', w: 'Geç hasat Çavuş · Bozcaada — balımsı, asidik dördüncü kadeh.' }
  ];
  var tabsEl = $('#course-tabs');
  var panel = $('#course-panel');
  var stack = $$('#tp-stack img');
  var tpN = $('#tp-n');
  var wineT = $('#wine-toggle');
  var amount = $('#pt-amount');
  var brk = $('#pt-break');
  tabsEl.innerHTML = COURSES.map(function (c, i) {
    return '<button type="button" role="tab" class="ctab" id="ct' + i + '" aria-selected="' + (i === 0) + '" aria-controls="course-panel" tabindex="' + (i ? -1 : 0) + '">0' + (i + 1) + '</button>';
  }).join('');
  var tabs = $$('.ctab', tabsEl);
  function renderCourse(focus) {
    var c = COURSES[state.course];
    tabs.forEach(function (t, i) { t.setAttribute('aria-selected', String(i === state.course)); t.tabIndex = i === state.course ? 0 : -1; });
    stack.forEach(function (im, i) { im.classList.toggle('on', i === state.course); });
    tpN.textContent = '0' + (state.course + 1);
    panel.setAttribute('aria-labelledby', 'ct' + state.course);
    panel.innerHTML = '<p class="cp-kicker">' + c.k + '</p><h3>' + c.n.replace(/&/g, '&amp;') + '</h3><p>' + c.d + '</p>' +
      '<p class="cp-wine' + (state.wine ? ' on' : '') + '"><b>' + (state.wine ? 'Kadeh' : 'Şarap eşleşmesi') + '</b><span>' + (state.wine ? c.w : 'Eşleşmeyi açarak bu aşamanın kadehini görün.') + '</span></p>';
    if (!reduce) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
    if (focus) tabs[state.course].focus();
  }
  function go(i, focus) { state.course = (i + COURSES.length) % COURSES.length; renderCourse(focus); }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { go(i); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1, true); }
      else if (e.key === 'Home') { e.preventDefault(); go(0, true); }
      else if (e.key === 'End') { e.preventDefault(); go(COURSES.length - 1, true); }
    });
  });
  $('#c-prev').addEventListener('click', function () { go(state.course - 1); });
  $('#c-next').addEventListener('click', function () { go(state.course + 1); });

  var shown = 0, tween = null;
  function total() { return (2850 + (state.wine ? 1450 : 0)) * state.party; }
  function renderPrice() {
    var per = 2850 + (state.wine ? 1450 : 0), target = total();
    brk.textContent = '₺' + tl(per) + ' × ' + state.party + ' kişi' + (state.wine ? ' (şarap eşleşmesi dahil)' : '');
    if (tween) cancelAnimationFrame(tween);
    if (reduce) { shown = target; amount.textContent = '₺' + tl(target); return; }
    var from = shown, t0 = performance.now();
    (function step(now) {
      var p = Math.min(1, (now - t0) / 450), e = 1 - Math.pow(1 - p, 3);
      shown = Math.round(from + (target - from) * e);
      amount.textContent = '₺' + tl(shown);
      if (p < 1) tween = requestAnimationFrame(step);
    })(t0);
  }
  shown = total();
  wineT.addEventListener('change', function () { state.wine = wineT.checked; renderCourse(); renderPrice(); });
  listeners.push(renderPrice);
  $('#tasting-book').addEventListener('click', function () {
    book('Şefin Tadım Menüsü (6 Aşamalı)', dateLabel + ' için ' + state.party + ' kişi, 6 aşamalı tadım menüsü' +
      (state.wine ? ' + şarap eşleşmesi' : '') + '. Tahmini toplam ₺' + tl(total()) + '.');
  });
  $('#counter-book').addEventListener('click', function () {
    book('Şefin Tadım Menüsü (6 Aşamalı)', dateLabel + ', saat 20:00 Şef Tezgâhı seansı için ' + Math.min(state.party, 4) + ' kişilik talep.');
  });

  /* ---------- À la carte ---------- */
  var dBtns = $$('.d-btn');
  var items = $$('.menu-item');
  var countEl = $('#menu-count');
  var emptyEl = $('#menu-empty');
  function applyDiet(f) {
    var vis = 0;
    items.forEach(function (it) {
      var tags = (it.dataset.tags || '').split(' ');
      it.hidden = f !== 'all' && tags.indexOf(f) === -1;
      if (!it.hidden) vis++;
    });
    $$('.course').forEach(function (c) { c.hidden = !$$('.menu-item:not([hidden])', c).length; });
    emptyEl.hidden = vis > 0;
    countEl.textContent = f === 'all' ? items.length + ' tabak listeleniyor.' : vis + ' tabak bu filtreye uyuyor.';
  }
  dBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      dBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      applyDiet(b.dataset.diet);
    });
  });
  applyDiet('all');

  var frameImgs = $$('#ma-frame img');
  var cap = $('#ma-cap');
  function preview(it) {
    if (!it.dataset.img) return;
    frameImgs.forEach(function (im) { im.classList.toggle('on', im.dataset.k === it.dataset.img); });
    cap.textContent = it.dataset.cap || '';
    items.forEach(function (x) { x.classList.toggle('hot', x === it); });
  }
  items.forEach(function (it) {
    if (!it.dataset.img) return;
    it.tabIndex = 0;
    it.addEventListener('mouseenter', function () { preview(it); });
    it.addEventListener('focus', function () { preview(it); });
    it.addEventListener('click', function () { preview(it); });
  });

  /* ---------- Özel oda planner ---------- */
  var range = $('#pl-range');
  var plOut = $('#pl-out');
  var plLayout = $('#pl-layout');
  var plTotal = $('#pl-total');
  var occ = 'İş yemeği';
  function layoutFor(n) {
    if (n <= 10) return 'Tek uzun masa, şef servisi ve ocağa bakan karşılama köşesi.';
    if (n <= 13) return 'Uzun masa düzeni; yemek öncesi taş kemer altında aperatif servisi.';
    return 'T düzeni, karşılama kokteyl alanı ve iki servis ekibi.';
  }
  function renderPlanner() {
    var n = parseInt(range.value, 10);
    plOut.textContent = n + ' kişi';
    plLayout.textContent = layoutFor(n);
    plTotal.textContent = '₺' + tl(n * 2850);
  }
  range.addEventListener('input', renderPlanner);
  $$('.chip').forEach(function (c) {
    c.addEventListener('click', function () {
      $$('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
      occ = c.dataset.occ;
    });
  });
  $('#pl-book').addEventListener('click', function () {
    var n = parseInt(range.value, 10);
    book('Özel Oda / Grup Yemeği (8–16 Kişi)', occ + ' için ' + n + ' kişilik Taş Oda talebi. Tadım menüsü ile tahmini ₺' + tl(n * 2850) + '.');
  });
  renderPlanner();

  /* ---------- init ---------- */
  renderCourse();
  setParty(2);
})();
