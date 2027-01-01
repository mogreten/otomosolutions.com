window.DEMO_CONFIG = {
  otomoKey: 'otm_zMUVUaqX_DQDdkZMweZRCNFS6Lmt6NPgiymCnhdmpEc',
  brand: 'Atelier Lumina',
  sector: 'Güzellik & Medikal Estetik',
  consoleTitle: 'Lumina Bakım Danışmanı',
  placeholder: 'Cildin için ne arıyorsun? (Leke, lazer, ücretsiz analiz…)',
  barButton: 'Danış →',
  dockText: 'Cilt analizi, lazer veya protokoller hakkında sor…',
  welcome: 'Hoş geldiniz! **Atelier Lumina** cilt bakımı, lazer epilasyon ve medikal estetik protokollerini sorabilir veya ücretsiz 3D cilt analizi ayırtabilirsiniz.',
  bookingTitle: 'Bebek Stüdyo Randevusu',
  bookingSubtitle: 'Size özel sakin ve mahrem seansınızı hemen planlayalım.',
  bookingServiceLabel: 'Tercih Ettiğiniz İşlem',
  bookingOptions: [
    'Ücretsiz Cilt Analizi',
    'Lumina Hydra-Glow Bakım',
    'BBL Leke Protokolü',
    'Lazer Epilasyon Ön Görüşme',
    'Gençlik Aşısı & Hekim Görüşmesi',
  ],
  bookingSubmit: 'Randevuyu Planla',
  bookingCta: 'Ücretsiz cilt analizi al',
  fallbackSection: { label: 'Protokolleri incele', href: '#rituel' },
  chips: [
    { label: 'Cilt analizi ücretsiz mi?', prompt: 'Ücretsiz 3D cilt analizi neleri kapsıyor?' },
    { label: 'Lazer kaç seans?', prompt: 'Buz başlıklı lazer epilasyon kaç seans sürer ve acılı mı?' },
    { label: 'Leke için ne önerirsin?', prompt: 'Güneş lekesi ve ton eşitsizliği için hangi bakım uygun?' },
    { label: 'Pazar açık mısınız?', prompt: 'Hafta sonu ve Pazar günü açık mısınız?' },
  ],
  index: [
    { title: 'İnteraktif Cilt Protokol Seçici', desc: 'Cildinizin ihtiyacına göre anında öneri', href: '#secici', keywords: 'cilt rehberi isilti leke lazer sikilasma' },
    { title: 'Lumina Hydra-Glow Bakım', desc: '60 dk derin gözenek temizliği & LED', href: '#rituel', keywords: 'hydra glow cilt bakimi nem' },
    { title: 'BBL Leke Protokolü', desc: '35 dk iyileşme süresiz leke ve kızarıklık bakımı', href: '#rituel', keywords: 'bbl leke gunes ton' },
    { title: 'Buz Başlıklı Lazer Epilasyon', desc: 'Acısız soğutma teknolojisi · 6–8 seans', href: '#rituel', keywords: 'lazer epilasyon buz baslik' },
  ],
  kb: [
    {
      patterns: ['analiz', 'ucretsiz', 'cilt tipi'],
      reply: '**3D Cilt Analizimiz tamamen ücretsizdir** (20 dk):\n• Cildinizin nem oranı, güneş lekeleri, gözenek yapısı ve elastikiyetini cihazla ölçüyoruz.\n• Hiçbir işleme zorlamadan size özel ev rutini ve klinik planını paylaşıyoruz.',
      actions: [{ label: 'Ücretsiz cilt analizi ayırt', booking: true, service: 'Ücretsiz Cilt Analizi' }],
    },
    {
      patterns: ['lazer', 'epilasyon', 'seans', 'aci'],
      reply: '**Buz başlıklı lazer epilasyon** ortalama **6–8 seansta** kalıcı pürüzsüzlük sağlar:\n• -4°C soğutmalı başlık sayesinde son derece konforludur ve 4 mevsim uygulanır.\n• İlk görüşmede deneme atışı ücretsiz yapılır.',
      actions: [{ label: 'Lazer ön görüşme randevusu', booking: true, service: 'Lazer Epilasyon Ön Görüşme' }],
    },
    {
      patterns: ['leke', 'ton', 'gunes', 'gozenek', 'bbl', 'bakim'],
      reply: 'Leke ve gözenek görünümü için en sevilen kombinasyonumuz:\n• **BBL Leke Protokolü (35 dk):** Güneş lekelerini ve kızarıklığı hedef alır, hemen sosyal hayatınıza dönersiniz.\n• **Lumina Hydra-Glow (60 dk):** Gözenekleri arındırıp cilde anında ışıltı kazandırır.',
      actions: [{ label: 'BBL Leke randevusu al', booking: true, service: 'BBL Leke Protokolü' }],
    },
    {
      patterns: ['pazar', 'hafta sonu', 'saat', 'acik', 'bebek'],
      reply: 'Bebek stüdyomuz **Salı – Pazar, 10:00 – 20:00** saatleri arasında açıktır (Pazartesi kapalıyız). Pazar öğleden sonra müsait seanslarımız bulunuyor.',
      actions: [{ label: 'Hafta sonu seansı talep et', booking: true, service: 'Ücretsiz Cilt Analizi', note: 'Pazar öğleden sonra için randevu rica ediyorum.' }],
    },
  ],
};

document.addEventListener('DOMContentLoaded', () => {
  const moods = {
    glow: {
      title: 'Lumina Hydra-Glow Bakım',
      time: '60 dk · Sosyal hayata anında dönüş',
      desc: 'Derin gözenek arındırma, antioksidan serum infüzyonu ve LED ışık terapisiyle tek seansta fark edilen canlılık ve dolgun nem dengesi.',
      svc: 'Lumina Hydra-Glow Bakım',
    },
    leke: {
      title: 'BBL Leke & Ton Eşitleme',
      time: '35 dk · İyileşme süresiz',
      desc: 'Güneş lekeleri, ince kılcal görünüm ve mat cilt tonunu hedefleyen gelişmiş ışık protokolü. 2–3 seansta duru bir görünüm.',
      svc: 'BBL Leke Protokolü',
    },
    lazer: {
      title: 'Buz Başlıklı Lazer Epilasyon',
      time: '20–45 dk · 4 mevsim konforlu',
      desc: 'Tüm cilt tonlarına uyumlu -4°C soğutmalı başlıkla acısız uygulama. İlk ziyarette ücretsiz deneme atışı dahil.',
      svc: 'Lazer Epilasyon Ön Görüşme',
    },
    siki: {
      title: 'Gençlik Aşısı & Kolajen Biyostimülasyon',
      time: '30 dk · Uzman hekim uygulaması',
      desc: 'Yüz ifadesini değiştirmeden cildin kendi kolajen üretimini uyaran, dinlenmiş ve sıkı bir görünüm sağlayan hekim protokolü.',
      svc: 'Gençlik Aşısı & Hekim Görüşmesi',
    },
  };
  const pills = document.querySelectorAll('.mood-pill');
  const titleEl = document.getElementById('mood-title');
  const timeEl = document.getElementById('mood-time');
  const descEl = document.getElementById('mood-desc');
  const ctaEl = document.getElementById('mood-cta');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      const d = moods[pill.dataset.mood];
      if (!d) return;
      titleEl.textContent = d.title;
      timeEl.textContent = d.time;
      descEl.textContent = d.desc;
      ctaEl.setAttribute('data-open-booking', d.svc);
    });
  });
});
