window.DEMO_CONFIG = {
  otomoKey: 'otm_UM3bnqJQOe9LnMIBoMxhfmMPClfqyD1ubN5YiJWINiM',
  brand: 'Aksoy & Partners',
  sector: 'Hukuk & Danışmanlık',
  consoleTitle: 'Aksoy & Partners Ön Bilgi Asistanı',
  placeholder: 'Şirket kuruluşu, sözleşme, GDPR veya ön görüşme sor…',
  barButton: 'Danış →',
  dockText: 'Çalışma alanlarımız veya ön görüşme hakkında sor…',
  welcome: 'Hoş geldiniz. **Aksoy & Partners** çalışma alanları, Türkiye–Avusturya şirket süreçleri ve gizli ön görüşme adımları hakkında hızlıca bilgi alabilirsiniz.',
  bookingTitle: 'Gizli Ön Görüşme Talebi',
  bookingSubtitle: 'İlgili uzman avukatımız 1 iş günü içinde gizlilik içinde dönüş yapar.',
  bookingServiceLabel: 'Hukuki Konu',
  bookingOptions: [
    'Gizli Ön Görüşme Talebi',
    'Avusturya / AB Şirket Kuruluşu',
    'Şirketler & Ticaret Hukuku',
    'Sözleşme Hazırlama & İnceleme',
    'KVKK & GDPR Uyumu',
    'İş Hukuku Danışmanlığı',
  ],
  bookingNoteLabel: 'Kısa özet (gizli tutulur)',
  bookingNotePlaceholder: 'Örn. Türkiye’deki yazılım şirketimiz için Avusturya’da şube/şirket açmak istiyoruz.',
  bookingSubmit: 'Görüşme Talep Et',
  bookingCta: 'Gizli ön görüşme planla',
  fallbackSection: { label: 'Çalışma alanları dosyasına git', href: '#alanlar' },
  chips: [
    { label: 'Avusturya’da şirket kuruluşu', prompt: 'Avusturya’da şirket kuruluşu süreci nasıl ilerliyor?' },
    { label: 'Sözleşme inceleme süreci', prompt: 'Ticari sözleşme veya SaaS sözleşmesi incelemesi nasıl yapılıyor?' },
    { label: 'KVKK & GDPR uyumu', prompt: 'Hem Türkiye hem AB müşterileri için KVKK ve GDPR uyumu yapıyor musunuz?' },
    { label: 'Ön görüşme nasıl alınır?', prompt: 'Avukatla ön görüşme ve ücretlendirme nasıl işliyor?' },
  ],
  index: [
    { title: 'Avusturya & AB Şirket Kuruluşu', desc: 'Einzelunternehmen, GmbH, Gewerbe ve UID yapısı', href: '#alanlar', keywords: 'avusturya viyana almanya gmbh ab avrupa oturum uid' },
    { title: 'Şirketler & Ticaret Hukuku', desc: 'Kuruluş, ortaklık ve birleşme süreçleri', href: '#alanlar', keywords: 'sirket kurulus ltd as ortaklik ticaret' },
    { title: 'Sözleşmeler & Teknoloji (SaaS / NDA)', desc: 'TR, EN, DE ticari sözleşme incelemesi', href: '#alanlar', keywords: 'sozlesme saas nda yazilim lisans' },
    { title: 'KVKK & GDPR Uyumu', desc: 'Türkiye ve AB veri koruma danışmanlığı', href: '#alanlar', keywords: 'kvkk gdpr veri koruma gizlilik' },
    { title: 'İstanbul & Viyana Ofislerimiz', desc: 'Levent ve 1010 Wien ortak masaları', href: '#ofisler', keywords: 'ofis adres viyana istanbul telefon' },
  ],
  kb: [
    {
      patterns: ['avusturya', 'viyana', 'ab', 'avrupa', 'gmbh', 'sirket kurulus'],
      reply: '**Avusturya ve AB’de şirket kuruluşu** sürecini İstanbul ve Viyana masalarımızla birlikte yürütüyoruz:\n• Faaliyet alanınıza göre **Einzelunternehmen** veya **GmbH** yapısı, vergi/UID kaydı ve gerekli ticari izinler (Gewerbe) planlanır.\n• Türkiye’deki mevcut şirketinizle faturalama, çifte vergilendirme ve sözleşme yapısı baştan uyumlu kurulur.',
      actions: [
        { label: 'AB şirket kuruluşu ön görüşmesi', booking: true, service: 'Avusturya / AB Şirket Kuruluşu' },
        { label: 'Çalışma alanı dosyasını gör', href: '#alanlar' },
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
      patterns: ['gorusme', 'ucret', 'danismanlik', 'randevu', 'nasil'],
      reply: 'Sürecimiz tamamen gizlilik içinde ilerler:\n• Kısa özetinizi paylaştığınızda ilgili uzman avukatımız **1 iş günü içinde** size döner.\n• Kapsam netleştikten sonra çalışma başlamadan önce şeffaf avukatlık teklifi paylaşılır.',
      actions: [
        { label: 'Gizli ön görüşme talep et', booking: true, service: 'Gizli Ön Görüşme Talebi' },
      ],
    },
  ],
};

/* Interactive Practice Dossier Switcher */
(function () {
  const PRACTICES = {
    ab: {
      code: 'MASA 01 · TR ↔ AT / EU',
      title: 'Avusturya & AB Şirket Kuruluşu',
      summary: 'Türkiye’den Avrupa pazarına açılan teknoloji, hizmet ve ticaret şirketleri için Avusturya ve Almanya’da uçtan uca şirket kuruluşu ve vergi/hukuk mimarisi.',
      items: [
        'Einzelunternehmen, FlexCo veya GmbH şirket türü seçimi ve tescil',
        'WKO Gewerbe ticari yetki belgesi ve UID-Nummer başvuruları',
        'TR–AT çifte vergilendirmeyi önleme ve grup içi hizmet sözleşmeleri',
        'Yönetici ve kurucu ortaklar için ticari oturum (Rot-Weiß-Rot) hukuku',
      ],
      time: '5–15 İş Günü (Türe Göre)',
      office: 'Viyana & İstanbul Ortak Masa',
      service: 'Avusturya / AB Şirket Kuruluşu',
      prompt: 'Avusturya’da şirket kuruluşu süreci nasıl ilerliyor?',
    },
    sirket: {
      code: 'MASA 02 · KURUMSAL',
      title: 'Şirketler & Ticaret Hukuku',
      summary: 'Büyüyen şirketlerin kuruluş, pay sahipleri sözleşmesi, yatırım turu ve kurumsal yönetim süreçlerinde net risk haritası ve temsil.',
      items: [
        'Limited ve Anonim Şirket kuruluş, esas sözleşme ve genel kurul süreçleri',
        'Ortaklık (SHA) ve yatırım (Term Sheet / SAFE) sözleşmeleri',
        'Şirket birleşme, bölünme ve hukuki inceleme (Due Diligence)',
        'Aylık düzenli kurumsal önleyici hukuk danışmanlığı',
      ],
      time: '2–5 İş Günü',
      office: 'İstanbul Masası',
      service: 'Şirketler & Ticaret Hukuku',
      prompt: 'Avukatla ön görüşme ve ücretlendirme nasıl işliyor?',
    },
    sozlesme: {
      code: 'MASA 03 · TİCARİ & SAAS',
      title: 'Sözleşmeler & Teknoloji (SaaS)',
      summary: 'Yazılım, dijital hizmet ve uluslararası tedarik operasyonlarınız için Türkçe, İngilizce ve Almanca güçlü ticari sözleşmeler.',
      items: [
        'SaaS abonelik, SLA, yazılım geliştirme ve lisans sözleşmeleri',
        'Uluslararası distribütörlük, acentelik ve gizlilik (NDA) metinleri',
        'Karşı taraf taslaklarında 48–72 saatte kırmızı kalem risk incelemesi',
        'Ödeme, sorumluluk sınırı ve yetkili mahkeme maddelerinin kurgulanması',
      ],
      time: '2–3 İş Günü',
      office: 'İstanbul & Viyana (TR / EN / DE)',
      service: 'Sözleşme Hazırlama & İnceleme',
      prompt: 'Ticari sözleşme veya SaaS sözleşmesi incelemesi nasıl yapılıyor?',
    },
    veri: {
      code: 'MASA 04 · VERİ KORUMA',
      title: 'KVKK & GDPR Çift Taraflı Uyum',
      summary: 'Hem Türkiye hem Avrupa Birliği kullanıcılarına hizmet veren dijital platformlar için eksiksiz veri koruma belgeleri ve aktarım uyumu.',
      items: [
        'KVKK aydınlatma metinleri, açık rıza ve VERBİS envanter kurgusu',
        'AB GDPR gizlilik politikası, Impressum ve çerez (ePrivacy) uyumu',
        'Kurumsal müşteriler için Veri İşleme Sözleşmesi (DPA) & SCC',
        'Yapay zekâ ve bulut servisleri için yurt dışına veri aktarım değerlendirmesi',
      ],
      time: '5–7 İş Günü',
      office: 'İstanbul & Viyana',
      service: 'KVKK & GDPR Uyumu',
      prompt: 'Hem Türkiye hem AB müşterileri için KVKK ve GDPR uyumu yapıyor musunuz?',
    },
    is: {
      code: 'MASA 05 · İNSAN KAYNAKLARI',
      title: 'İş Hukuku & Yönetici Kontratları',
      summary: 'Hibrit ve sınır ötesi çalışan ekiplerde iş sözleşmeleri, rekabet yasağı, hisse opsiyon planları ve uyuşmazlık önleme.',
      items: [
        'Üst düzey yönetici ve teknik ekip iş/danışmanlık sözleşmeleri',
        'Fikri mülkiyet devri ve gizlilik / rekabet yasağı kurgusu',
        'Çalışan hisse opsiyonu (ESOP / VSOP) hukuki altyapısı',
        'Fesih, arabuluculuk ve iş güvencesi süreç yönetimi',
      ],
      time: '1–3 İş Günü',
      office: 'İstanbul Masası',
      service: 'İş Hukuku Danışmanlığı',
      prompt: 'Avukatla ön görüşme ve ücretlendirme nasıl işliyor?',
    },
    tahkim: {
      code: 'MASA 06 · UYUŞMAZLIK',
      title: 'Ticari Uyuşmazlık & Tahkim',
      summary: 'Sınır ötesi ticari alacaklar, sözleşme ihlalleri ve ortaklık uyuşmazlıklarında mahkeme öncesi stratejik çözüm ve uluslararası tahkim.',
      items: [
        'Viyana Uluslararası Tahkim Merkezi (VIAC) ve ICC temsili',
        'Yabancı mahkeme ve hakem kararlarının tanıma & tenfizi',
        'Avrupa’da ve Türkiye’de ticari alacak tahsil ve ihtar süreçleri',
        'Dava öncesi risk analizi ve sulh müzakereleri',
      ],
      time: 'Acil Ön İnceleme · 24 Saat',
      office: 'Viyana & İstanbul',
      service: 'Gizli Ön Görüşme Talebi',
      prompt: 'Avukatla ön görüşme ve ücretlendirme nasıl işliyor?',
    },
  };

  let current = 'ab';
  const codeEl = document.getElementById('brief-code');
  const titleEl = document.getElementById('brief-title');
  const sumEl = document.getElementById('brief-summary');
  const listEl = document.getElementById('brief-list');
  const timeEl = document.getElementById('brief-time');
  const officeEl = document.getElementById('brief-office');
  const bookBtn = document.getElementById('brief-book');
  const askBtn = document.getElementById('brief-ask');

  if (!titleEl || !listEl) return;

  function render(key) {
    const p = PRACTICES[key] || PRACTICES.ab;
    current = key;
    codeEl.textContent = p.code;
    titleEl.textContent = p.title;
    sumEl.textContent = p.summary;
    timeEl.textContent = p.time;
    officeEl.textContent = p.office;
    listEl.textContent = '';
    p.items.forEach((txt) => {
      const li = document.createElement('li');
      li.textContent = txt;
      listEl.appendChild(li);
    });
    document.querySelectorAll('.practice-row').forEach((row) => {
      row.classList.toggle('is-active', row.getAttribute('data-practice') === key);
    });
  }

  document.querySelectorAll('.practice-row').forEach((row) => {
    row.addEventListener('click', () => render(row.getAttribute('data-practice')));
  });

  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      const p = PRACTICES[current];
      if (window.DEMO_OPEN_BOOKING) window.DEMO_OPEN_BOOKING(p.service, `${p.title} hakkında gizli ön görüşme talep ediyorum.`);
    });
  }
  if (askBtn) {
    askBtn.addEventListener('click', () => {
      const p = PRACTICES[current];
      if (window.DEMO_OPEN_CONSOLE) window.DEMO_OPEN_CONSOLE(p.prompt);
    });
  }

  render('ab');
})();
