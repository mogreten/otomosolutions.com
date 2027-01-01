window.DEMO_CONFIG = {
  otomoKey: 'otm_y8xOUFlfBdlRYd1631Kr63Cg4LK1l-HHDvVKt5YCOjA',
  brand: 'Vela Studio',
  sector: 'Mimarlık & İç Mimarlık',
  consoleTitle: 'Vela Studio Proje Asistanı',
  placeholder: 'Anahtar teslim tadilat, proje süresi, 3D çizim veya keşif sor…',
  barButton: 'Ara / Sor →',
  dockText: 'Proje süreci, m² kapsamı veya keşif görüşmesi hakkında sor…',
  welcome: 'Merhaba! **Vela Studio** konut, ofis ve mağaza tasarımlarımız, anahtar teslim uygulama sürecimiz veya keşif görüşmesi hakkında doğrudan sorabilirsiniz.',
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
    { label: 'Keşif nasıl planlanır?', prompt: 'İlk keşif görüşmesi ve bütçe teklifi nasıl ilerliyor?' },
  ],
  index: [
    { title: 'Tarabya Traverten Konut (310 m²)', desc: 'Anahtar teslim konut projesi · 14 hafta', href: '#projeler', keywords: 'konut ev daire tadilat anahtar teslim traverten' },
    { title: 'Levent Yatırım Ofisi (540 m²)', desc: 'Kurumsal ofis tasarımı · 11 hafta', href: '#projeler', keywords: 'ofis kurumsal ticari isyeri levent' },
    { title: 'Bodrum Kireçtaşı Villa (420 m²)', desc: 'Villa yenileme ve peyzaj · 18 hafta', href: '#projeler', keywords: 'villa bodrum yenileme peyzaj kirectasi' },
    { title: '4 Fazlı Mimari Süreç', desc: 'Keşif, 3D konsept, sabit bütçe ve teslim', href: '#surec', keywords: 'surec nasil butce kesif 3d' },
  ],
  kb: [
    {
      patterns: ['anahtar teslim', 'santiye', 'uygulama', 'tadilat'],
      reply: 'Evet, **hem tasarım hem anahtar teslim uygulama** hizmeti veriyoruz:\n• Tüm kırım, tesisat, aydınlatma, özel mobilya üretimi ve şantiye kontrolünü kendi ekiplerimiz yönetir.\n• Başlamadan önce tüm kalemleri içeren **sabit bütçe ve haftalık teslim takvimi** çıkarılır.',
      actions: [
        { label: 'Keşif görüşmesi talep et', booking: true, service: 'Konut Tasarımı & Anahtar Teslim' },
        { label: '4 fazlı süreci gör', href: '#surec' },
      ],
    },
    {
      patterns: ['sure', 'kac hafta', 'ne kadar', 'teslim'],
      reply: 'Proje büyüklüğüne göre ortalama teslim takvimimiz:\n• **3D Konsept & Uygulama Projesi:** 3–4 hafta\n• **Daire / Mağaza Anahtar Teslim Uygulama:** 8–14 hafta\n• **Villa / Geniş Ofis Projeleri:** 12–18 hafta',
      actions: [
        { label: 'Projeniz için takvim alın', booking: true, service: 'Proje Keşif Görüşmesi' },
      ],
    },
    {
      patterns: ['sadece', '3d', 'cizim', 'konsept'],
      reply: 'Elbette! Kendi uygulama ekibinizle çalışmak isterseniz yalnızca **3D Konsept + Teknik Uygulama Projesi ve Malzeme Listesi** teslim ediyoruz. Avrupa ve yurt dışındaki projeler için de uzaktan tasarım desteği veriyoruz.',
      actions: [
        { label: '3D konsept proje talep et', booking: true, service: 'Yalnızca 3D Konsept Proje' },
      ],
    },
    {
      patterns: ['kesif', 'butce', 'fiyat', 'm2', 'teklif'],
      reply: 'İlk adım **ücretsiz ön görüşmedir**:\n• Mekânınızın m², şehir ve ihtiyaç özetini paylaştığınızda ortalama bütçe bandını ilk görüşmede şeffaf şekilde paylaşıyoruz.\n• Ardından yerinde keşif yapıp kesin proje ve uygulama teklifini sunuyoruz.',
      actions: [
        { label: 'Ücretsiz ön görüşme planla', booking: true, service: 'Proje Keşif Görüşmesi' },
      ],
    },
  ],
};

/* Interactive Exhibition Project & Live Material Swatch Switcher */
(function () {
  const PROJECTS = {
    tarabya: {
      code: '01 / TARABYA TRAVERTEN',
      kicker: 'KONUT MİMARİSİ · İSTANBUL',
      title: 'Tarabya Traverten Konut',
      desc: 'Boğaz ışığını mekânın merkezine alan honlanmış Denizli traverteni duvarlar, gizli raylı akustik ahşap bölücüler ve el yapımı kireç sıva tavanlar.',
      area: '310 m²',
      time: '14 Hafta',
      scope: 'Anahtar Teslim',
      scale: 'SCALE 1:50 · 310 M² · 14 HAFTA',
      filter: 'none',
      service: 'Konut Tasarımı & Anahtar Teslim',
      swatches: [
        { color: '#D7CBB9', name: 'Denizli Traverteni', spec: 'Honlu Mat · 2 cm' },
        { color: '#7D5438', name: 'Fırçalanmış Meşe', spec: 'Doğal Yağ Bitiş' },
        { color: '#ECE9E2', name: 'Mineral Kireç Sıva', spec: 'El Malası Doku' },
        { color: '#3E3832', name: 'Oksitli Bronz', spec: 'Özel Detay Profili' },
      ],
    },
    levent: {
      code: '02 / LEVENT YATIRIM OFİSİ',
      kicker: 'KURUMSAL OFİS · İSTANBUL',
      title: 'Levent Yatırım Ofisi',
      desc: 'Yüksek akustik mahremiyet gerektiren yönetici odaları, füme cam toplantı kabinleri ve sıcak ceviz lambriyle dengelenmiş brüt beton tavanlar.',
      area: '540 m²',
      time: '11 Hafta',
      scope: 'Tasarım + Uygulama',
      scale: 'SCALE 1:100 · 540 M² · 11 HAFTA',
      filter: 'contrast(1.06) saturate(0.84)',
      service: 'Ofis / Ticari Mekân Tasarımı',
      swatches: [
        { color: '#A3A19C', name: 'Brüt Mimari Beton', spec: 'Mat Silikat Koruma' },
        { color: '#5A3A28', name: 'Amerikan Ceviz', spec: 'Akustik Lambri' },
        { color: '#272A2E', name: 'Anodize Siyah Alüminyum', spec: 'Cam Bölme Sistemi' },
        { color: '#D9D6CE', name: 'Yün Akustik Keçe', spec: 'NRC 0.85 Panel' },
      ],
    },
    bodrum: {
      code: '03 / BODRUM KİREÇTAŞI VİLLA',
      kicker: 'VİLLA & PEYZAJ · YALIKAVAK',
      title: 'Bodrum Kireçtaşı Villa',
      desc: 'Ege güneşiyle gün boyu ton değiştiren yerel kesme taş cephe, gölge veren sedir pergoleler ve iç-dış mekânı tek düzlemde birleştiren geniş açıklıklar.',
      area: '420 m²',
      time: '18 Hafta',
      scope: 'Mimari + Peyzaj',
      scale: 'SCALE 1:100 · 420 M² · 18 HAFTA',
      filter: 'sepia(0.12) brightness(1.03)',
      service: 'Villa Yenileme & Uygulama',
      swatches: [
        { color: '#E5DEC9', name: 'Yerel Bodrum Taşı', spec: 'Kaba Yontu Yüzey' },
        { color: '#B38E68', name: 'Yaşlandırılmış Sedir', spec: 'Dış Mekân Pergole' },
        { color: '#F3EFE6', name: 'Doğal Keten Perde', spec: 'Ham Dokuma' },
        { color: '#6E7A66', name: 'Zeytin Yeşili Seramik', spec: 'El Yapımı Havuz Karosu' },
      ],
    },
    nisantasi: {
      code: '04 / NİŞANTAŞI GALERİ',
      kicker: 'TİCARİ & SHOWROOM · İSTANBUL',
      title: 'Nişantaşı Sanat Galerisi',
      desc: 'Eserleri ön plana çıkaran kesintisiz mikroçimento zemin, müze standardında 97 CRI lineer ray aydınlatma ve monoblok taş karşılama bankosu.',
      area: '260 m²',
      time: '9 Hafta',
      scope: 'Anahtar Teslim',
      scale: 'SCALE 1:50 · 260 M² · 9 HAFTA',
      filter: 'grayscale(0.28) contrast(1.08)',
      service: 'Mağaza / Showroom Tasarımı',
      swatches: [
        { color: '#EAEAE6', name: 'Galeri Beyazı Sıva', spec: 'Sıfır Parlama Mat' },
        { color: '#C2BFB8', name: 'Kesintisiz Mikroçimento', spec: 'Derzsiz Zemin' },
        { color: '#1A1A1A', name: 'Mat Çelik Ray', spec: '97 CRI Müze Işığı' },
        { color: '#8A8175', name: 'Monoblok Bazalt', spec: 'Karşılama Bankosu' },
      ],
    },
  };

  let activeKey = 'tarabya';
  const imgEl = document.getElementById('exh-img');
  const scaleEl = document.getElementById('exh-scale');
  const swatchProjEl = document.getElementById('swatch-project');
  const swatchRowEl = document.getElementById('swatch-row');
  const kickerEl = document.getElementById('sheet-kicker');
  const titleEl = document.getElementById('sheet-title');
  const descEl = document.getElementById('sheet-desc');
  const areaEl = document.getElementById('sheet-area');
  const timeEl = document.getElementById('sheet-time');
  const scopeEl = document.getElementById('sheet-scope');
  const ctaEl = document.getElementById('sheet-cta');

  if (!swatchRowEl || !titleEl) return;

  function render(key) {
    const p = PROJECTS[key] || PROJECTS.tarabya;
    activeKey = key;
    if (imgEl) imgEl.style.filter = p.filter;
    if (scaleEl) scaleEl.textContent = p.scale;
    if (swatchProjEl) swatchProjEl.textContent = p.code;
    kickerEl.textContent = p.kicker;
    titleEl.textContent = p.title;
    descEl.textContent = p.desc;
    areaEl.textContent = p.area;
    timeEl.textContent = p.time;
    scopeEl.textContent = p.scope;

    swatchRowEl.textContent = '';
    p.swatches.forEach((sw) => {
      const card = document.createElement('div');
      card.className = 'swatch-card';
      const chip = document.createElement('div');
      chip.className = 'swatch-chip';
      chip.style.background = sw.color;
      const st = document.createElement('strong');
      st.textContent = sw.name;
      const sp = document.createElement('span');
      sp.textContent = sw.spec;
      card.append(chip, st, sp);
      swatchRowEl.appendChild(card);
    });

    document.querySelectorAll('.proj-row').forEach((row) => {
      row.classList.toggle('is-active', row.getAttribute('data-project') === key);
    });
  }

  document.querySelectorAll('.proj-row').forEach((row) => {
    row.addEventListener('click', () => render(row.getAttribute('data-project')));
  });

  if (ctaEl) {
    ctaEl.addEventListener('click', () => {
      const p = PROJECTS[activeKey];
      if (window.DEMO_OPEN_BOOKING) {
        window.DEMO_OPEN_BOOKING(p.service, `${p.title} (${p.area}) çizgisinde bir proje için keşif görüşmesi talep ediyorum.`);
      }
    });
  }

  render('tarabya');
})();
