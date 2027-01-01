window.DEMO_CONFIG = {
  otomoKey: 'otm_m_YHSDC-LAuG5hhdZpYnCHun6eCke8zcNAPq_0XMFzM',
  brand: 'Apex Auto Atelier',
  sector: 'Otomotiv · PPF & Detailing',
  consoleTitle: 'Apex Stüdyo Asistanı',
  placeholder: 'Araç modeli, saten mat PPF, garanti veya bayi teslim sor…',
  barButton: 'Stüdyoya Sor →',
  dockText: 'PPF, seramik kaplama veya aracınıza özel süre sor…',
  welcome: 'Hoş geldiniz! **Apex Auto Atelier** PPF boya koruma, seramik kaplama, elektrikli araç (EV) uygulamaları ve teslim süreleri hakkında her şeyi sorabilirsiniz.',
  bookingTitle: 'Stüdyo Randevu & Fiyat Talebi',
  bookingSubtitle: 'Araç marka/modelinizi paylaşın, aynı gün net teklif ve randevu tarihi iletelim.',
  bookingServiceLabel: 'İlgilendiğiniz Uygulama',
  bookingOptions: [
    'PPF & Koruma Randevusu',
    'Tam Gövde PPF Uygulaması',
    'Boya Düzeltme & Seramik',
    'Elektrikli Araç (EV) Koruma',
    'Cam Filmi & İç Koruma',
    'Bayiden / Adresten Teslim PPF',
  ],
  bookingNoteLabel: 'Araç marka, model, yıl ve tercih ettiğiniz bitiş (parlak / mat)',
  bookingNotePlaceholder: 'Örn. 2026 Porsche Taycan, tam gövde saten mat PPF düşünüyorum.',
  bookingSubmit: 'Teklif & Randevu İste',
  bookingCta: 'Aracınız için teklif alın',
  fallbackSection: { label: 'Koruma haritasına git', href: '#koruma' },
  chips: [
    { label: 'Tam gövde PPF kaç gün sürer?', prompt: 'Tam gövde PPF uygulaması kaç gün sürer ve garanti neyi kapsar?' },
    { label: 'Mat (saten) PPF mümkün mü?', prompt: 'Parlak aracı saten mat görünüme çeviren PPF yapıyor musunuz?' },
    { label: 'Elektrikli araç (Tesla/Taycan)', prompt: 'Elektrikli araçlarda sensör ve kameralar zarar görür mü?' },
    { label: 'Bayiden sıfır araç teslim', prompt: 'Yeni aldığım aracı bayiden doğrudan aldırabilir miyim?' },
  ],
  index: [
    { title: 'Araç Koruma Konfigüratörü', desc: 'Araç sınıfı × PPF/Seramik süre ve bütçe bandı', href: '#koruma', keywords: 'harita kapsam kaput on paket konfigurator fiyat hesapla paket suv coupe' },
    { title: 'Tam Gövde Şeffaf & Mat PPF', desc: '200 mikron · 10 yıl garanti · 3–4 iş günü', href: '#koruma', keywords: 'ppf boya koruma mat saten seffaf film garanti' },
    { title: 'Polisaj & 9H Seramik Kaplama', desc: 'Boya düzeltme + 5 yıl hidrofobik koruma', href: '#koruma', keywords: 'seramik polisaj cizik boya parlaklik' },
    { title: 'Boya Düzeltme Önce / Sonra', desc: 'Swirl ve hologram giderimini sürükleyerek görün', href: '#fark', keywords: 'once sonra swirl hologram cizik polisaj duzeltme' },
    { title: 'Uygulama Süreci · 6 Aşama', desc: 'Teslim almadan teslime gün gün takvim', href: '#surec', keywords: 'surec takvim asama ir kurleme teslim alma' },
    { title: 'Sık Sorulan Sorular', desc: 'Garanti, yıkama, seramik ve sensör uyumu', href: '#sss', keywords: 'sss soru yikama seramik fark fiyat' },
    { title: 'Stüdyo · Maslak Konum', desc: 'Atatürk Oto Sanayi 2. Kısım, randevu ile', href: '#studyo', keywords: 'adres konum maslak yol tarifi telefon saat' },
    { title: 'Bayiden Kapalı Çekici Teslim', desc: 'İstanbul içi sıfır araç taşıma hizmeti', href: '#garanti', keywords: 'bayi sifir arac cekici teslim istanbul' },
  ],
  kb: [
    {
      patterns: ['ppf', 'kac gun', 'garanti', 'sure', 'tam govde'],
      reply: '**Tam gövde PPF uygulaması** araç sınıfına göre **3–4 iş günü** sürer:\n• Boya üstünde asla maket bıçağı kullanılmaz; tüm parçalar aracınızın birebir dijital şablonundan kesilir.\n• Sararma, çatlama ve kalkmaya karşı **10 yıl yazılı garanti** verilir; kılcal çizikler güneş ısısıyla kendini onarır.',
      actions: [
        { label: 'Aracınız için PPF teklifi alın', booking: true, service: 'Tam Gövde PPF Uygulaması' },
        { label: 'Konfigüratörde hesapla', href: '#koruma' },
      ],
    },
    {
      patterns: ['mat', 'saten', 'stealth', 'renk'],
      reply: 'Evet! **Saten Mat PPF** ile aracınızın orijinal parlak rengini bozmadan fabrika çıkışlı ipeksi mat görünüme çevirebilirsiniz.\n• Boyaya tamamen zararsızdır, istendiğinde söküldüğünde altındaki orijinal boya sıfır kondisyonda kalır.',
      actions: [
        { label: 'Saten Mat PPF teklifi iste', booking: true, service: 'Tam Gövde PPF Uygulaması', note: 'Saten Mat PPF için fiyat ve süre rica ediyorum.' },
      ],
    },
    {
      patterns: ['elektrikli', 'ev', 'tesla', 'taycan', 'togg', 'sensor', 'kamera'],
      reply: 'Elektrikli araçlarda tüm **park sensörleri, kameralar ve radar yüzeyleri** bilgisayar kesimli özel kalıplarla birebir açık bırakılır:\n• Sürüş destek sistemleri (Autopilot/ADAS) %100 sorunsuz çalışmaya devam eder.\n• Stüdyomuz yüksek voltajlı araçlara uygun yalıtımlı temizlik protokolü kullanır.',
      actions: [
        { label: 'EV koruma randevusu al', booking: true, service: 'Elektrikli Araç (EV) Koruma' },
      ],
    },
    {
      patterns: ['bayi', 'sifir', 'cekici', 'teslim', 'adres'],
      reply: 'Yeni aracınızı trafiğe çıkmadan **bayiden veya adresinizden kapalı araç taşıyıcıyla** alıp koruma uygulaması sonrası yine kapalı teslim ediyoruz.\n• Böylece ilk kilometrede taş izi riskini tamamen sıfırlamış olursunuz.',
      actions: [
        { label: 'Bayiden teslim randevusu planla', booking: true, service: 'Bayiden / Adresten Teslim PPF' },
      ],
    },
  ],
};

/* ===== Apex Auto Atelier · interactive page logic ===== */
(function () {
  'use strict';
  var doc = document;
  doc.documentElement.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };

  /* ---------- Scroll reveal ---------- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (el) { rio.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Header: solid on scroll, mobile menu, active link ---------- */
  var head = $('#siteHead');
  function onScroll() { if (head) head.classList.toggle('is-solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var menuBtn = $('#menuBtn');
  var nav = $('#navLinks');
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    if (head && open) head.classList.add('is-solid');
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  $$('#navLinks a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  var links = $$('#navLinks a');
  var secs = links.map(function (a) { return $(a.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var nio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var idx = secs.indexOf(e.target);
        links.forEach(function (l, i) { l.classList.toggle('is-active', i === idx); });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    secs.forEach(function (s) { if (s) nio.observe(s); });
  }

  /* ---------- Number tween ---------- */
  function tween(from, to, ms, cb) {
    if (reduce || from === to) { cb(to); return; }
    var t0 = performance.now();
    (function step(t) {
      var k = Math.min(1, (t - t0) / ms);
      var e = 1 - Math.pow(1 - k, 3);
      cb(Math.round(from + (to - from) * e));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* hero telemetry count-up */
  $$('[data-count]').forEach(function (el) {
    var to = parseInt(el.getAttribute('data-count'), 10);
    if (reduce || isNaN(to)) return;
    el.textContent = '0';
    setTimeout(function () { tween(0, to, 1400, function (v) { el.textContent = v; }); }, 500);
  });

  /* ---------- Configurator + coverage map ---------- */
  (function () {
    var CLASSES = {
      coupe: { label: 'Coupe / Sedan', mult: 1.0, extraDays: 0, extraSpec: 'Sökümsüz içe kıvrımlı kenar işçiliği' },
      suv: { label: 'Lüks SUV', mult: 1.18, extraDays: 1, extraSpec: 'Geniş panel ve tavan rayı için özel dijital kalıp' },
      ev: { label: 'Elektrikli (EV)', mult: 1.08, extraDays: 0, extraSpec: 'Autopilot / ADAS kamera ve radar sensör uyumu (yeşil noktalar açık bırakılır)' }
    };
    var COV = {
      hood: {
        label: 'Kaput & Tampon PPF', service: 'PPF & Koruma Randevusu', thick: '200 µm TPU', days: [1, 2], warranty: '10 Yıl',
        min: 780, max: 980, pct: 18, ppf: true, pctLabel: 'Film altındaki yüzey',
        checks: ['Kaput ve ön tamponda kesintisiz 200 µm film; taş izine en açık bölge korunur', 'Boya üzerinde sıfır maket bıçağı (%100 dijital şablon)', 'Teslimden 30 gün sonra ücretsiz kenar kontrolü ve yıkama']
      },
      front: {
        label: 'Ön Paket PPF + 9H Seramik', service: 'PPF & Koruma Randevusu', thick: '200 µm Ön + 9H', days: [2, 3], warranty: '10 Yıl · 5 Yıl',
        min: 1350, max: 1650, pct: 34, ppf: true, cer: true, pctLabel: 'Film altındaki yüzey (+ gövde seramik)',
        checks: ['Kaput, ön tampon, çamurluklar, farlar ve aynalarda tam 200 µm PPF', 'Kalan tüm panellerde 2 aşamalı polisaj + 9H seramik kaplama', 'Taş izine en açık bölgelerde tam fiziksel darbe koruması']
      },
      full: {
        label: 'Tam Gövde PPF', service: 'Tam Gövde PPF Uygulaması', thick: '200 µm TPU', days: [3, 4], warranty: '10 Yıl',
        min: 2600, max: 3000, pct: 100, ppf: true, pctLabel: 'Film altındaki yüzey',
        checks: ['Her panel film altında; kenarlar panel içine sarılır', 'Güneş ısısıyla kılcal çizik kendini onarır (self-healing)', 'Teslimden 30 gün sonra ücretsiz kenar kontrolü ve yıkama']
      },
      ceramic: {
        label: 'Seramik-Only · Düzeltme & 9H', service: 'Boya Düzeltme & Seramik', thick: 'Çift Kat 9H', days: [2, 2], warranty: '5 Yıl',
        min: 680, max: 880, pct: 100, cer: true, pctLabel: 'Seramik kaplı yüzey',
        checks: ['Mikron ölçümüyle 2 aşamalı hologram ve hare giderici boya düzeltme', 'Çift katman 9H hidrofobik seramik + jant yüzeyi ve cam su itici', 'Tozsuz kabinde kızılötesi (IR) kürleme']
      }
    };
    var state = { cls: 'coupe', cov: 'full', fin: 'gloss' };
    var shown = { min: 2600, max: 3000 };

    var svg = $('#diagSvg');
    if (!svg) return;
    var el = {
      title: $('#cfg-title'), thick: $('#cfg-thick'), days: $('#cfg-days'), war: $('#cfg-warranty'),
      price: $('#cfg-price'), checks: $('#cfg-checks'), book: $('#cfg-book-btn'), note: $('#finNote'),
      mode: $('#diagMode'), cls: $('#diagClass'), pct: $('#covPct'), pctLabel: $('#covLabel'), fill: $('#covFill'), scan: $('#scanBar')
    };
    var zones = $$('.zone', svg);
    var ZONE_ON = {
      hood: ['z-hood', 'z-bumper'],
      front: ['z-hood', 'z-bumper', 'z-fender', 'z-light', 'z-mirror'],
      full: ['z-hood', 'z-bumper', 'z-fender', 'z-light', 'z-mirror', 'z-roof', 'z-door', 'z-quarter', 'z-trunk', 'z-rear'],
      ceramic: ['z-hood', 'z-bumper', 'z-fender', 'z-light', 'z-mirror', 'z-roof', 'z-door', 'z-quarter', 'z-trunk', 'z-rear']
    };

    function fmt(n) { return '€' + n.toLocaleString('tr-TR'); }
    function r50(n) { return Math.round(n / 50) * 50; }
    function flash(id) {
      var m = $(id); if (!m) return;
      m.classList.add('tick'); setTimeout(function () { m.classList.remove('tick'); }, 600);
    }

    function render(animate) {
      var c = CLASSES[state.cls], p = COV[state.cov];
      var satin = p.ppf && state.fin === 'satin';
      var dMin = p.days[0] + c.extraDays, dMax = p.days[1] + c.extraDays;
      var fm = satin ? 1.08 : 1;
      var pMin = r50(p.min * c.mult * fm), pMax = r50(p.max * c.mult * fm);
      var finLabel = !p.ppf ? '' : (satin ? ' · Saten Mat' : ' · Parlak');

      el.title.textContent = c.label + ' · ' + p.label + finLabel;
      el.thick.textContent = satin ? p.thick.replace('TPU', 'Saten TPU') : p.thick;
      el.days.textContent = dMin === dMax ? dMin + ' İş Günü' : dMin + '–' + dMax + ' İş Günü';
      el.war.textContent = p.warranty;
      tween(shown.min, pMin, 600, function (v) { shown.min = v; el.price.textContent = fmt(v) + ' – ' + fmt(shown.max); });
      tween(shown.max, pMax, 600, function (v) { shown.max = v; el.price.textContent = fmt(shown.min) + ' – ' + fmt(v); });

      el.checks.textContent = '';
      var list = p.checks.concat(satin ? ['Saten film: parmak izi ve leke tutmayan ipeksi mat yüzey'] : [], [c.extraSpec]);
      list.forEach(function (txt, i) {
        var li = doc.createElement('li'); li.textContent = txt;
        li.style.setProperty('--d', (i * 0.07) + 's'); el.checks.appendChild(li);
      });

      $$('[data-vclass]').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-vclass') === state.cls); b.setAttribute('aria-pressed', b.getAttribute('data-vclass') === state.cls); });
      $$('[data-cov]').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-cov') === state.cov); b.setAttribute('aria-pressed', b.getAttribute('data-cov') === state.cov); });
      $$('[data-vfin]').forEach(function (b) {
        b.classList.toggle('is-active', p.ppf && b.getAttribute('data-vfin') === state.fin);
        b.setAttribute('aria-pressed', p.ppf && b.getAttribute('data-vfin') === state.fin);
        b.disabled = !p.ppf;
      });
      el.note.textContent = p.ppf ? (satin ? 'Saten film, orijinal parlak boyayı söküldüğünde zarar görmeden mat gösterir.' : 'Parlak film boyanın derinliğini ve yansımasını korur.') : 'Seramik-only pakette bitiş boyanın kendisidir; PPF bitişi uygulanmaz.';

      /* diagram */
      svg.setAttribute('data-class', state.cls);
      svg.setAttribute('data-mode', !p.ppf ? 'ceramic' : (satin ? 'satin' : 'ppf'));
      el.mode.textContent = !p.ppf ? '9H SERAMİK' : (satin ? 'PPF · SATEN MAT' : 'PPF · PARLAK');
      el.cls.textContent = c.label;
      var on = ZONE_ON[state.cov];
      zones.forEach(function (z) {
        var hit = on.some(function (k) { return z.classList.contains(k); });
        z.classList.toggle('on', hit);
        z.classList.toggle('on-cer', false);
        if (state.cov === 'front' && !hit) z.classList.add('on-cer');
      });
      el.pctLabel.textContent = p.pctLabel;
      el.fill.classList.toggle('cer', !!p.cer && !p.ppf);
      el.fill.style.width = p.pct + '%';
      tween(parseInt(el.pct.getAttribute('data-v') || '100', 10), p.pct, 600, function (v) { el.pct.textContent = v + '%'; });
      el.pct.setAttribute('data-v', p.pct);

      if (animate) {
        ['#mThick', '#mDays', '#mWar'].forEach(flash);
        if (el.scan && !reduce) { el.scan.classList.remove('run'); void el.scan.getBoundingClientRect(); el.scan.classList.add('run'); }
      }
    }

    $$('[data-vclass]').forEach(function (b) { b.addEventListener('click', function () { state.cls = b.getAttribute('data-vclass'); render(true); }); });
    $$('[data-cov]').forEach(function (b) { b.addEventListener('click', function () { state.cov = b.getAttribute('data-cov'); render(true); }); });
    $$('[data-vfin]').forEach(function (b) { b.addEventListener('click', function () { if (b.disabled) return; state.fin = b.getAttribute('data-vfin'); render(true); }); });
    zones.forEach(function (z) {
      z.addEventListener('click', function () {
        var zn = z.getAttribute('data-zone');
        if (zn && COV[zn]) { state.cov = zn; render(true); }
      });
    });
    if (el.book) el.book.addEventListener('click', function () {
      var c = CLASSES[state.cls], p = COV[state.cov];
      var svc = state.cls === 'ev' ? 'Elektrikli Araç (EV) Koruma' : p.service;
      var fin = p.ppf ? (state.fin === 'satin' ? ', saten mat' : ', parlak') : '';
      var note = c.label + ' aracım için ' + p.label + fin + ' (' + el.price.textContent + ' bandı, ' + el.days.textContent + ') hakkında net teklif ve randevu talep ediyorum.';
      if (window.DEMO_OPEN_BOOKING) window.DEMO_OPEN_BOOKING(svc, note);
    });
    render(false);
  })();

  /* ---------- Before / after slider ---------- */
  (function () {
    var ba = $('#ba'), h = $('#baHandle');
    if (!ba || !h) return;
    var pos = 50, dragging = false;
    function set(p) {
      pos = Math.max(0, Math.min(100, p));
      ba.style.setProperty('--pos', pos + '%');
      h.setAttribute('aria-valuenow', Math.round(pos));
    }
    function fromEvent(e) {
      var r = ba.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
    }
    ba.addEventListener('pointerdown', function (e) {
      dragging = true; ba.classList.remove('anim');
      if (ba.setPointerCapture) { try { ba.setPointerCapture(e.pointerId); } catch (x) {} }
      fromEvent(e);
    });
    ba.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { ba.addEventListener(t, function () { dragging = false; }); });
    h.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 15 : 5;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { set(pos - step); e.preventDefault(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { set(pos + step); e.preventDefault(); }
      else if (e.key === 'Home') { set(0); e.preventDefault(); }
      else if (e.key === 'End') { set(100); e.preventDefault(); }
    });
    $$('[data-ba]').forEach(function (b) {
      b.addEventListener('click', function () {
        ba.classList.add('anim'); set(parseFloat(b.getAttribute('data-ba')));
        setTimeout(function () { ba.classList.remove('anim'); }, 800);
      });
    });
    /* intro hint: nudge once when it enters the viewport */
    if ('IntersectionObserver' in window && !reduce) {
      var hint = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        hint.disconnect();
        ba.classList.add('anim'); set(22);
        setTimeout(function () { set(62); }, 800);
        setTimeout(function () { set(50); }, 1600);
        setTimeout(function () { ba.classList.remove('anim'); }, 2500);
      }, { threshold: 0.6 });
      hint.observe(ba);
    }
    set(50);
  })();

  /* ---------- Process timeline ---------- */
  (function () {
    var list = $('#tlList'); if (!list) return;
    var steps = $$('.tl-step', list), imgs = $$('.tl-media img'), n = steps.length;
    var capL = $('#tlCapLabel'), capD = $('#tlCapDay');
    var days = ['Gün 0', 'Gün 0–1', 'Gün 1', 'Gün 2–3', 'Gün 3–4', 'Gün 4'];
    var cur = 0, timer = null, inView = false, userTouched = false;
    function go(i) {
      cur = i;
      steps.forEach(function (s, k) {
        s.classList.toggle('is-active', k === i);
        s.classList.toggle('is-done', k < i);
        var b = $('.tl-btn', s); if (b) b.setAttribute('aria-expanded', k === i ? 'true' : 'false');
      });
      imgs.forEach(function (im, k) { im.classList.toggle('on', k === i); });
      list.style.setProperty('--p', n > 1 ? i / (n - 1) : 0);
      if (capL) capL.textContent = 'Aşama 0' + (i + 1) + ' / 0' + n;
      if (capD) capD.textContent = days[i];
    }
    steps.forEach(function (s, i) {
      var b = $('.tl-btn', s);
      b.addEventListener('click', function () { userTouched = true; stop(); go(i); });
      b.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) { userTouched = true; stop(); go(i); } });
    });
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() { if (reduce || userTouched || timer) return; timer = setInterval(function () { go((cur + 1) % n); }, 4200); }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { inView = es[0].isIntersecting; if (inView) start(); else stop(); }, { threshold: 0.35 }).observe($('#tl'));
    }
    go(0);
  })();

  /* ---------- FAQ accordion ---------- */
  $$('.faq-item').forEach(function (it) {
    var b = $('.faq-q', it);
    b.addEventListener('click', function () {
      var open = !it.classList.contains('open');
      $$('.faq-item.open').forEach(function (o) { if (o !== it) { o.classList.remove('open'); $('.faq-q', o).setAttribute('aria-expanded', 'false'); } });
      it.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();
