window.DEMO_CONFIG = {
  otomoKey: 'otm_y8xOUFlfBdlRYd1631Kr63Cg4LK1l-HHDvVKt5YCOjA',
  brand: 'Vela Studio',
  sector: 'Mimarlık & İç Mimarlık',
  consoleTitle: 'Vela Studio Proje Asistanı',
  placeholder: 'Anahtar teslim tadilat, proje süresi, 3D çizim veya keşif sor…',
  barButton: 'Sor →',
  dockText: 'Proje süreci, m² bütçesi veya keşif görüşmesi hakkında sor…',
  welcome: 'Merhaba! **Vela Studio** konut, ofis, villa ve galeri projelerimiz, anahtar teslim sürecimiz, m² bazlı bütçe aralıkları veya keşif görüşmesi hakkında doğrudan sorabilirsiniz.',
  bookingTitle: 'Mekân Keşif & Proje Görüşmesi',
  bookingSubtitle: 'Mimarlarımız mekânınız ve hedefleriniz için ücretsiz ön görüşme planlar.',
  bookingServiceLabel: 'Proje Türü',
  bookingOptions: [
    'Proje Keşif Görüşmesi',
    'Konut Tasarımı & Anahtar Teslim',
    'Ofis / Ticari Mekân Tasarımı',
    'Villa Yenileme & Uygulama',
    'Mağaza / Showroom Tasarımı',
    'Yalnızca 3D Konsept Proje',
  ],
  bookingNoteLabel: 'Yaklaşık m², şehir ve hedef teslim zamanı',
  bookingNotePlaceholder: 'Örn. 180 m² daire, Kadıköy, komple yenileme düşünüyoruz.',
  bookingSubmit: 'Keşif Talebi Gönder',
  bookingCta: 'Keşif görüşmesi talep et',
  fallbackSection: { label: 'Proje arşivine git', href: '#projeler' },
  chips: [
    { label: 'Anahtar teslim yapıyor musunuz?', prompt: 'Tasarım yanında anahtar teslim şantiye uygulaması da yapıyor musunuz?' },
    { label: 'Ortalama süre ne kadar?', prompt: 'Konut veya ofis projesi ortalama kaç hafta sürer?' },
    { label: 'Sadece 3D proje mümkün mü?', prompt: 'Uygulama olmadan sadece 3D iç mimari proje alabilir miyiz?' },
    { label: 'm² başına bütçe?', prompt: '150 m² bir daire için yaklaşık bütçe ne kadar olur?' },
  ],
  index: [
    { title: 'Tarabya Traverten Konut (310 m²)', desc: 'Anahtar teslim konut projesi · 14 hafta', href: '#projeler', keywords: 'konut ev daire tadilat anahtar teslim traverten tarabya' },
    { title: 'Levent Yatırım Ofisi (540 m²)', desc: 'Kurumsal ofis tasarımı · 11 hafta', href: '#projeler', keywords: 'ofis kurumsal ticari isyeri levent' },
    { title: 'Bodrum Kireçtaşı Villa (420 m²)', desc: 'Villa yenileme ve peyzaj · 18 hafta', href: '#projeler', keywords: 'villa bodrum yenileme peyzaj kirectasi havuz' },
    { title: 'Nişantaşı Sanat Galerisi (260 m²)', desc: 'Galeri ve showroom · 9 hafta', href: '#projeler', keywords: 'galeri magaza showroom nisantasi mikrocimento' },
    { title: 'Malzeme Paleti', desc: 'Projelerde kullandığımız gerçek malzemeler', href: '#malzeme', keywords: 'malzeme traverten mese sira bronz beton tas ahsap' },
    { title: 'Bütçe Tahmincisi', desc: 'm², kapsam ve seviyeye göre € aralığı', href: '#butce', keywords: 'butce fiyat maliyet m2 hesapla tahmin' },
    { title: '4 Fazlı Mimari Süreç', desc: 'Keşif, 3D konsept, sabit bütçe ve teslim', href: '#surec', keywords: 'surec nasil kesif 3d takvim hafta' },
    { title: 'Stüdyo & Ekip', desc: 'Kurucu ortaklar ve şantiye şefi', href: '#studyo', keywords: 'ekip mimar ic mimar studyo kimiz' },
    { title: 'Adres — Nispetiye Cad. Etiler', desc: 'Stüdyo adresi ve iletişim', href: '#iletisim', keywords: 'adres telefon etiler nerede iletisim' },
  ],
  kb: [
    {
      patterns: ['anahtar teslim', 'santiye', 'uygulama', 'tadilat'],
      reply: 'Evet, **hem tasarım hem anahtar teslim uygulama** hizmeti veriyoruz:\n• Kırım, tesisat, aydınlatma, özel mobilya üretimi ve şantiye kontrolünü kendi ekibimiz yönetir.\n• Başlamadan önce tüm kalemleri içeren **sabit bütçe ve haftalık teslim takvimi** çıkarılır.',
      actions: [
        { label: 'Keşif görüşmesi talep et', booking: true, service: 'Konut Tasarımı & Anahtar Teslim' },
        { label: '4 fazlı süreci gör', href: '#surec' },
      ],
    },
    {
      patterns: ['sure', 'kac hafta', 'ne kadar surer', 'teslim suresi', 'takvim'],
      reply: 'Proje büyüklüğüne göre ortalama takvimimiz:\n• **3D konsept ve uygulama projesi:** 3–4 hafta\n• **Daire / mağaza anahtar teslim:** 8–14 hafta\n• **Villa / geniş ofis:** 12–18 hafta\n\nSayfadaki bütçe tahmincisi, seçtiğiniz m² için süreyi de gösterir.',
      actions: [
        { label: 'Bütçe ve süre hesapla', href: '#butce' },
        { label: 'Takvim için görüşme planla', booking: true, service: 'Proje Keşif Görüşmesi' },
      ],
    },
    {
      patterns: ['sadece', '3d', 'cizim', 'konsept'],
      reply: 'Elbette. Kendi uygulama ekibinizle çalışmak isterseniz yalnızca **3D konsept, teknik uygulama projesi ve malzeme listesi** teslim ediyoruz. Gösterge fiyat **65–110 €/m²** arasındadır. Yurt dışı projelere uzaktan tasarım desteği de veriyoruz.',
      actions: [
        { label: '3D konsept proje talep et', booking: true, service: 'Yalnızca 3D Konsept Proje' },
      ],
    },
    {
      patterns: ['kesif', 'butce', 'fiyat', 'm2', 'teklif', 'maliyet', 'euro', 'ucret'],
      reply: 'İlk adım **ücretsiz ön görüşmedir**. Gösterge aralıklarımız:\n• **Sadece 3D proje:** 65–110 €/m²\n• **Tam anahtar teslim (tasarım dahil):** 1.100–1.850 €/m²\n\nAralık; malzeme seviyesine göre değişir. Yerinde keşiften sonra kesin rakam **sabit bütçe** olarak verilir.',
      actions: [
        { label: 'Bütçe tahmincisini aç', href: '#butce' },
        { label: 'Ücretsiz ön görüşme planla', booking: true, service: 'Proje Keşif Görüşmesi' },
      ],
    },
    {
      patterns: ['malzeme', 'traverten', 'mese', 'ahsap', 'tas', 'bronz', 'beton'],
      reply: 'Her projede **en fazla dört ana malzeme** kullanırız; örneğin Tarabya konutunda Denizli traverteni, fırçalanmış meşe, kireç sıva ve oksitli bronz. Palet bölümünde gerçek numune fotoğraflarını görebilirsiniz.',
      actions: [{ label: 'Malzeme paletini gör', href: '#malzeme' }],
    },
    {
      patterns: ['adres', 'nerede', 'etiler', 'telefon', 'iletisim', 'ofis nerede'],
      reply: 'Stüdyomuz **Nispetiye Cad., Etiler, İstanbul** adresinde. Hafta içi 09.30–18.30, cumartesi randevu ile çalışıyoruz. Telefon: **+90 212 555 24 08**.',
      actions: [{ label: 'Görüşme planla', booking: true, service: 'Proje Keşif Görüşmesi' }],
    },
  ],
};

/* Vela Studio — project archive, material palette, budget estimator, motion */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.classList.add('js');
  var A = '/demos/assets/ic-mimarlik';
  var $ = function (id) { return document.getElementById(id); };

  var MAT = {
    travertin: { img: A + '-mat-travertin.jpg' },
    mese: { img: A + '-mat-mese.jpg' },
    siva: { img: A + '-mat-siva.jpg' },
    bronz: { img: A + '-mat-bronz.jpg' },
    beton: { img: A + '-mat-beton.jpg' },
    kirectasi: { img: A + '-mat-kirectasi.jpg' },
    cam: { img: A + '-mat-cam.jpg' },
  };

  var PROJECTS = {
    tarabya: {
      code: 'VS-01', label: '01 / Tarabya', short: 'Tarabya',
      kicker: 'Konut · İstanbul', title: 'Tarabya Traverten Konut',
      desc: 'Boğaz ışığını mekânın merkezine alan honlu Denizli traverteni, gizli raylı ahşap çıtalı dolaplar ve el malası kireç sıva tavanlar.',
      note: 'Boğaz yönündeki dar açıklık, gün boyu duvarda hareket eden tek bir ışık çizgisi olarak tasarlandı. Mutfak adası tek blok taştan, dolaplar ise yüzeyle aynı düzlemde.',
      area: '310 m²', time: '14 hafta', year: '2024', scope: 'Anahtar teslim', scale: '1:50', service: 'Konut Tasarımı & Anahtar Teslim',
      gallery: [
        { src: A + '.jpg', cap: 'Mutfak & salon', alt: 'Tarabya konutunda traverten ada tezgâh, çıtalı ahşap dolaplar ve kireç sıvalı duvara düşen ışık', pos: '50% 60%' },
        { src: A + '-tarabya-dis.jpg', cap: 'Cephe', alt: 'Tarabya konutunun traverten kaplı cephesi, bronz doğramalar ve Boğaz manzarası', pos: '50% 55%' },
        { src: A + '-tarabya-banyo.jpg', cap: 'Banyo', alt: 'Tek blok traverten küvet ve duvar kaplamalı banyo', pos: '50% 55%' },
      ],
      mats: [
        { k: 'travertin', name: 'Denizli Traverteni', spec: 'Honlu mat · 2 cm' },
        { k: 'mese', name: 'Fırçalanmış Meşe', spec: 'Doğal yağ bitiş' },
        { k: 'siva', name: 'Mineral Kireç Sıva', spec: 'El malası doku' },
        { k: 'bronz', name: 'Oksitli Bronz', spec: 'Özel profil detay' },
      ],
    },
    levent: {
      code: 'VS-02', label: '02 / Levent', short: 'Levent',
      kicker: 'Kurumsal ofis · İstanbul', title: 'Levent Yatırım Ofisi',
      desc: 'Yüksek akustik mahremiyet gerektiren yönetici odaları, füme cam toplantı kabinleri ve meşe çıtalı panellerle dengelenmiş brüt beton tavanlar.',
      note: 'Koridor, şehre bakan tek bir perspektif olarak kurgulandı: solda sıcak ahşap, sağda karanlık cam. Toplantı küpleri ses yalıtımını bozmadan mekânın bütünlüğünü korur.',
      area: '540 m²', time: '11 hafta', year: '2023', scope: 'Tasarım + uygulama', scale: '1:100', service: 'Ofis / Ticari Mekân Tasarımı',
      gallery: [
        { src: A + '-levent-ofis.jpg', cap: 'Yönetici koridoru', alt: 'Levent ofisinde meşe çıtalı duvar, füme cam toplantı odaları ve şehir manzaralı koridor', pos: '50% 50%' },
        { src: A + '-levent-toplanti.jpg', cap: 'Yönetim toplantı odası', alt: 'Füme cam küp içinde ceviz masalı toplantı odası', pos: '50% 55%' },
      ],
      mats: [
        { k: 'beton', name: 'Brüt Mimari Beton', spec: 'Mat silikat koruma' },
        { k: 'mese', name: 'Meşe Akustik Çıta', spec: 'Yüzey doğal yağ' },
        { k: 'cam', name: 'Füme Cam & Alüminyum', spec: 'İnce siyah doğrama' },
        { k: 'bronz', name: 'Oksitli Bronz Detay', spec: 'Kapı kolu ve eşikler' },
      ],
    },
    bodrum: {
      code: 'VS-03', label: '03 / Bodrum', short: 'Bodrum',
      kicker: 'Villa & peyzaj · Yalıkavak', title: 'Bodrum Kireçtaşı Villa',
      desc: 'Ege güneşiyle gün boyu ton değiştiren yerel kesme taş cephe, gölge veren ahşap pergole ve iç-dış mekânı tek düzlemde birleştiren geniş açıklıklar.',
      note: 'İç zemin ile teras aynı taş ve aynı kotta devam eder. Pergole, öğleden sonra güneşini çıtalı bir gölgeye çevirecek aralıkla çizildi.',
      area: '420 m²', time: '18 hafta', year: '2024', scope: 'Mimari + peyzaj', scale: '1:100', service: 'Villa Yenileme & Uygulama',
      gallery: [
        { src: A + '-bodrum-villa.jpg', cap: 'Pergole & havuz', alt: 'Bodrum villasında kesme taş duvar, ahşap pergole, sonsuzluk havuzu ve zeytin ağaçları', pos: '50% 50%' },
        { src: A + '-bodrum-teras.jpg', cap: 'Loggia', alt: 'Bodrum villasında havuza açılan, keten perdeli ve kireçtaşı zeminli loggia', pos: '50% 60%' },
      ],
      mats: [
        { k: 'kirectasi', name: 'Yerel Bodrum Taşı', spec: 'Kaba yontu yüzey' },
        { k: 'mese', name: 'Yaşlandırılmış Ahşap', spec: 'Pergole ve tavan kirişi' },
        { k: 'travertin', name: 'Traverten Teras Zemini', spec: 'Kaymaz honlu yüzey' },
        { k: 'siva', name: 'Kireç Boya & Sıva', spec: 'İç mekân yüzeyleri' },
      ],
    },
    galeri: {
      code: 'VS-04', label: '04 / Nişantaşı', short: 'Nişantaşı',
      kicker: 'Galeri & showroom · İstanbul', title: 'Nişantaşı Sanat Galerisi',
      desc: 'Eserleri ön plana çıkaran derzsiz mikroçimento zemin, müze standardı 97 CRI ray aydınlatma ve tek blok bazalt karşılama bankosu.',
      note: 'Mekân, eserlerin arkasında kaybolacak şekilde nötr tutuldu. Işık, duvarı yıkamak yerine yalnızca esere düşüyor; zemin ve duvar arasında ince bir gölge derzi var.',
      area: '260 m²', time: '9 hafta', year: '2023', scope: 'Anahtar teslim', scale: '1:50', service: 'Mağaza / Showroom Tasarımı',
      gallery: [
        { src: A + '-galeri.jpg', cap: 'Ana salon', alt: 'Nişantaşı galerisinde mikroçimento zemin, ray spotlar ve iki büyük soyut tuval', pos: '50% 50%' },
        { src: A + '-galeri-detay.jpg', cap: 'Karşılama bankosu', alt: 'Bazalt karşılama bankosu ve siyah ray spot ışığı', pos: '50% 50%' },
      ],
      mats: [
        { k: 'siva', name: 'Galeri Beyazı Sıva', spec: 'Sıfır parlama mat' },
        { k: 'beton', name: 'Mikroçimento Zemin', spec: 'Derzsiz, mat koruma' },
        { k: 'bronz', name: 'Mat Bronz Ray Profili', spec: '97 CRI müze ışığı' },
        { k: 'cam', name: 'Füme Vitrin Camı', spec: 'Yansımasız yüzey' },
      ],
    },
  };
  var ORDER = ['tarabya', 'levent', 'bodrum', 'galeri'];

  /* ---------- archive ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.ptab'));
  var imgA = $('img-a'), imgB = $('img-b');
  var state = { p: 'tarabya', i: 0 };
  var current = imgA;
  var pending = 0;

  tabs.forEach(function (t) { t.setAttribute('tabindex', '0'); });

  function showImage(g) {
    var next = current === imgA ? imgB : imgA;
    var token = ++pending;
    var pre = new Image();
    var done = function () {
      if (token !== pending) return;
      next.src = g.src; next.alt = g.alt; next.style.objectPosition = g.pos || '50% 50%';
      next.classList.add('on');
      current.classList.remove('on');
      current = next;
    };
    pre.onload = done; pre.onerror = done;
    pre.src = g.src;
  }

  function renderThumbs(p) {
    var box = $('thumbs');
    box.textContent = '';
    p.gallery.forEach(function (g, idx) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'thumb' + (idx === state.i ? ' on' : '');
      b.setAttribute('aria-label', 'Görsel ' + (idx + 1) + ': ' + g.cap);
      var im = document.createElement('img');
      im.src = g.src; im.alt = ''; im.loading = 'lazy'; im.width = 320; im.height = 180;
      im.style.objectPosition = g.pos || '50% 50%';
      b.appendChild(im);
      b.addEventListener('click', function () { setImage(idx); });
      box.appendChild(b);
    });
    box.style.gridTemplateColumns = 'repeat(' + p.gallery.length + ', minmax(0, 1fr))';
  }

  function setImage(idx) {
    var p = PROJECTS[state.p];
    var n = p.gallery.length;
    state.i = (idx + n) % n;
    var g = p.gallery[state.i];
    showImage(g);
    $('g-ct').textContent = (state.i + 1) + ' / ' + n;
    $('stage-cap').textContent = g.cap + ' · ' + p.short + ' · ' + p.scale;
    Array.prototype.forEach.call($('thumbs').children, function (el, k) { el.classList.toggle('on', k === state.i); });
    var nx = p.gallery[(state.i + 1) % n];
    if (nx) { var pr = new Image(); pr.src = nx.src; }
  }

  function retrigger(el) {
    if (!el || reduce) return;
    el.classList.remove('swap');
    void el.offsetWidth;
    el.classList.add('swap');
  }

  function renderMats(p) {
    var row = $('mat-row');
    row.textContent = '';
    p.mats.forEach(function (m, idx) {
      var card = document.createElement('figure');
      card.className = 'mat';
      var ph = document.createElement('div'); ph.className = 'mat-ph';
      var im = document.createElement('img');
      im.src = MAT[m.k].img; im.alt = m.name + ' yakın çekim doku fotoğrafı'; im.loading = 'lazy'; im.width = 640; im.height = 640;
      var no = document.createElement('b'); no.textContent = 'M-0' + (idx + 1);
      ph.append(im, no);
      var cap = document.createElement('figcaption');
      var st = document.createElement('strong'); st.textContent = m.name;
      var sp = document.createElement('span'); sp.textContent = m.spec;
      cap.append(st, sp);
      card.append(ph, cap);
      row.appendChild(card);
    });
    $('mats-code').textContent = p.label;
    retrigger(row);
  }

  function setProject(key, silent) {
    var p = PROJECTS[key]; if (!p) return;
    state.p = key; state.i = 0;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-project') === key;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $('sheet-code').textContent = 'Pafta ' + p.code;
    $('sheet-kicker').textContent = p.kicker;
    $('sheet-title').textContent = p.title;
    $('sheet-desc').textContent = p.desc;
    $('sheet-note').textContent = p.note;
    $('sp-area').textContent = p.area; $('sp-time').textContent = p.time;
    $('sp-year').textContent = p.year; $('sp-scope').textContent = p.scope;
    renderThumbs(p);
    setImage(0);
    renderMats(p);
    if (!silent) retrigger(document.querySelector('.sheet-body'));
  }

  tabs.forEach(function (t) { t.addEventListener('click', function () { setProject(t.getAttribute('data-project')); }); });
  $('g-prev').addEventListener('click', function () { setImage(state.i - 1); });
  $('g-next').addEventListener('click', function () { setImage(state.i + 1); });
  $('sheet-cta').addEventListener('click', function () {
    var p = PROJECTS[state.p];
    if (window.DEMO_OPEN_BOOKING) window.DEMO_OPEN_BOOKING(p.service, p.title + ' (' + p.area + ') çizgisinde bir proje için keşif görüşmesi talep ediyorum.');
  });

  var archive = $('projeler');
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target;
    if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
    if (doc.classList.contains('dc-lock')) return;
    var r = archive.getBoundingClientRect();
    if (r.top > window.innerHeight * 0.6 || r.bottom < 160) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); setImage(state.i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); setImage(state.i - 1); }
    else if (/^[1-4]$/.test(e.key)) { setProject(ORDER[Number(e.key) - 1]); }
  });
  var touchX = null, stage = $('stage');
  stage.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 40) setImage(state.i + (dx < 0 ? 1 : -1));
  }, { passive: true });

  setProject('tarabya', true);

  /* ---------- budget estimator ---------- */
  var RATES = {
    design: { min: 65, max: 110, service: 'Yalnızca 3D Konsept Proje', label: 'Sadece 3D proje' },
    turnkey: { min: 1100, max: 1850, service: 'Konut Tasarımı & Anahtar Teslim', label: 'Tam anahtar teslim' },
  };
  var LO = [0, 0.33, 0.66], HI = [0.4, 0.7, 1];
  var LEVELS = ['Sade', 'Premium', 'Koleksiyon'];
  var INCL = {
    design: ['Fotorealistik 3D konsept görselleri', 'Teknik uygulama projesi ve detay çizimleri', 'Malzeme listesi, numune kutusu ve aydınlatma planı', 'Kalem kalem metraj; kendi ekibinizle uygulama'],
    turnkey: ['Tasarım, 3D konsept ve teknik proje dahil', 'Kırım, tesisat, elektrik, yüzey ve ince işler', 'Özel mobilya ve atölye imalatı', 'Sabit bütçe, haftalık şantiye raporu ve garanti'],
  };
  var fmt = function (n) { return n.toLocaleString('tr-TR'); };
  var m2 = $('m2'), est = { lo: 0, hi: 0, wLo: 0, wHi: 0, m2: 180, scope: 'turnkey', level: 1 };
  var shown = { lo: 0, hi: 0 }, raf = 0;

  function radio(name) { var el = document.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : null; }

  function drawPrice(lo, hi) {
    var box = $('price');
    box.textContent = '';
    var a = document.createElement('span'); a.textContent = '€ ' + fmt(lo);
    var d = document.createElement('i'); d.textContent = '–';
    var b = document.createElement('span'); b.textContent = fmt(hi);
    box.append(a, d, b);
  }

  function compute() {
    var n = Number(m2.value), scope = radio('scope') || 'turnkey', lv = Number(radio('level') || 1);
    var r = RATES[scope];
    var span = r.max - r.min;
    var rl = r.min + span * LO[lv], rh = r.min + span * HI[lv];
    var step = scope === 'turnkey' ? 1000 : 100;
    var lo = Math.round(n * rl / step) * step, hi = Math.round(n * rh / step) * step;
    var wLo, wHi;
    if (scope === 'design') {
      wLo = Math.max(3, Math.round(2 + n / 150)); wHi = wLo + 1 + (n > 400 ? 1 : 0);
    } else {
      var x = 7 + n / 40; wLo = Math.round(x) + [0, 1, 3][lv]; wHi = wLo + Math.max(2, Math.round(x * 0.14));
    }
    est = { lo: lo, hi: hi, wLo: wLo, wHi: wHi, m2: n, scope: scope, level: lv, rl: Math.round(rl / 5) * 5, rh: Math.round(rh / 5) * 5 };

    $('m2-val').textContent = n;
    m2.style.setProperty('--p', ((n - 30) / (800 - 30) * 100) + '%');
    $('per').textContent = 'Yaklaşık ' + fmt(est.rl) + '–' + fmt(est.rh) + ' €/m² · ' + r.label + ' · ' + LEVELS[lv];
    $('wk-num').textContent = wLo + '–' + wHi + ' hafta';
    var pct = Math.min(100, wHi / 30 * 100), solid = Math.min(100, wLo / wHi * 100);
    var fill = $('wk-fill');
    fill.style.left = '0'; fill.style.width = pct + '%';
    fill.style.background = 'linear-gradient(90deg, var(--walnut-lt) ' + solid + '%, rgba(185,134,96,.4) ' + solid + '%)';
    var ul = $('incl'); ul.textContent = '';
    INCL[scope].forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    tween();
  }

  function tween() {
    cancelAnimationFrame(raf);
    if (reduce) { shown.lo = est.lo; shown.hi = est.hi; drawPrice(est.lo, est.hi); return; }
    var from = { lo: shown.lo, hi: shown.hi }, t0 = performance.now(), dur = 420;
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      shown.lo = Math.round(from.lo + (est.lo - from.lo) * e);
      shown.hi = Math.round(from.hi + (est.hi - from.hi) * e);
      drawPrice(shown.lo, shown.hi);
      if (k < 1) raf = requestAnimationFrame(step);
    })(t0);
  }

  m2.addEventListener('input', compute);
  Array.prototype.forEach.call(document.querySelectorAll('.presets button'), function (b) {
    b.addEventListener('click', function () { m2.value = b.getAttribute('data-m2'); compute(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('#est-form input[type=radio]'), function (r) { r.addEventListener('change', compute); });
  $('est-cta').addEventListener('click', function () {
    var r = RATES[est.scope];
    var note = est.m2 + ' m², ' + r.label + ', ' + LEVELS[est.level] + ' seviye. Gösterge aralık: € ' + fmt(est.lo) + ' – ' + fmt(est.hi) + ', ' + est.wLo + '–' + est.wHi + ' hafta. Keşif görüşmesi talep ediyorum.';
    if (window.DEMO_OPEN_BOOKING) window.DEMO_OPEN_BOOKING(r.service, note);
  });
  compute();

  /* ---------- nav ---------- */
  var menuBtn = $('menu-btn'), links = $('nav-links');
  menuBtn.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.textContent = open ? 'Kapat' : 'Menü';
  });
  Array.prototype.forEach.call(links.querySelectorAll('a,button'), function (el) {
    el.addEventListener('click', function () {
      links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.textContent = 'Menü';
    });
  });
  var navA = Array.prototype.slice.call(links.querySelectorAll('a'));
  var secs = navA.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var ticking = false;
  function spy() {
    ticking = false;
    var y = window.innerHeight * 0.35, act = -1;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= y) act = i; });
    navA.forEach(function (a, i) { a.classList.toggle('is-active', i === act); });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
  spy();

  /* ---------- reveal & counters ---------- */
  function count(el) {
    var to = Number(el.getAttribute('data-count'));
    if (reduce) { el.textContent = to; return; }
    var t0 = performance.now(), dur = 1300;
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  var targets = Array.prototype.slice.call(document.querySelectorAll('.rv, #phases, #gantt'));
  if (!('IntersectionObserver' in window) || reduce) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        var c = en.target.querySelector('[data-count]');
        if (c) count(c);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }
})();
