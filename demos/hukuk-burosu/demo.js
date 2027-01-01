window.DEMO_CONFIG = {
  otomoKey: 'otm_UM3bnqJQOe9LnMIBoMxhfmMPClfqyD1ubN5YiJWINiM',
  brand: 'Aksoy & Partners',
  sector: 'Hukuk & Danışmanlık',
  ribbonBackLabel: '← Tüm demolar',
  ribbonBadge: 'Otomo Smart Web · Hukuk Bürosu',
  ribbonCta: 'Benzer bir site isteyin ↗',
  consoleTitle: 'Aksoy & Partners · Asistan',
  placeholder: 'Büro hakkında bir soru sorun…',
  dockText: 'Asistana sor',
  welcome: 'Merhaba, çalışma alanlarımız, ofislerimiz ve ön görüşme süreci hakkında bilgi verebilirim. Bu bir demodur. Lütfen kişisel bilgi veya dosya ayrıntısı paylaşmayın.',
  bookingTitle: 'Ön görüşme talebi',
  bookingSubtitle: 'Bu form örnek amaçlıdır. Lütfen gerçek iletişim bilgisi veya dosya ayrıntısı girmeyin.',
  bookingServiceLabel: 'Hukuki Konu',
  bookingOptions: [
    'Ön Görüşme',
    'Avusturya / AB Şirket Kuruluşu',
    'Şirketler & Ticaret Hukuku',
    'Sözleşme Hazırlama & İnceleme',
    'KVKK & GDPR Uyumu',
    'İş Hukuku Danışmanlığı',
    'Ticari Uyuşmazlık & Tahkim',
  ],
  bookingNoteLabel: 'Görüşme tercihiniz (isteğe bağlı)',
  bookingNotePlaceholder: 'Örn. Viyana ofisinde, öğleden sonra',
  bookingSubmit: 'Talebi önizle',
  bookingCta: 'Ön görüşme talep edin',
  fallbackSection: { label: 'Çalışma alanlarımız', href: '#alanlar' },
  chips: [
    { label: 'Avusturya’da şirket kuruluşu', prompt: 'Avusturya’da şirket kuruluşu süreci nasıl ilerliyor?' },
    { label: 'Sözleşme inceleme süreci', prompt: 'Ticari sözleşme veya SaaS sözleşmesi incelemesi nasıl yapılıyor?' },
    { label: 'KVKK & GDPR uyumu', prompt: 'Hem Türkiye hem AB müşterileri için KVKK ve GDPR uyumu yapıyor musunuz?' },
    { label: 'Ön görüşme nasıl alınır?', prompt: 'Avukatla ön görüşme ve ücretlendirme nasıl işliyor?' },
    { label: 'Tahkim mi dava mı?', prompt: 'Yurt dışındaki bir alacak için tahkim mi dava mı tercih edilmeli?' },
  ],
  index: [
    { title: 'Avusturya’da şirket kuruluşu', desc: 'Şirket türleri ve tescil', href: '#kurulus', keywords: 'avusturya viyana gmbh ab avrupa uid' },
    { title: 'Şirketler ve ticaret hukuku', desc: 'Kuruluş, ortaklık ve birleşme süreçleri', href: '#sirketler', keywords: 'sirket kurulus ltd as ortaklik ticaret' },
    { title: 'Uluslararası sözleşmeler', desc: 'Türkçe, İngilizce ve Almanca sözleşmeler', href: '#sozlesmeler', keywords: 'sozlesme saas nda yazilim lisans' },
    { title: 'Kişisel verilerin korunması', desc: 'KVKK ve GDPR uyumu', href: '#veri', keywords: 'kvkk gdpr veri koruma gizlilik' },
    { title: 'İş hukuku', desc: 'Yönetici sözleşmeleri ve iş uyuşmazlıkları', href: '#istihdam', keywords: 'is hukuku fesih rekabet' },
    { title: 'Uyuşmazlık çözümü ve tahkim', desc: 'Yurt dışı alacak, dava ve tahkim', href: '#tahkim', keywords: 'alacak tahsil dava tahkim viac uyusmazlik' },
    { title: 'Dosya yönlendirici', desc: 'Konunuza göre avukat, masa ve ilk yanıt süresi', href: '#yonlendirme', keywords: 'yonlendirme masa acil hizli ilk yanit hangi avukat' },
    { title: 'Gizlilik taahhüdü', desc: 'Avukatlık sırrı ve çıkar çatışması taraması', href: '#gizlilik', keywords: 'gizlilik sir avukatlik sirri guvenlik sifreli' },
    { title: 'Kısa brifingler', desc: 'FlexCo/GmbH, SaaS sözleşmeleri, KVKK ve GDPR', href: '#brifingler', keywords: 'makale yazi flexco gmbh saas kvkk brifing' },
    { title: 'Avukatlarımız', desc: 'Defne Aksoy, Lukas Brandner, Emre Tunalı', href: '#avukatlar', keywords: 'avukat ekip ortak kim' },
    { title: 'İstanbul & Viyana Ofislerimiz', desc: 'Levent ve 1010 Wien', href: '#ofisler', keywords: 'ofis adres viyana istanbul telefon' },
  ],
  kb: [
    {
      patterns: ['avusturya', 'viyana', 'avrupa', 'gmbh', 'sirket kurulus'],
      reply: '**Avusturya ve AB’de şirket kuruluşu** sürecini İstanbul ve Viyana ofislerimiz birlikte yürütür:\n• Faaliyet alanınıza göre **Einzelunternehmen**, **FlexCo** veya **GmbH** yapısı, vergi/UID kaydı ve gerekli ticari izinler (Gewerbe) planlanır.\n• Türkiye’deki mevcut şirketinizle faturalama, çifte vergilendirme ve sözleşme yapısı baştan uyumlu kurulur.',
      actions: [
        { label: 'AB şirket kuruluşu ön görüşmesi', booking: true, service: 'Avusturya / AB Şirket Kuruluşu' },
        { label: 'Viyana ofisini gör', href: '#ofisler' },
      ],
    },
    {
      patterns: ['sozlesme', 'saas', 'nda', 'inceleme', 'ticari'],
      reply: 'Ticari ve teknoloji sözleşmelerinizi **Türkçe, İngilizce veya Almanca** olarak hazırlıyor ve revize ediyoruz:\n• İlk inceleme genellikle **2–3 iş günü** içinde risk notlarıyla birlikte teslim edilir.\n• Düzenli sözleşme ihtiyacı olan şirketler için aylık kurumsal danışmanlık modeli de sunuyoruz.',
      actions: [
        { label: 'Sözleşme inceleme talebi oluştur', booking: true, service: 'Sözleşme Hazırlama & İnceleme' },
      ],
    },
    {
      patterns: ['kvkk', 'gdpr', 'veri', 'gizlilik'],
      reply: 'Hem Türkiye’ye hem Avrupa’ya hizmet veren işletmeler için **çift taraflı KVKK + GDPR uyum paketi** hazırlıyoruz:\n• Aydınlatma metinleri, çerez/gizlilik politikaları, DPA sözleşmeleri ve yurt dışına veri aktarım uyumu tek elden tamamlanır.',
      actions: [
        { label: 'KVKK / GDPR danışmanlığı iste', booking: true, service: 'KVKK & GDPR Uyumu' },
      ],
    },
    {
      patterns: ['alacak', 'tahsil', 'tahkim', 'dava', 'uyusmazlik'],
      reply: 'Yurt dışındaki alacak ve uyuşmazlıklarda önce **sözleşmedeki yetki maddesine** bakarız:\n• Mahkeme mi tahkim mi yetkili, hangi hukuk uygulanır, netleşir.\n• İhtar, dava ve tahkimi süre ve masraf açısından karşılaştırıp size yazılı sunarız.',
      actions: [
        { label: 'Uyuşmazlık için görüşme iste', booking: true, service: 'Ticari Uyuşmazlık & Tahkim' },
      ],
    },
    {
      patterns: ['gizli', 'sir saklama', 'avukatlik sirri', 'guvenlik', 'sifreli'],
      reply: 'Avukat ile müvekkil arasındaki her görüşme **avukatlık sırrı** kapsamındadır:\n• Başvurunuzun varlığı dahil hiçbir bilgi üçüncü kişilerle paylaşılmaz.\n• Her yeni dosyadan önce iki ofiste **çıkar çatışması taraması** yapılır.\n• Belgeler uçtan uca şifreli bir veri odasında paylaşılır. Bu demoda gerçek veri yüklemeyin.',
      actions: [
        { label: 'Gizlilik taahhüdümüz', href: '#gizlilik' },
      ],
    },
    {
      patterns: ['calisma saat', 'mesai', 'adres', 'ofisiniz', 'telefon'],
      reply: 'İki ofisimiz hafta içi çalışır:\n• **İstanbul (Levent):** 09:00 – 18:30\n• **Viyana (1010 Wien, Kärntner Ring):** 09:00 – 17:30\nSüreli acil dosyalar için hafta sonu da nöbetçi avukat hattımız vardır.',
      actions: [
        { label: 'Ofislerimizi gör', href: '#ofisler' },
        { label: 'Ön görüşme talep edin', booking: true, service: 'Ön Görüşme' },
      ],
    },
    {
      patterns: ['gorusme', 'ucret', 'danismanlik', 'randevu', 'nasil'],
      reply: 'Ön görüşmede konuyu ve olası çalışma kapsamını değerlendiririz. Ücreti yazılı olarak paylaşırız. Onayınızdan sonra çalışmaya başlarız. Bu demoda gerçek randevu oluşturulmaz.',
      actions: [
        { label: 'Ön görüşme talep edin', booking: true, service: 'Ön Görüşme' },
      ],
    },
  ],
};

(function () {
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- mobile menu ---------- */
  const menu = $('#menu');
  const toggle = $('.menu-toggle');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', () => {
    const open = !menu.classList.contains('is-open');
    setMenu(open);
    if (open) menu.querySelector('a').focus({ preventScroll: true });
  });
  document.addEventListener('click', (event) => {
    if (!toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ---------- office hours + live clocks ---------- */
  const OFFICES = {
    istanbul: { name: 'İstanbul', zone: 'Europe/Istanbul', open: 9 * 60, close: 18 * 60 + 30 },
    viyana: { name: 'Viyana', zone: 'Europe/Vienna', open: 9 * 60, close: 17 * 60 + 30 },
  };
  const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const WD = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  for (const o of Object.values(OFFICES)) {
    o.fmt = new Intl.DateTimeFormat('en-US', { timeZone: o.zone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  }
  const hhmm = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  function status(key, now = new Date()) {
    const o = OFFICES[key];
    const parts = Object.fromEntries(o.fmt.formatToParts(now).map((p) => [p.type, p.value]));
    const wd = WD[parts.weekday];
    const mins = (Number(parts.hour) % 24) * 60 + Number(parts.minute);
    const weekday = wd >= 1 && wd <= 5;
    if (weekday && mins >= o.open && mins < o.close) {
      return { open: true, short: 'Şimdi açık', long: `${o.name} masası şimdi açık · ${hhmm(o.close)}’e kadar` };
    }
    let label = '';
    for (let d = 0; d <= 7; d++) {
      const wd2 = (wd + d) % 7;
      if (wd2 < 1 || wd2 > 5) continue;
      if (d === 0 && mins >= o.open) continue;
      label = d === 0 ? 'bugün' : d === 1 ? 'yarın' : DAYS[wd2];
      break;
    }
    return { open: false, short: 'Şu an kapalı', long: `${o.name} masası kapalı · ${label} ${hhmm(o.open)}’da açılıyor` };
  }

  const clocks = $$('[data-zone]').map((time) => ({
    time,
    face: time.parentElement.querySelector('.clock'),
    formatter: new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: time.dataset.zone }),
  }));
  const listeners = [];
  function tick() {
    const now = new Date();
    for (const { time, face, formatter } of clocks) {
      time.textContent = formatter.format(now);
      const [hour, minute] = time.textContent.split(':').map(Number);
      face.querySelector('.hour').style.transform = `rotate(${(hour % 12) * 30 + minute / 2}deg)`;
      face.querySelector('.minute').style.transform = `rotate(${minute * 6}deg)`;
    }
    for (const key of Object.keys(OFFICES)) {
      const st = status(key, now);
      const chip = $(`[data-state="${key}"]`);
      if (chip) { chip.textContent = st.short; chip.classList.toggle('is-open', st.open); }
      const badge = $(`[data-state-badge="${key}"]`);
      if (badge) { badge.textContent = st.short; badge.classList.toggle('is-open', st.open); }
    }
    listeners.forEach((fn) => fn());
    setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
  }

  /* ---------- sticky header state + active nav ---------- */
  const head = $('#site-head');
  const hero = $('.hero');
  const links = $$('nav a', menu);
  function onScroll() {
    head.classList.toggle('is-stuck', window.scrollY > 24);
    document.body.classList.toggle('past-intro', hero.getBoundingClientRect().bottom < 0);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const targets = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute('aria-current'));
      const a = links.find((l) => l.getAttribute('href') === '#' + e.target.id);
      if (a) a.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  targets.forEach((t) => spy.observe(t));
  const heroSpy = new IntersectionObserver(([e]) => { if (e.isIntersecting) links.forEach((a) => a.removeAttribute('aria-current')); }, { rootMargin: '-40% 0px -40% 0px' });
  heroSpy.observe(hero);

  /* ---------- scroll reveal ---------- */
  const rv = $$('.rv');
  if (reduce || !('IntersectionObserver' in window)) {
    rv.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rv.forEach((el) => io.observe(el));
  }

  /* ---------- count-up metrics ---------- */
  const nf = new Intl.NumberFormat('tr-TR');
  const counters = $$('[data-count]');
  function runCount(el) {
    const to = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = nf.format(to) + suffix; return; }
    const t0 = performance.now();
    const dur = 1400;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = nf.format(Math.round(to * eased)) + (k === 1 ? suffix : '');
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  if (!reduce && 'IntersectionObserver' in window) {
    counters.forEach((el) => { el.textContent = '0'; });
    const co = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); }
    }, { threshold: 0.6 });
    counters.forEach((el) => co.observe(el));
  }

  /* ---------- matter navigator ---------- */
  const LAWYERS = {
    defne: { name: 'Av. Defne Aksoy', role: 'Kurucu ortak · İstanbul', img: '/demos/assets/hukuk-avukat-1.webp', lang: ['TR', 'EN', 'DE'] },
    lukas: { name: 'Mag. Lukas Brandner', role: 'Ortak · Viyana', img: '/demos/assets/hukuk-avukat-2.webp', lang: ['DE', 'EN', 'TR'] },
    emre: { name: 'Av. Emre Tunalı', role: 'Avukat · İstanbul', img: '/demos/assets/hukuk-avukat-3.webp', lang: ['TR', 'EN'] },
  };
  const ISSUES = {
    kurulus: {
      desk: 'Şirketler ve Yatırım Masası',
      leads: { tr: ['defne'], at: ['lukas'], both: ['defne', 'lukas'] },
      service: (j) => (j === 'tr' ? 'Şirketler & Ticaret Hukuku' : 'Avusturya / AB Şirket Kuruluşu'),
      prep: {
        tr: ['Ortakların kimlik ve adres bilgileri', 'Planlanan sermaye ve pay dağılımı', 'Faaliyet alanı ve gerekli izinler'],
        at: ['Planlanan faaliyet alanı ve gelir modeli', 'Ortakların pasaport ve ikamet bilgileri', 'Türkiye’deki mevcut şirket yapısı (varsa)'],
        both: ['Türkiye’deki şirketin ortaklık şeması', 'Avusturya’daki faaliyetin kapsamı ve hedef müşteriler', 'Planlanan faturalama ve sermaye akışı'],
      },
      ask: 'Avusturya’da şirket kuruluşu süreci nasıl ilerliyor?',
    },
    sozlesme: {
      desk: 'Ticari Sözleşmeler Masası',
      leads: { tr: ['defne'], at: ['lukas'], both: ['defne', 'lukas'] },
      service: () => 'Sözleşme Hazırlama & İnceleme',
      prep: {
        tr: ['İncelenecek taslak ve ekleri', 'Mevcut ticari şartlar ve teklif yazışmaları', 'Sizin için vazgeçilmez maddeler'],
        at: ['Karşı tarafın taslağı ve ekleri', 'Hizmetin teknik tanımı veya SLA notları', 'Tercih ettiğiniz uygulanacak hukuk'],
        both: ['Taslak ve ekleri', 'Tarafların ülkeleri ve ödeme akışı', 'Tercih ettiğiniz uygulanacak hukuk ve yetki yeri'],
      },
      ask: 'Ticari sözleşme veya SaaS sözleşmesi incelemesi nasıl yapılıyor?',
    },
    veri: {
      desk: 'Veri Koruma Masası',
      leads: { tr: ['emre'], at: ['emre', 'lukas'], both: ['emre', 'lukas'] },
      service: () => 'KVKK & GDPR Uyumu',
      prep: {
        tr: ['Toplanan veri türlerinin listesi', 'Mevcut aydınlatma metni ve çerez politikası', 'Verileri işleyen hizmet sağlayıcılar'],
        at: ['Avrupa’daki veri sahiplerinin kategorileri', 'Kullanılan araç ve hizmet sağlayıcılar', 'Mevcut gizlilik politikası'],
        both: ['Verilerin akış şeması (nerede toplanıyor, nereye gidiyor)', 'Mevcut aydınlatma metni ve çerez politikası', 'Yurt dışı hizmet sağlayıcılar ve sözleşmeleri'],
      },
      ask: 'Hem Türkiye hem AB müşterileri için KVKK ve GDPR uyumu yapıyor musunuz?',
    },
    is: {
      desk: 'İş Hukuku Masası',
      leads: { tr: ['emre'], at: ['lukas', 'emre'], both: ['emre', 'lukas'] },
      service: () => 'İş Hukuku Danışmanlığı',
      prep: {
        tr: ['İş sözleşmesi ve ekleri', 'Son üç aylık bordro ve yazışmalar', 'Varsa fesih bildirimi ve tutanaklar'],
        at: ['Çalışanın çalışma yeri ve görev tanımı', 'Mevcut iş veya hizmet sözleşmesi', 'Planlanan başlangıç tarihi'],
        both: ['Çalışanın hangi ülkede çalıştığı ve vergi kaydı', 'İş sözleşmesi ve görevlendirme yazıları', 'Rekabet yasağı ve gizlilik maddeleri'],
      },
      ask: 'Sınır ötesi çalışan ve yönetici sözleşmelerinde nasıl destek veriyorsunuz?',
    },
    tahkim: {
      desk: 'Uyuşmazlık ve Tahkim Masası',
      leads: { tr: ['defne'], at: ['lukas'], both: ['lukas', 'defne'] },
      service: () => 'Ticari Uyuşmazlık & Tahkim',
      prep: {
        tr: ['İlgili sözleşme ve faturalar', 'İhtar ve yazışma geçmişi', 'Talep edilen tutar ve süre kısıtları'],
        at: ['Sözleşmedeki yetki veya tahkim maddesi', 'Teslim ve ödeme belgeleri', 'Karşı tarafın unvan ve adresi'],
        both: ['Sözleşmedeki yetki veya tahkim maddesi', 'İhtar ve yazışmalar, süre bilgisi', 'Karşı tarafın ülkesi ve malvarlığı bilgisi'],
      },
      ask: 'Yurt dışındaki alacak uyuşmazlıklarında tahkim mi dava mı tercih edilmeli?',
    },
  };
  const JURIS = { tr: 'Türkiye', at: 'Avusturya / AB', both: 'Türkiye ve Avusturya' };
  const URGENCY = {
    acil: { label: 'Süreli veya acil', time: '≈ 2 saat', note: 'Süreli işlemlerde nöbetçi avukat mesai dışında da döner.' },
    ay: { label: 'Bu ay içinde', time: '1 iş günü', note: 'Yazılı ön değerlendirme ve ücret önerisiyle birlikte.' },
    plan: { label: 'Planlama aşamasında', time: '2 iş günü', note: 'Yol haritası ve kapsam notuyla birlikte.' },
  };
  const wizard = $('#wizard');
  const result = $('#result');
  let current = null;
  function renderNavigator(animate) {
    const get = (n) => wizard.querySelector(`input[name="${n}"]:checked`).value;
    const issue = ISSUES[get('issue')];
    const j = get('juris');
    const u = URGENCY[get('urgency')];
    const leadKeys = issue.leads[j];
    const leads = leadKeys.map((k) => LAWYERS[k]);
    const langs = [...new Set(leads.flatMap((l) => l.lang))];
    const offices = j === 'tr' ? ['istanbul'] : j === 'at' ? ['viyana'] : ['istanbul', 'viyana'];
    const officeName = j === 'tr' ? 'İstanbul ofisi' : j === 'at' ? 'Viyana ofisi' : 'İstanbul ve Viyana ofisleri birlikte';

    $('#r-desk').textContent = issue.desk;
    $('#r-office').textContent = `${officeName} · ${JURIS[j]} hukuku`;
    const ul = $('#r-leads');
    ul.textContent = '';
    leads.forEach((l) => {
      const li = document.createElement('li');
      const img = document.createElement('img');
      img.src = l.img; img.alt = ''; img.width = 54; img.height = 54; img.loading = 'lazy';
      const box = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = l.name;
      const span = document.createElement('span');
      span.textContent = l.role;
      box.append(strong, span);
      li.append(img, box);
      ul.append(li);
    });
    const t = $('#r-time');
    t.textContent = u.time + ' ';
    const small = document.createElement('small');
    small.textContent = u.note;
    t.append(small);
    $('#r-lang').textContent = langs.join(' · ');
    renderStatus(offices);
    const prep = $('#r-prep');
    prep.textContent = '';
    issue.prep[j].forEach((x) => { const li = document.createElement('li'); li.textContent = x; prep.append(li); });

    const note = `Masa: ${issue.desk} · Ülke: ${JURIS[j]} · Aciliyet: ${u.label}`;
    current = { service: issue.service(j), note, ask: issue.ask, offices };

    if (animate && !reduce) {
      result.classList.add('is-swap');
      void result.offsetWidth;
      result.classList.remove('is-swap');
    }
  }
  function renderStatus(offices) {
    const box = $('#r-status');
    box.textContent = '';
    offices.forEach((k) => {
      const st = status(k);
      const s = document.createElement('span');
      s.className = st.open ? 'is-open' : '';
      s.textContent = st.long;
      box.append(s);
    });
  }
  wizard.addEventListener('change', () => renderNavigator(true));
  listeners.push(() => current && renderStatus(current.offices));
  $('#r-book').addEventListener('click', () => window.DEMO_OPEN_BOOKING && window.DEMO_OPEN_BOOKING(current.service, current.note));
  $('#r-ask').addEventListener('click', () => window.DEMO_OPEN_CONSOLE && window.DEMO_OPEN_CONSOLE(current.ask));
  renderNavigator(false);
  tick();

  /* ---------- briefings + copy address ---------- */
  $$('.toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    });
  });
  $$('.copy').forEach((btn) => {
    const label = btn.textContent;
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = 'Kopyalandı'; }
      catch (err) { btn.textContent = btn.dataset.copy; }
      btn.classList.add('done');
      setTimeout(() => { btn.textContent = label; btn.classList.remove('done'); }, 2200);
    });
  });
})();
