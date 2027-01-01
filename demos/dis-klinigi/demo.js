window.DEMO_CONFIG = {
  otomoKey: 'otm_d7eo2f297j75lC_RMzdVXyKVXAXGAbXxByfwrdTfZus',
  brand: 'Nura Dental Studio',
  sector: 'Diş Kliniği',
  consoleTitle: 'Nura Dental Asistanı',
  placeholder: 'İmplant, beyazlatma, fiyat veya randevu sor…',
  dockText: 'Tedavi, fiyat veya boş randevu saatlerini sor…',
  welcome: 'Merhaba! **Nura Dental Studio** hakkında her şeyi sorabilir veya sitede aradığınız tedaviye anında geçebilirsiniz.',
  bookingTitle: 'Klinik Randevu Talebi',
  bookingSubtitle: 'Nişantaşı kliniğimizde size en uygun saati hemen ayıralım.',
  bookingServiceLabel: 'İlgilendiğiniz Tedavi',
  bookingOptions: [
    'İlk Muayene & Dijital Tarama',
    'İsviçre İmplant Değerlendirmesi',
    'Gülüş Tasarımı & Lamina',
    'Şeffaf Plak Muayenesi',
    'Klinik Diş Beyazlatma',
    'Airflow Diş Temizliği',
    'Yurt Dışı Hasta Planlaması',
  ],
  bookingSubmit: 'Randevu Talebini Gönder',
  bookingCta: 'Muayene randevusu al',
  fallbackSection: { label: 'Tedavi planlayıcıyı aç', href: '#planlayici' },
  chips: [
    { label: 'İmplant ne kadar sürer?', prompt: 'İmplant tedavisi kaç günde tamamlanır ve ağrılı mı?' },
    { label: 'Lamina & beyazlatma', prompt: 'Diş beyazlatma ve porselen lamina hakkında bilgi alabilir miyim?' },
    { label: 'Cumartesi boş saatler', prompt: 'Cumartesi günü için boş randevu saatiniz var mı?' },
    { label: 'Yurt dışından geliyorum', prompt: 'Avrupa’dan tedavi için gelmek istiyorum, nasıl planlanır?' },
  ],
  index: [
    { title: 'Tedavi Planlayıcı (fiyat & süre)', desc: 'Şikâyetinizi seçin, euro bazlı tahmini fiyat ve süreyi görün', href: '#planlayici', keywords: 'fiyat ucret planlayici butce euro kac para maliyet' },
    { title: 'İsviçre İmplant Tedavisi', desc: '3D rehberli dikişsiz implant uygulaması', href: '#tedaviler', keywords: 'implant cerrahi dis eksigi tomografi' },
    { title: 'Porselen Lamina & Gülüş Tasarımı', desc: '5–7 günde dijital provalı yaprak porselen', href: '#tedaviler', keywords: 'lamina gulus tasarimi estetik porselen' },
    { title: 'Şeffaf Plak (Ortodonti)', desc: 'Telsiz ortodonti ve 3D simülasyon', href: '#tedaviler', keywords: 'seffaf plak invisalign ortodonti tel' },
    { title: 'Klinik Diş Beyazlatma', desc: '45 dakikada tek seans beyazlatma', href: '#tedaviler', keywords: 'beyazlatma leke bleaching' },
    { title: 'Önce / Sonra & Gülüş Yolculuğu', desc: 'Kaydırıcıyla önce-sonra karşılaştırma ve 4 adımlık süreç', href: '#yolculuk', keywords: 'once sonra before after surec nasil yolculuk muayene tarama' },
    { title: 'Hekim Kadromuz', desc: 'Dt. Selin Demirtaş, Dr. Kerem Alkan, Uzm. Dt. Ece Yalçın', href: '#hekimler', keywords: 'doktor hekim ekip uzman selin kerem ece' },
    { title: 'Yurt Dışı Hasta Koordinasyonu', desc: 'TR · EN · DE destek, transfer ve 5 günlük program', href: '#yurtdisi', keywords: 'yurt disi avrupa almanya english deutsch transfer otel koordinator' },
    { title: 'Klinik, Adres & Çalışma Saatleri', desc: 'Teşvikiye Cad. No: 42, Şişli · Cumartesi 10:00–17:00', href: '#klinik', keywords: 'adres nerede saat acik cumartesi telefon ulasim metro' },
    { title: 'Sık Sorulan Sorular', desc: 'İmplant, lamina, garanti, fiyat ve çocuk muayenesi', href: '#sss', keywords: 'sss soru garanti cocuk agri' },
  ],
  kb: [
    {
      patterns: ['implant', 'cerrahi', 'agri', 'kac gun'],
      reply: '**İsviçre implant uygulaması** 3D tomografi rehberliğinde tek seansta (ortalama 20–30 dk) lokal anesteziyle **ağrısız** olarak yapılır:\n• İlk aşamada implant yerleştirilir ve günlük hayatınıza aynı gün dönersiniz.\n• İyileşme sonrası (genellikle 8–12 hafta) kalıcı zirkonyum veya porselen dişiniz takılır.\n• Net fiyat ve kemik durumu, 30 dakikalık ilk muayene ve dijital röntgen sonrası sabitlenir.',
      actions: [
        { label: 'İmplant değerlendirme randevusu al', booking: true, service: 'İsviçre İmplant Değerlendirmesi' },
        { label: 'Fiyat aralığını planlayıcıda gör', href: '#planlayici' },
      ],
    },
    {
      patterns: ['fiyat', 'ucret', 'kac para', 'butce', 'maliyet', 'euro'],
      reply: 'Tahmini fiyat aralıkları (euro bazlı, ilk muayene sonrası yazılı olarak sabitlenir):\n• **İmplant + zirkonyum kron:** diş başına yaklaşık €780 – €1.150\n• **Porselen lamina:** diş başına yaklaşık €290 – €420\n• **Klinik beyazlatma:** yaklaşık €190 – €260\n• **Şeffaf plak:** yaklaşık €2.200 – €3.800\n\nSitedeki **Tedavi Planlayıcı** ile diş sayınıza göre toplam aralığı anında görebilirsiniz.',
      actions: [
        { label: 'Tedavi planlayıcıyı aç', href: '#planlayici' },
        { label: 'Ön muayene planla', booking: true, service: 'İlk Muayene & Dijital Tarama' },
      ],
    },
    {
      patterns: ['beyazlatma', 'lamina', 'gulus', 'estetik'],
      reply: 'Estetik tedavilerimizde tüm süreç baştan şeffaf planlanır:\n• **Klinik Diş Beyazlatma:** Tek seansta 45 dakikada tamamlanır, hassasiyet önleyici koruma jelini içerir.\n• **Porselen Lamina:** Dijital tarama sonrası 5–7 gün içinde teslim edilir; işlemden önce gülüşünüzün provasını aynada görürsünüz.\n• Önce/sonra karşılaştırmasını sitedeki kaydırıcıda inceleyebilirsiniz.',
      actions: [
        { label: 'Gülüş tasarımı / beyazlatma randevusu', booking: true, service: 'Gülüş Tasarımı & Lamina' },
        { label: 'Önce / sonra galerisi', href: '#yolculuk' },
      ],
    },
    {
      patterns: ['cumartesi', 'saat', 'musait', 'randevu', 'acik', 'hafta sonu'],
      reply: 'Kliniğimiz **Hafta içi 09:30 – 19:00**, **Cumartesi 10:00 – 17:00** arasında açıktır.\n• Bu Cumartesi için **11:30**, **14:00** ve **15:30** saatlerinde muayene kontenjanımız görünüyor.\n• Hangi saat sizin için uygunsa hemen ayırabiliriz.',
      actions: [
        { label: 'Cumartesi 14:00 için talep bırak', booking: true, service: 'İlk Muayene & Dijital Tarama', note: 'Cumartesi 14:00 için randevu talep ediyorum.' },
        { label: 'Klinik bilgileri ve saatler', href: '#klinik' },
      ],
    },
    {
      patterns: ['yurt disi', 'avrupa', 'almanya', 'avusturya', 'seyahat', 'transfer', 'english', 'deutsch'],
      reply: '**Yurt dışından gelen hastalarımız** için tüm takvimi gelmeden önce netleştiriyoruz:\n• Mevcut röntgeninizi veya fotoğraflarınızı paylaştığınızda hekimlerimiz ön plan ve tahmini bütçeyi 24 saatte hazırlar.\n• Lamina ve zirkonyum tedavileri genellikle **5 günlük İstanbul programı** içinde tamamlanır.\n• Türkçe, İngilizce ve Almanca destekli hasta koordinatörümüz havalimanı transferinizi de organize eder.',
      actions: [
        { label: 'Online ön planlama başlat', booking: true, service: 'Yurt Dışı Hasta Planlaması' },
        { label: '5 günlük programı gör', href: '#yurtdisi' },
      ],
    },
    {
      patterns: ['doktor', 'hekim', 'selin', 'kerem', 'ece', 'uzman'],
      reply: 'Hekim kadromuz:\n• **Dt. Selin Demirtaş** — kurucu, estetik diş hekimi (lamina, gülüş tasarımı)\n• **Dr. Kerem Alkan** — ağız, diş ve çene cerrahı (3D rehberli implant)\n• **Uzm. Dt. Ece Yalçın** — ortodonti uzmanı (şeffaf plak, çocuk ortodontisi)\nVakanız üç hekimin ortak değerlendirmesiyle planlanır.',
      actions: [
        { label: 'Hekimlerimizi tanıyın', href: '#hekimler' },
        { label: 'Muayene randevusu al', booking: true, service: 'İlk Muayene & Dijital Tarama' },
      ],
    },
    {
      patterns: ['garanti', 'cocuk', 'cocuklar', 'sedasyon'],
      reply: 'Her tedavi için **numaralı yazılı garanti belgesi** (10 yıla kadar) veriyoruz; yurt dışındaki hastalar için de geçerlidir. Uzm. Dt. Ece Yalçın 6 yaş üzeri çocuklar için oyun temelli ilk tanışma seansı yapar. İsterseniz bilinçli sedasyon seçeneği de sunuyoruz.',
      actions: [
        { label: 'Sık sorulan sorular', href: '#sss' },
        { label: 'Ön muayene planla', booking: true, service: 'İlk Muayene & Dijital Tarama' },
      ],
    },
  ],
};

(function () {
  'use strict';
  var d = document;
  var root = d.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  function openBooking(service, note) {
    if (typeof window.DEMO_OPEN_BOOKING === 'function') window.DEMO_OPEN_BOOKING(service, note);
  }
  function openConsole(prompt) {
    if (typeof window.DEMO_OPEN_CONSOLE === 'function') window.DEMO_OPEN_CONSOLE(prompt);
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Nav: mobile menu + active state ---------- */
  var menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  }
  menuBtn.addEventListener('click', function () { setMenu(!navLinks.classList.contains('open')); });
  $$('[data-nav]').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  var navMap = {};
  $$('[data-nav]').forEach(function (a) { navMap[a.getAttribute('href').slice(1)] = a; });
  function setActive(id) {
    Object.keys(navMap).forEach(function (k) { navMap[k].classList.toggle('active', k === id); });
  }
  var ids = Object.keys(navMap);
  function onScroll() {
    var y = window.innerHeight * 0.38, cur = '';
    ids.forEach(function (id) {
      var el = d.getElementById(id);
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) cur = id;
    });
    setActive(cur);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Before / after slider ---------- */
  var baStage = $('.ba-stage'), baRange = $('#baRange');
  var baRaf = 0;
  function setPos(v) { baStage.style.setProperty('--pos', v + '%'); baRange.value = v; }
  function tween(to, ms) {
    cancelAnimationFrame(baRaf);
    var from = parseFloat(baRange.value), t0 = null;
    if (reduce) { setPos(to); return; }
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 3);
      setPos(Math.round((from + (to - from) * e) * 10) / 10);
      if (p < 1) baRaf = requestAnimationFrame(step);
    }
    baRaf = requestAnimationFrame(step);
  }
  baRange.addEventListener('input', function () { cancelAnimationFrame(baRaf); setPos(baRange.value); });
  $$('[data-ba]').forEach(function (b) { b.addEventListener('click', function () { tween(parseFloat(b.getAttribute('data-ba')), 700); }); });
  setPos(50);
  if ('IntersectionObserver' in window && !reduce) {
    var bo = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { bo.disconnect(); setPos(92); setTimeout(function () { tween(50, 1400); }, 350); }
    }, { threshold: 0.5 });
    bo.observe(baStage);
  }

  /* ---------- Clinic journey tabs ---------- */
  var steps = [
    { img: '/demos/assets/nura-scan.webp', alt: 'Ağız içi 3D tarayıcı ve ekranda dijital diş modeli', meta: 'Adım 1 / 4 · Gün 1', title: 'Ölçüsüz 3 dakikalık 3D tarama', text: 'Macun ölçüsü yok. Ağız içi tarayıcıyla dijital modeliniz çıkar; tüm seçenekleri ekranda birlikte, sakin bir tempoda değerlendiririz.' },
    { img: '/demos/assets/nura-smile.webp', alt: 'Aynada gülüş provasına bakan hasta', meta: 'Adım 2 / 4 · Gün 1', title: 'Aynada gülüş provası', text: 'Tek bir işlem yapılmadan önce yeni gülüşünüzün geçici provasını canlı olarak görür, şekil ve tonu birlikte seçeriz.' },
    { img: '/demos/assets/nura-lab.webp', alt: 'Laboratuvarda porselen lamina örnekleri', meta: 'Adım 3 / 4 · Gün 2–5', title: 'Kendi dijital laboratuvarımız', text: 'Porselenler klinikte, seramik teknisyenlerimizin elinde üretilir. Dış laboratuvar beklemek yok; takvim baştan nettir.' },
    { img: '/demos/assets/dis-klinigi-after.jpg', alt: 'Tedavi sonrası doğal porselen gülüş', meta: 'Adım 4 / 4 · Gün 6–7', title: 'Teslim, garanti ve kontrol', text: 'Son rötuşlardan sonra numaralı yazılı garanti belgenizi alırsınız. İlk kontrol randevunuz da o gün takvime yazılır.' },
  ];
  var jTabs = $$('.j-tab'), jImg = $('#jImg'), jPanel = $('#jPanel');
  function setStep(i, focus) {
    var s = steps[i];
    jTabs.forEach(function (t, k) {
      var on = k === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    jPanel.setAttribute('aria-labelledby', 'jt' + i);
    jImg.classList.add('swap');
    setTimeout(function () {
      jImg.src = s.img; jImg.alt = s.alt;
      jImg.onload = function () { jImg.classList.remove('swap'); };
      setTimeout(function () { jImg.classList.remove('swap'); }, 250);
    }, reduce ? 0 : 200);
    $('#jMeta').textContent = s.meta;
    $('#jTitle').textContent = s.title;
    $('#jText').textContent = s.text;
    $('#jProg').style.width = ((i + 1) * 25) + '%';
    if (focus) jTabs[i].focus();
  }
  jTabs.forEach(function (t, i) {
    t.addEventListener('click', function () { setStep(i); });
    t.addEventListener('keydown', function (e) {
      var n = i;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % jTabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i + jTabs.length - 1) % jTabs.length;
      else return;
      e.preventDefault(); setStep(n, true);
    });
  });

  /* ---------- Treatment planner ---------- */
  var ICONS = {
    eksik: '<path d="M7 5c3-2 7-1 9 1 2-2 6-3 9-1 2 2 1 6 0 9-1 4-2 13-5 13-2 0-2-7-4-7s-2 7-4 7c-3 0-4-9-5-13-1-3-2-7 0-9z"/>',
    renk: '<circle cx="16" cy="16" r="5"/><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.500 7.500l2.800 2.800M21.700 21.700l2.800 2.800M7.500 24.500l2.800-2.800M21.700 10.300l2.800-2.800"/>',
    hizalama: '<path d="M5 22c4-1 6-5 6-9M27 22c-4-1-6-5-6-9M11 13c0-5 10-5 10 0M10 27h12"/>',
    gulus: '<path d="M4 16c3 7 9 10 12 10s9-3 12-10M9 17c2 2 5 3 7 3s5-1 7-3M16 5l1.500 3.500L21 10l-3.500 1.500L16 15l-1.500-3.500L11 10l3.500-1.500z"/>',
    agri: '<path d="M16 4c4 0 7 3 7 7 0 5-3 7-3 11 0 2-1 6-4 6s-4-4-4-6c0-4-3-6-3-11 0-4 3-7 7-7zM5 6l3 2M27 6l-3 2M16 1v2"/>',
    kontrol: '<path d="M6 16l6 6 14-14M4 27h24"/>'
  };
  var CONCERNS = [
    { id: 'eksik', label: 'Eksik diş', sub: 'İmplant · köprü', qty: { label: 'Eksik diş sayısı', min: 1, max: 8, def: 1 },
      items: [
        { name: 'İsviçre İmplant + Zirkonyum Kron', per: true, min: 780, max: 1150, dur: 'Cerrahi 20–30 dk/implant · kalıcı diş 8–12 hafta sonra', visits: '2 ziyaret + kontrol', intl: '2 seyahat: 3–4 gün + 8–12 hafta sonra 4–5 gün', warranty: '10 yıl', nights: 4, service: 'İsviçre İmplant Değerlendirmesi' },
        { name: 'Zirkonyum Köprü', per: true, min: 230, max: 330, dur: '5–7 gün', visits: '3 ziyaret', intl: '1 seyahat · 5–6 gün', warranty: '5 yıl', nights: 5, service: 'İlk Muayene & Dijital Tarama' },
      ] },
    { id: 'renk', label: 'Sararma & lekeler', sub: 'Beyazlatma · lamina', qty: { label: 'Laminalı çözüm için diş sayısı', min: 4, max: 12, def: 8 },
      items: [
        { name: 'Klinik Diş Beyazlatma (tek seans)', per: false, min: 190, max: 260, dur: '45 dakika', visits: '1 ziyaret', intl: '1 gün yeterli', warranty: 'Koruma jeli dahil', nights: 1, service: 'Klinik Diş Beyazlatma' },
        { name: 'Porselen Lamina', per: true, min: 290, max: 420, dur: '5–7 gün', visits: '2–3 ziyaret', intl: '1 seyahat · 5 gün', warranty: '10 yıl', nights: 5, service: 'Gülüş Tasarımı & Lamina' },
        { name: 'Airflow Temizlik', per: false, min: 60, max: 90, dur: '30 dakika', visits: '1 ziyaret', intl: '1 gün yeterli', warranty: '—', nights: 0, service: 'Airflow Diş Temizliği' },
      ] },
    { id: 'hizalama', label: 'Çapraşık dişler', sub: 'Şeffaf plak · tel', qty: { label: 'Hızlı çözüm (lamina) için diş sayısı', min: 4, max: 12, def: 6 },
      items: [
        { name: 'Şeffaf Plak (telsiz ortodonti)', per: false, min: 2200, max: 3800, dur: '6–14 ay', visits: '8–10 kısa kontrol', intl: '1 seyahat 2 gün + uzaktan takip', warranty: 'Retainer dahil', nights: 2, service: 'Şeffaf Plak Muayenesi' },
        { name: 'Seramik Braket (sabit tel)', per: false, min: 1300, max: 2200, dur: '12–20 ay', visits: 'Ayda bir kontrol', intl: 'Uzun süreli tedavi; İstanbul’da yaşayanlara önerilir', warranty: 'Retainer dahil', nights: 0, service: 'İlk Muayene & Dijital Tarama' },
        { name: 'Lamina ile hızlı hizalama', per: true, min: 290, max: 420, dur: '5–7 gün', visits: '2–3 ziyaret', intl: '1 seyahat · 5 gün', warranty: '10 yıl', nights: 5, service: 'Gülüş Tasarımı & Lamina' },
      ] },
    { id: 'gulus', label: 'Gülüş estetiği', sub: 'Tasarım · lamina', qty: { label: 'Gülüşte görünen diş sayısı', min: 4, max: 12, def: 8 },
      items: [
        { name: 'Gülüş Tasarımı + Porselen Lamina', per: true, min: 310, max: 450, dur: '5–7 gün', visits: '2–3 ziyaret', intl: '1 seyahat · 5 gün', warranty: '10 yıl', nights: 5, service: 'Gülüş Tasarımı & Lamina' },
        { name: 'Kompozit Bonding', per: true, min: 90, max: 150, dur: 'Tek seans', visits: '1 ziyaret', intl: '1–2 gün', warranty: '2 yıl', nights: 1, service: 'Gülüş Tasarımı & Lamina' },
        { name: 'Lazerle Diş Eti Konturu', per: false, min: 180, max: 320, dur: '30–45 dakika', visits: '1 ziyaret', intl: '1 gün', warranty: '—', nights: 1, service: 'Gülüş Tasarımı & Lamina' },
      ] },
    { id: 'agri', label: 'Ağrı & çürük', sub: 'Kanal · dolgu', qty: { label: 'Tedavi edilecek diş sayısı', min: 1, max: 6, def: 1 },
      items: [
        { name: 'Mikroskopik Kanal Tedavisi', per: true, min: 140, max: 230, dur: '60–90 dk/seans', visits: '1–2 ziyaret', intl: '1–2 gün', warranty: '3 yıl', nights: 2, service: 'İlk Muayene & Dijital Tarama' },
        { name: 'Porselen Dolgu (inley/onley)', per: true, min: 180, max: 260, dur: '2 seans · 5–7 gün', visits: '2 ziyaret', intl: '1 seyahat · 3–5 gün', warranty: '5 yıl', nights: 4, service: 'İlk Muayene & Dijital Tarama' },
        { name: 'Acil Muayene + Dijital Röntgen', per: false, min: 40, max: 60, dur: '30 dakika', visits: 'Aynı gün', intl: 'Aynı gün', warranty: 'Tedaviye başlarsanız bedelden düşülür', nights: 0, service: 'İlk Muayene & Dijital Tarama' },
      ] },
    { id: 'kontrol', label: 'Kontrol & bakım', sub: 'Check-up · Airflow', qty: null,
      items: [
        { name: 'Check-up + 3D Tarama + Airflow', per: false, min: 90, max: 140, dur: '60 dakika', visits: '1 ziyaret', intl: 'Tek gün yeterli', warranty: '—', nights: 0, service: 'Airflow Diş Temizliği' },
        { name: 'Kişiye Özel Gece Plağı', per: false, min: 150, max: 220, dur: '7 gün', visits: '2 ziyaret', intl: '1 seyahat · 3 gün', warranty: '2 yıl', nights: 2, service: 'İlk Muayene & Dijital Tarama' },
        { name: 'Muayene + 3D Gülüş Analizi', per: false, min: 40, max: 60, dur: '30 dakika', visits: '1 ziyaret', intl: 'Uzaktan da yapılır', warranty: 'Tedaviye başlarsanız bedelden düşülür', nights: 0, service: 'İlk Muayene & Dijital Tarama' },
      ] },
  ];
  var state = { c: 0, q: {}, intl: false };
  var nf = new Intl.NumberFormat('tr-TR');
  function eur(n) { return '€' + nf.format(Math.round(n)); }
  function range(a, b) { return eur(a) + ' – ' + eur(b); }

  var concernsEl = $('#concerns');
  CONCERNS.forEach(function (c, i) {
    var b = d.createElement('button');
    b.type = 'button'; b.className = 'concern'; b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', i === 0 ? 'true' : 'false');
    b.tabIndex = i === 0 ? 0 : -1;
    b.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true">' + ICONS[c.id] + '</svg><span>' + c.label + '<small>' + c.sub + '</small></span>';
    b.addEventListener('click', function () { selectConcern(i); });
    b.addEventListener('keydown', function (e) {
      var n = i, len = CONCERNS.length;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % len;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i + len - 1) % len;
      else return;
      e.preventDefault(); selectConcern(n); $$('.concern')[n].focus();
    });
    concernsEl.appendChild(b);
  });

  var qtyBlock = $('#qtyBlock'), qtyRange = $('#qtyRange'), qtyOut = $('#qtyOut'), qtyLabel = $('#qtyLabel');
  function curQty() {
    var c = CONCERNS[state.c];
    if (!c.qty) return 1;
    if (state.q[c.id] == null) state.q[c.id] = c.qty.def;
    return state.q[c.id];
  }
  function selectConcern(i) {
    state.c = i;
    $$('.concern').forEach(function (b, k) { b.setAttribute('aria-checked', k === i ? 'true' : 'false'); b.tabIndex = k === i ? 0 : -1; });
    var c = CONCERNS[i];
    if (c.qty) {
      qtyBlock.hidden = false;
      qtyLabel.textContent = c.qty.label;
      qtyRange.min = c.qty.min; qtyRange.max = c.qty.max;
      qtyRange.value = curQty(); qtyOut.textContent = curQty();
    } else { qtyBlock.hidden = true; }
    render();
  }
  function setQty(v) {
    var c = CONCERNS[state.c]; if (!c.qty) return;
    v = Math.max(c.qty.min, Math.min(c.qty.max, v));
    state.q[c.id] = v; qtyRange.value = v; qtyOut.textContent = v; render();
  }
  qtyRange.addEventListener('input', function () { setQty(parseInt(qtyRange.value, 10)); });
  $('#qtyMinus').addEventListener('click', function () { setQty(curQty() - 1); });
  $('#qtyPlus').addEventListener('click', function () { setQty(curQty() + 1); });

  function setIntl(v) {
    state.intl = v;
    $('#segLocal').setAttribute('aria-pressed', v ? 'false' : 'true');
    $('#segIntl').setAttribute('aria-pressed', v ? 'true' : 'false');
    render();
  }
  $('#segLocal').addEventListener('click', function () { setIntl(false); });
  $('#segIntl').addEventListener('click', function () { setIntl(true); });

  function priceOf(it, q) { return it.per ? [it.min * q, it.max * q] : [it.min, it.max]; }
  function render() {
    var c = CONCERNS[state.c], q = curQty(), main = c.items[0], p = priceOf(main, q);
    $('#plKicker').textContent = 'Önerilen plan · ' + c.label;
    $('#plTitle').textContent = main.name;
    $('#plTotal').textContent = range(p[0], p[1]);
    var sub = main.per ? (q + ' diş × ' + range(main.min, main.max) + ' / diş') : 'Paket fiyat aralığı';
    if (state.intl && main.nights > 0) sub += ' · Konaklama (opsiyonel) ≈ ' + range(main.nights * 70, main.nights * 110) + ' / ' + main.nights + ' gece';
    if (state.intl) sub += ' · Transfer ve koordinasyon ücretsiz';
    $('#plSub').textContent = sub;
    $('#plDur').textContent = main.dur;
    $('#plVisitsLabel').textContent = state.intl ? 'Seyahat' : 'Ziyaret';
    $('#plVisits').textContent = state.intl ? main.intl : main.visits;
    $('#plWarranty').textContent = main.warranty;
    var ul = $('#plAlts'); ul.innerHTML = '';
    c.items.slice(1).forEach(function (it) {
      var pr = priceOf(it, q), li = d.createElement('li');
      var left = d.createElement('span'), right = d.createElement('span'), sm = d.createElement('small');
      left.textContent = it.name; sm.textContent = it.dur + (it.per ? ' · ' + q + ' diş' : '');
      left.appendChild(sm); right.textContent = range(pr[0], pr[1]);
      li.appendChild(left); li.appendChild(right); ul.appendChild(li);
    });
    var res = $('#plResult'); res.classList.remove('flash'); void res.offsetWidth; res.classList.add('flash');
  }
  $('#plBook').addEventListener('click', function () {
    var c = CONCERNS[state.c], q = curQty(), m = c.items[0], p = priceOf(m, q);
    var note = 'Planlayıcı: ' + c.label + ' · ' + m.name + (m.per ? ' · ' + q + ' diş' : '') + ' · ' + range(p[0], p[1]) + ' · ' + (state.intl ? 'Yurt dışından geliyorum' : 'İstanbul’dayım');
    openBooking(state.intl ? 'Yurt Dışı Hasta Planlaması' : m.service, note);
  });
  $('#plAsk').addEventListener('click', function () {
    var c = CONCERNS[state.c], m = c.items[0];
    openConsole(m.name + ' hakkında ' + (state.intl ? 'yurt dışından gelecek bir hasta olarak ' : '') + 'detaylı bilgi alabilir miyim?');
  });
  selectConcern(0);

  /* ---------- Doctors: booking with note ---------- */
  $$('[data-doc-book]').forEach(function (b) {
    b.addEventListener('click', function () { openBooking(b.getAttribute('data-doc-book'), b.getAttribute('data-note')); });
  });

  /* ---------- International language tabs ---------- */
  var MSG = {
    tr: 'Röntgeninizi veya birkaç fotoğrafınızı paylaşın; hekimlerimiz 24 saat içinde ön planı ve tahmini bütçeyi hazırlasın. Uçuş, transfer ve otel organizasyonunu ben yaparım.',
    en: 'Send us your X-ray or a few photos and our dentists will prepare a treatment outline and budget within 24 hours. I take care of your transfer, hotel and the full 5-day schedule.',
    de: 'Senden Sie uns Ihr Röntgenbild oder einige Fotos – unsere Zahnärzte erstellen innerhalb von 24 Stunden einen Behandlungsplan mit Kostenrahmen. Transfer, Hotel und den 5-Tage-Ablauf organisiere ich für Sie.'
  };
  var langTabs = $$('.lang-tab'), coordMsg = $('#coordMsg');
  function setLang(code) {
    langTabs.forEach(function (t) { var on = t.getAttribute('data-lang') === code; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; });
    coordMsg.classList.add('swap');
    setTimeout(function () { coordMsg.textContent = MSG[code]; coordMsg.setAttribute('lang', code); coordMsg.classList.remove('swap'); }, reduce ? 0 : 180);
  }
  langTabs.forEach(function (t, i) {
    t.addEventListener('click', function () { setLang(t.getAttribute('data-lang')); });
    t.addEventListener('keydown', function (e) {
      var n = i;
      if (e.key === 'ArrowRight') n = (i + 1) % langTabs.length; else if (e.key === 'ArrowLeft') n = (i + langTabs.length - 1) % langTabs.length; else return;
      e.preventDefault(); setLang(langTabs[n].getAttribute('data-lang')); langTabs[n].focus();
    });
  });

  /* ---------- Clinic hours: highlight today + open/closed ---------- */
  (function () {
    var H = { 0: null, 1: [570, 1140], 2: [570, 1140], 3: [570, 1140], 4: [570, 1140], 5: [570, 1140], 6: [600, 1020] };
    var DN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    var day = new Date().getDay(), mins = new Date().getHours() * 60 + new Date().getMinutes();
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Istanbul', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var map = {}; parts.forEach(function (p) { map[p.type] = p.value; });
      day = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[map.weekday];
      mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);
    } catch (e) {}
    function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
    var row = $('#hours tr[data-d="' + day + '"]'); if (row) row.classList.add('today');
    var pill = $('#openPill'), t = H[day], txt, closed = false;
    if (t && mins >= t[0] && mins < t[1]) txt = 'Şu an açık · ' + hm(t[1]) + '’a kadar';
    else {
      closed = true;
      if (t && mins < t[0]) txt = 'Şu an kapalı · bugün ' + hm(t[0]) + '’da açılıyor';
      else {
        var n = 1; while (!H[(day + n) % 7]) n++;
        var nd = (day + n) % 7;
        txt = 'Şu an kapalı · ' + (n === 1 ? 'yarın' : DN[nd]) + ' ' + hm(H[nd][0]) + '’da açılıyor';
      }
    }
    pill.textContent = txt; pill.classList.toggle('closed', closed);
  })();
})();
