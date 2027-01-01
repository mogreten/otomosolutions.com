window.DEMO_CONFIG = {
  otomoKey: 'otm_zMUVUaqX_DQDdkZMweZRCNFS6Lmt6NPgiymCnhdmpEc',
  brand: 'Atelier Lumina',
  sector: 'Güzellik & Medikal Estetik',
  consoleTitle: 'Lumina Bakım Danışmanı',
  placeholder: 'Cildin için ne arıyorsun? (Leke, lazer, fiyat, ücretsiz analiz…)',
  barButton: 'Danış →',
  dockText: 'Cilt analizi, lazer, fiyatlar veya protokoller hakkında sor…',
  welcome: 'Hoş geldiniz! **Atelier Lumina** protokolleri, fiyatları, seans sürelerini ve bakım sonrası önerilerini sorabilir ya da ücretsiz 3D cilt analizi ayırtabilirsiniz.',
  bookingTitle: 'Bebek Stüdyo Randevusu',
  bookingSubtitle: 'Size özel sakin ve mahrem seansınızı hemen planlayalım.',
  bookingServiceLabel: 'Tercih Ettiğiniz İşlem',
  bookingOptions: [
    'Ücretsiz Cilt Analizi',
    'Hydra-Glow & LED',
    'BBL Leke & Kızarıklık',
    'Buz Başlıklı Lazer Epilasyon',
    'Gençlik Aşısı & Kolajen',
  ],
  bookingSubmit: 'Randevuyu Planla',
  bookingCta: 'Ücretsiz cilt analizi al',
  fallbackSection: { label: 'Protokol menüsünü incele', href: '#fiyatlar' },
  chips: [
    { label: 'Fiyatlar ne kadar?', prompt: 'Protokollerin seans süreleri ve fiyatları nedir?' },
    { label: 'Cilt analizi ücretsiz mi?', prompt: 'Ücretsiz 3D cilt analizi neleri kapsıyor?' },
    { label: 'Lazer kaç seans?', prompt: 'Buz başlıklı lazer epilasyon kaç seans sürer ve acılı mı?' },
    { label: 'Leke için ne önerirsin?', prompt: 'Güneş lekesi ve ton eşitsizliği için hangi bakım uygun?' },
    { label: 'Pazar açık mısınız?', prompt: 'Hafta sonu ve Pazar günü açık mısınız?' },
  ],
  index: [
    { title: 'İnteraktif Protokol Seçici', desc: 'Cildinizin ihtiyacına göre anında öneri', href: '#secici', keywords: 'cilt rehberi isilti leke lazer sikilasma protokol' },
    { title: 'Protokol Menüsü & Fiyatlar', desc: 'Süre ve TL fiyatlarıyla tüm seanslar', href: '#fiyatlar', keywords: 'fiyat ucret liste menu hydra glow bbl lazer genclik asisi kolajen' },
    { title: '30 Saniyelik Cilt Testi', desc: '3 soruda size uygun protokol önerisi', href: '#test', keywords: 'test quiz oneri cilt tipi' },
    { title: 'İlk Ziyaret Nasıl Geçer?', desc: 'Analiz, hekim planı ve ilk uygulama', href: '#ziyaret', keywords: 'ilk randevu analiz surec' },
    { title: 'Hekimin Notu', desc: 'Hekim kontrolü ve takip güvencesi', href: '#hekim', keywords: 'doktor hekim muayene guvence' },
    { title: 'Bakım Rehberi', desc: 'Seans öncesi ve sonrası öneriler', href: '#bakim', keywords: 'oncesi sonrasi bakim spf guneş kizariklik' },
    { title: 'Bebek Stüdyo & Çalışma Saatleri', desc: 'Adres ve Salı–Pazar 10:00–20:00 saatleri', href: '#iletisim', keywords: 'adres ulasim saat acik pazar bebek' },
  ],
  kb: [
    {
      patterns: ['fiyat', 'kac tl', 'ne kadar', 'tutar', 'paket', 'kac para', 'pahali'],
      reply: '**Güncel seans fiyatlarımız (KDV dahil):**\n• **Hydra-Glow & LED** · 60 dk · ₺4.500\n• **BBL Leke & Kızarıklık** · 35 dk · ₺7.500 / seans\n• **Buz Başlıklı Lazer Epilasyon** · 20–45 dk · bölgeye göre ₺1.800’den başlar\n• **Gençlik Aşısı & Kolajen** · 30 dk · ₺12.000 – ₺18.000 (içeriğe göre)\n\n3D cilt analizi ise **ücretsizdir**. Kesin plan hekim değerlendirmesinden sonra netleşir.',
      actions: [{ label: 'Ücretsiz cilt analizi ayırt', booking: true, service: 'Ücretsiz Cilt Analizi' }, { label: 'Fiyat menüsüne git', href: '#fiyatlar' }],
    },
    {
      patterns: ['analiz', 'ucretsiz', 'cilt tipi', 'ilk ziyaret', 'ilk randevu', 'ne getirmem'],
      reply: '**3D Cilt Analizimiz tamamen ücretsizdir** (20 dk):\n• Nem oranı, güneş lekeleri, gözenek yapısı ve elastikiyet cihazla ölçülür.\n• Ardından hekimimiz 10 dk ayırıp beklentinizi dinler; hiçbir işleme zorlamadan seans sayısı ve bütçeyi yazılı paylaşır.\n• Yanınızda bir şey getirmenize gerek yok; yalnızca kullandığınız ürün ve ilaçları bilmeniz yeterli.',
      actions: [{ label: 'Ücretsiz cilt analizi ayırt', booking: true, service: 'Ücretsiz Cilt Analizi' }, { label: 'İlk ziyaret adımları', href: '#ziyaret' }],
    },
    {
      patterns: ['lazer', 'epilasyon', 'tuy', 'aci', 'buz'],
      reply: '**Buz başlıklı lazer epilasyon** ortalama **6–8 seansta** kalıcı pürüzsüzlük sağlar:\n• −4°C soğutmalı başlık sayesinde konforludur, tüm cilt tonlarına ve 4 mevsim uygundur.\n• Süre bölgeye göre 20–45 dk, fiyatlar **₺1.800’den** başlar.\n• İlk görüşmede deneme atışı ücretsizdir.',
      actions: [{ label: 'Lazer randevusu al', booking: true, service: 'Buz Başlıklı Lazer Epilasyon' }, { label: 'Bakım rehberi', href: '#bakim' }],
    },
    {
      patterns: ['leke', 'ton', 'gunes', 'kizariklik', 'bbl', 'kilcal'],
      reply: 'Leke ve kızarıklık için **BBL Leke & Kızarıklık** protokolümüz öne çıkar:\n• 35 dk, seans başı **₺7.500**; iyileşme süresi gerektirmez.\n• Çoğu kişide 2–3 seansta belirgin sonuç görülür.\n• Seans sonrası SPF 50 kullanımı çok önemlidir.',
      actions: [{ label: 'BBL Leke randevusu al', booking: true, service: 'BBL Leke & Kızarıklık' }, { label: 'Seans öncesi/sonrası', href: '#bakim' }],
    },
    {
      patterns: ['hydra', 'glow', 'gozenek', 'nem', 'isilti', 'led', 'donuk', 'etkinlik', 'dugun'],
      reply: '**Hydra-Glow & LED** (60 dk, **₺4.500**): derin gözenek arındırma, antioksidan serum infüzyonu ve LED ışık terapisi. Aynı gün makyaj yapabilirsiniz; özel bir etkinlik öncesi için ideal, düzenli bakım için 3–4 haftada bir önerilir.',
      actions: [{ label: 'Hydra-Glow randevusu al', booking: true, service: 'Hydra-Glow & LED' }],
    },
    {
      patterns: ['genclik', 'kolajen', 'biyostimulasyon', 'sikilasma', 'kirisiklik', 'cizgi', 'sarkma', 'asi'],
      reply: '**Gençlik Aşısı & Kolajen** (30 dk, **₺12.000 – ₺18.000**): uzman hekim uygulamasıdır; yüz ifadenizi değiştirmeden cildin kendi kolajen üretimini uyarır, sonuç 2–4 hafta içinde kademeli olgunlaşır. Uygulama öncesi muayene yapılır.',
      actions: [{ label: 'Hekim görüşmesi ayırt', booking: true, service: 'Gençlik Aşısı & Kolajen' }, { label: 'Hekimin notu', href: '#hekim' }],
    },
    {
      patterns: ['oncesi', 'sonrasi', 'bakim sonrasi', 'spf', 'kabuk', 'makyaj'],
      reply: 'Kısaca: seans öncesi güneşten ve retinol/asit ürünlerden uzak durun, sonrasında her gün **SPF 50** kullanın. Her protokolün ayrıntılı öncesi/sonrası listesi sayfadaki **Bakım Rehberi** bölümünde; hekimimiz durumunuza göre ek yönlendirme yapar.',
      actions: [{ label: 'Bakım rehberini aç', href: '#bakim' }],
    },
    {
      patterns: ['doktor', 'hekim', 'muayene', 'guvenli', 'takip'],
      reply: 'Her protokol öncesinde **yüz yüze hekim muayenesi** yapılır, cihaz ve ürünlerimiz onaylıdır, sarf malzemeler tek kullanımlıktır. Uygulama sonrası 7 gün boyunca WhatsApp üzerinden hekim takibi sunuyoruz.',
      actions: [{ label: 'Ücretsiz analiz ayırt', booking: true, service: 'Ücretsiz Cilt Analizi' }],
    },
    {
      patterns: ['pazar', 'hafta sonu', 'saat', 'acik', 'bebek', 'adres', 'nerede', 'ulasim', 'otopark', 'konum'],
      reply: 'Stüdyomuz **Bebek, Cevdetpaşa Caddesi**’nde, **Salı – Pazar 10:00 – 20:00** arası açıktır (Pazartesi kapalıyız). Pazar öğleden sonra da seans bulabilirsiniz.',
      actions: [{ label: 'Hafta sonu seansı talep et', booking: true, service: 'Ücretsiz Cilt Analizi', note: 'Pazar öğleden sonra için randevu rica ediyorum.' }, { label: 'Adres ve saatler', href: '#iletisim' }],
    },
  ],
};

(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  var SCENES = {
    atelier: { label: 'Atelier · Bebek', quote: '“En iyi dokunuş, ne yaptırdığınızı kimsenin anlamadığı ama dinlenmiş göründüğünüzü söylediği dokunuştur.”' },
    glow: { label: 'Hydra-Glow & LED', quote: '“Bir damla, bir ışık; cilt kendi parlaklığını hatırlar.”' },
    skin: { label: 'Leke & Ton Eşitleme', quote: '“Işık, cildin en dürüst aynasıdır.”' },
    room: { label: 'Uygulama Odası', quote: '“Sessizlik de bakımın bir parçasıdır.”' },
    hands: { label: 'Hekim Dokunuşu', quote: '“Az, ama doğru yerde.”' },
    botanik: { label: 'Sade İçerikler', quote: '“Kısa formüller, ölçülü dozlar.”' },
  };
  var ORDER = ['atelier', 'glow', 'skin', 'room', 'hands', 'botanik'];

  var MOODS = {
    glow: { title: 'Hydra-Glow & LED', price: '₺4.500', unit: 'seans başı', meta: '60 dk · Sosyal hayata anında dönüş', scene: 'glow', svc: 'Hydra-Glow & LED',
      desc: 'Derin gözenek arındırma, antioksidan serum infüzyonu ve LED ışık terapisiyle tek seansta fark edilen canlılık ve dolgun nem dengesi.',
      steps: ['Çift aşamalı arındırma ve hafif enzim peeling', 'Hyaluronik ve C vitamini serum infüzyonu', '12 dakikalık LED ışık maskesi ve sakinleştirici kapanış'],
      ask: 'Hydra-Glow ve LED bakımı hakkında bilgi verir misin?' },
    leke: { title: 'BBL Leke & Kızarıklık', price: '₺7.500', unit: 'seans başı', meta: '35 dk · İyileşme süresi gerektirmez', scene: 'skin', svc: 'BBL Leke & Kızarıklık',
      desc: 'Güneş lekeleri, kılcal görünüm ve mat cilt tonunu hedefleyen gelişmiş ışık protokolü. 2–3 seansta duru ve eşit bir görünüm.',
      steps: ['Cilt tipi ve leke haritası çıkarımı', 'Hedefli ışık atışları, soğutmalı başlıkla', 'Sakinleştirici maske ve SPF 50 ile çıkış'],
      ask: 'BBL leke tedavisi kaç seans sürer ve sonrasında nelere dikkat etmeliyim?' },
    lazer: { title: 'Buz Başlıklı Lazer Epilasyon', price: '₺1.800’den', unit: 'bölgeye göre', meta: '20–45 dk · 4 mevsim konforlu', scene: 'room', svc: 'Buz Başlıklı Lazer Epilasyon',
      desc: 'Tüm cilt tonlarına uyumlu, −4°C soğutmalı başlıkla konforlu uygulama. İlk ziyarette ücretsiz deneme atışı dahil; ortalama 6–8 seans.',
      steps: ['Ücretsiz deneme atışı ve hekim onayı', 'Bölgeye göre 20–45 dk uygulama', 'Seans takvimi ve bakım sonrası kartı'],
      ask: 'Buz başlıklı lazer epilasyon kaç seans sürer ve acıtır mı?' },
    siki: { title: 'Gençlik Aşısı & Kolajen', price: '₺12.000–18.000', unit: 'içeriğe göre', meta: '30 dk · Uzman hekim uygulaması', scene: 'hands', svc: 'Gençlik Aşısı & Kolajen',
      desc: 'Yüz ifadenizi değiştirmeden cildin kendi kolajen üretimini uyaran, dinlenmiş ve sıkı bir görünüm sağlayan hekim protokolü.',
      steps: ['Yüz yüze hekim muayenesi ve içerik seçimi', 'İnce uçlu, minimal uygulama', '7 gün WhatsApp üzerinden hekim takibi'],
      ask: 'Gençlik aşısı ile kolajen biyostimülasyon arasındaki fark nedir?' },
  };

  var RESULTS = {
    glow: { title: 'Hydra-Glow & LED', dur: '60 dk', price: '₺4.500', scene: 'glow', svc: 'Hydra-Glow & LED', desc: 'Cildiniz nem ve canlılık istiyor. Tek seansta gözenekleri arındırıp ışıltıyı geri getirir; aynı gün makyaj ve sosyal hayata devam edebilirsiniz.' },
    leke: { title: 'BBL Leke & Kızarıklık', dur: '35 dk', price: '₺7.500 / seans', scene: 'skin', svc: 'BBL Leke & Kızarıklık', desc: 'Ton eşitsizliği ve kızarıklık ön planda. Hedefli ışık protokolüyle 2–3 seansta daha duru bir görünüm hedefliyoruz; iyileşme süresi gerekmez.' },
    lazer: { title: 'Buz Başlıklı Lazer Epilasyon', dur: '20–45 dk', price: '₺1.800’den', scene: 'room', svc: 'Buz Başlıklı Lazer Epilasyon', desc: 'Konforlu ve kalıcı bir çözüm arıyorsunuz. Soğutmalı başlık sayesinde tahriş riski düşük; ilk ziyarette deneme atışı ücretsizdir.' },
    siki: { title: 'Gençlik Aşısı & Kolajen', dur: '30 dk', price: '₺12.000–18.000', scene: 'hands', svc: 'Gençlik Aşısı & Kolajen', desc: 'Elastikiyet ve dolgunluk için cildin kendi kolajenini uyarmak en doğal yol. Hekim muayenesiyle size özel içerik belirlenir.' },
  };

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  document.addEventListener('DOMContentLoaded', function () {
    var visual = $('.visual');
    var imgs = {};
    $$('.ph').forEach(function (im) { imgs[im.dataset.scene] = im; });
    var cap = $('#v-cap'), capLabel = $('#v-label'), capQuote = $('#v-quote');
    var ticks = $$('#v-ticks i');
    var sections = $$('main > section');
    var navLinks = $$('.ed-links a');
    var mq = window.matchMedia('(max-width: 980px)');

    var state = { scene: 'atelier', mood: 'glow', quiz: 'botanik', forced: null, swapTimer: null };

    /* ---------- scene engine ---------- */
    function setScene(name) {
      if (!name || name === state.scene || !imgs[name]) return;
      state.scene = name;
      Object.keys(imgs).forEach(function (k) { imgs[k].classList.toggle('is-on', k === name); });
      ticks.forEach(function (t, i) { t.classList.toggle('is-on', ORDER[i] === name); });
      var s = SCENES[name];
      if (reduce) { capLabel.textContent = s.label; capQuote.textContent = s.quote; return; }
      cap.classList.add('is-swap');
      clearTimeout(state.swapTimer);
      state.swapTimer = setTimeout(function () {
        capLabel.textContent = s.label;
        capQuote.textContent = s.quote;
        cap.classList.remove('is-swap');
      }, 260);
    }
    function sceneOf(sec) {
      var d = sec.dataset.scene;
      if (d === 'mood') return MOODS[state.mood].scene;
      if (d === 'quiz') return state.quiz;
      return d;
    }
    var activeId = 'hero';
    function update() {
      var barH = parseFloat(getComputedStyle(root).getPropertyValue('--dc-demo-bar-h')) || 40;
      var line = mq.matches ? barH + visual.offsetHeight + 90 : barH + 74 + window.innerHeight * 0.28;
      var cur = sections[0];
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= line) cur = sections[i];
      }
      activeId = cur.id;
      var navId = { hekim: 'ziyaret', yorumlar: 'ziyaret', hero: '' }[activeId] || activeId;
      navLinks.forEach(function (a) { a.classList.toggle('is-on', a.dataset.sec === navId); });
      setScene(state.forced || sceneOf(cur));
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
    window.addEventListener('resize', update);

    /* row hover → scene override */
    $$('.row[data-scene]').forEach(function (row) {
      row.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { state.forced = row.dataset.scene; update(); } });
      row.addEventListener('pointerleave', function () { state.forced = null; update(); });
      row.addEventListener('focusin', function () { state.forced = row.dataset.scene; update(); });
      row.addEventListener('focusout', function () { state.forced = null; update(); });
    });

    /* ---------- mood selector ---------- */
    var pills = $$('.pill');
    var moodCard = $('#mood-card');
    function renderMood(key) {
      var m = MOODS[key];
      $('#m-title').textContent = m.title;
      $('#m-price').textContent = m.price;
      $('#m-unit').textContent = m.unit;
      $('#m-meta').textContent = m.meta;
      $('#m-desc').textContent = m.desc;
      var ul = $('#m-steps'); ul.textContent = '';
      m.steps.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
      $('#m-cta').setAttribute('data-open-booking', m.svc);
      $('#m-ask').setAttribute('data-open-console', m.ask);
    }
    renderMood('glow');
    pills.forEach(function (p) {
      p.addEventListener('click', function () {
        var key = p.dataset.mood;
        if (key === state.mood) return;
        state.mood = key;
        pills.forEach(function (x) { var on = x === p; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
        if (reduce) { renderMood(key); update(); return; }
        moodCard.classList.add('is-swap');
        setTimeout(function () { renderMood(key); moodCard.classList.remove('is-swap'); }, 220);
        update();
      });
    });

    /* ---------- skin quiz ---------- */
    var quiz = $('#quiz');
    var steps = $$('.q-step', quiz);
    var prog = $$('.q-prog i', quiz);
    var resultEl = $('#q-result');
    var qs = { i: 0, picks: [] };
    function showStep(i) {
      qs.i = i;
      steps.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      prog.forEach(function (p, k) { p.classList.toggle('is-on', k <= i); });
      resultEl.classList.remove('is-on');
      $('.q-prog', quiz).style.display = '';
    }
    function parse(str) { var o = {}; str.split(',').forEach(function (p) { var kv = p.split(':'); o[kv[0]] = +kv[1]; }); return o; }
    function finishQuiz() {
      var tot = { glow: 0, leke: 0, lazer: 0, siki: 0 };
      qs.picks.forEach(function (pk) { Object.keys(pk).forEach(function (k) { tot[k] += pk[k]; }); });
      var first = qs.picks[0] ? Object.keys(qs.picks[0])[0] : 'glow';
      var best = first;
      Object.keys(tot).forEach(function (k) { if (tot[k] > tot[best]) best = k; });
      var r = RESULTS[best];
      $('#r-title').textContent = r.title;
      $('#r-dur').textContent = r.dur;
      $('#r-price').textContent = r.price;
      $('#r-desc').textContent = r.desc;
      $('#r-cta').setAttribute('data-open-booking', r.svc);
      $('#r-ask').setAttribute('data-open-console', r.title + ' hakkında bana önerilen protokolü detaylı anlatır mısın?');
      steps.forEach(function (s) { s.classList.remove('is-on'); });
      prog.forEach(function (p) { p.classList.add('is-on'); });
      resultEl.classList.add('is-on');
      state.quiz = r.scene;
      update();
    }
    $$('.opt', quiz).forEach(function (o) {
      o.addEventListener('click', function () {
        qs.picks[qs.i] = parse(o.dataset.s);
        if (qs.i < steps.length - 1) showStep(qs.i + 1); else finishQuiz();
      });
    });
    $$('[data-back]', quiz).forEach(function (b) {
      b.addEventListener('click', function () { qs.picks.length = Math.max(0, qs.i - 1); showStep(Math.max(0, qs.i - 1)); });
    });
    $('#r-reset').addEventListener('click', function () {
      qs.picks = []; state.quiz = 'botanik'; showStep(0); update();
    });

    /* ---------- testimonials ---------- */
    var quotes = $$('.qs');
    var qi = 0;
    function showQuote(n) {
      qi = (n + quotes.length) % quotes.length;
      quotes.forEach(function (q, k) { q.classList.toggle('is-on', k === qi); });
      $('#q-count').textContent = (qi + 1) + ' / ' + quotes.length;
    }
    $('#q-prev').addEventListener('click', function () { showQuote(qi - 1); });
    $('#q-next').addEventListener('click', function () { showQuote(qi + 1); });

    /* ---------- accordion ---------- */
    var accBtns = $$('.acc-btn');
    accBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var open = b.getAttribute('aria-expanded') === 'true';
        accBtns.forEach(function (x) {
          var on = x === b && !open;
          x.setAttribute('aria-expanded', on ? 'true' : 'false');
          document.getElementById(x.getAttribute('aria-controls')).classList.toggle('is-on', on);
        });
      });
    });

    /* ---------- opening hours ---------- */
    (function () {
      var now;
      try { now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Istanbul' })); } catch (e) { now = new Date(); }
      var d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
      $$('#hours li').forEach(function (li) { li.classList.toggle('is-today', +li.dataset.d === d); });
      var badge = $('#open-badge');
      var isOpen = d !== 1 && h >= 10 && h < 20;
      badge.classList.toggle('is-open', isOpen);
      if (isOpen) badge.textContent = 'Şu an açık · 20:00’ye kadar';
      else if (d === 1) badge.textContent = 'Bugün kapalı · yarın 10:00’da açılıyoruz';
      else if (h < 10) badge.textContent = 'Şu an kapalı · bugün 10:00’da açılıyoruz';
      else badge.textContent = 'Şu an kapalı · ' + (d === 0 ? 'Pazartesi kapalı, Salı 10:00’da açılıyoruz' : 'yarın 10:00’da açılıyoruz');
    })();

    /* ---------- reveal ---------- */
    var rv = $$('.rv');
    if (reduce || !('IntersectionObserver' in window)) {
      rv.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
      rv.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
    }

    update();
    var at = /[?&]at=(\w+)/.exec(location.search); /*TMP*/
    if (at && document.getElementById(at[1])) { root.style.scrollBehavior = 'auto'; window.scrollTo(0, document.getElementById(at[1]).getBoundingClientRect().top + window.scrollY - 130); update(); }
  });
})();
