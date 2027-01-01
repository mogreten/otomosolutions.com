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
  fallbackSection: { label: 'Konfigüratöre git', href: '#uygulamalar' },
  chips: [
    { label: 'Tam gövde PPF kaç gün sürer?', prompt: 'Tam gövde PPF uygulaması kaç gün sürer ve garanti neyi kapsar?' },
    { label: 'Mat (saten) PPF mümkün mü?', prompt: 'Parlak aracı saten mat görünüme çeviren PPF yapıyor musunuz?' },
    { label: 'Elektrikli araç (Tesla/Taycan)', prompt: 'Elektrikli araçlarda sensör ve kameralar zarar görür mü?' },
    { label: 'Bayiden sıfır araç teslim', prompt: 'Yeni aldığım aracı bayiden doğrudan aldırabilir miyim?' },
  ],
  index: [
    { title: 'Araç Koruma Konfigüratörü', desc: 'Araç sınıfı × PPF/Seramik süre ve bütçe bandı', href: '#uygulamalar', keywords: 'konfigurator fiyat hesapla paket suv coupe' },
    { title: 'Tam Gövde Şeffaf & Mat PPF', desc: '200 mikron · 10 yıl garanti · 3–4 iş günü', href: '#uygulamalar', keywords: 'ppf boya koruma mat saten seffaf film garanti' },
    { title: 'Polisaj & 9H Seramik Kaplama', desc: 'Boya düzeltme + 5 yıl hidrofobik koruma', href: '#uygulamalar', keywords: 'seramik polisaj cizik boya parlaklik' },
    { title: 'Bayiden Kapalı Çekici Teslim', desc: 'İstanbul içi sıfır araç taşıma hizmeti', href: '#studyo', keywords: 'bayi sifir arac cekici teslim istanbul' },
  ],
  kb: [
    {
      patterns: ['ppf', 'kac gun', 'garanti', 'sure', 'tam govde'],
      reply: '**Tam gövde PPF uygulaması** araç sınıfına göre **3–4 iş günü** sürer:\n• Boya üstünde asla maket bıçağı kullanılmaz; tüm parçalar aracınızın birebir dijital şablonundan kesilir.\n• Sararma, çatlama ve kalkmaya karşı **10 yıl yazılı garanti** verilir; kılcal çizikler güneş ısısıyla kendini onarır.',
      actions: [
        { label: 'Aracınız için PPF teklifi alın', booking: true, service: 'Tam Gövde PPF Uygulaması' },
        { label: 'Konfigüratörde hesapla', href: '#uygulamalar' },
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

/* Interactive Live Vehicle Protection Configurator */
(function () {
  const CLASSES = {
    coupe: { label: 'Coupe / Sedan', mult: 1.0, extraDays: 0, extraSpec: 'Sökümsüz içe kıvrımlı kenar işçiliği' },
    suv: { label: 'Lüks SUV', mult: 1.18, extraDays: 1, extraSpec: 'Geniş panel & tavan rayı özel dijital kalıp' },
    ev: { label: 'Elektrikli (EV)', mult: 1.08, extraDays: 0, extraSpec: 'Autopilot / ADAS kamera & radar sensör kalibrasyon uyumu' },
  };

  const PKGS = {
    gloss: {
      label: 'Tam Gövde Parlak PPF',
      service: 'Tam Gövde PPF Uygulaması',
      thick: '200 µm Parlak TPU',
      days: [3, 4],
      warranty: '10 Yıl',
      baseMin: 2600,
      baseMax: 3000,
      checks: [
        'Boya üzerinde sıfır maket bıçağı (%100 dijital şablon)',
        'Güneş ısısıyla kılcal çizik kendini onarma (Self-Healing)',
        'Teslimden 30 gün sonra ücretsiz kenar kontrolü ve yıkama',
      ],
    },
    matte: {
      label: 'Tam Gövde Saten Mat PPF',
      service: 'Tam Gövde PPF Uygulaması',
      thick: '200 µm Saten TPU',
      days: [3, 4],
      warranty: '10 Yıl',
      baseMin: 2800,
      baseMax: 3300,
      checks: [
        'Orijinal parlak boyayı zararsız şekilde fabrika saten mat görünüme dönüştürür',
        'Parmak izi ve leke tutmayan hidrofobik üst katman',
        'Teslimden 30 gün sonra ücretsiz kenar kontrolü ve yıkama',
      ],
    },
    front: {
      label: 'Ön Paket PPF + 9H Seramik',
      service: 'PPF & Koruma Randevusu',
      thick: '200 µm Ön + 9H',
      days: [2, 3],
      warranty: '10 Yıl / 5 Yıl',
      baseMin: 1350,
      baseMax: 1650,
      checks: [
        'Kaput, ön tampon, ön çamurluklar, farlar ve aynalarda tam 200 µm PPF',
        'Kalan tüm gövde panellerinde 2 aşamalı polisaj + 9H seramik kaplama',
        'Taş izine en açık bölgelerde tam fiziksel darbe koruması',
      ],
    },
    ceramic: {
      label: 'Boya Düzeltme & 9H Seramik',
      service: 'Boya Düzeltme & Seramik',
      thick: 'Çift Kat 9H',
      days: [2, 2],
      warranty: '5 Yıl',
      baseMin: 680,
      baseMax: 880,
      checks: [
        'Mikron ölçümüyle 2 aşamalı hologram ve hare giderici boya düzeltme',
        'Çift katman 9H hidrofobik seramik + jant yüzeyi ve cam su itici',
        'Tozsuz iklimlendirilmiş kabinde kızılötesi (IR) kürleme',
      ],
    },
  };

  let vClass = 'coupe';
  let vPkg = 'matte';

  const titleEl = document.getElementById('cfg-title');
  const thickEl = document.getElementById('cfg-thick');
  const daysEl = document.getElementById('cfg-days');
  const warEl = document.getElementById('cfg-warranty');
  const priceEl = document.getElementById('cfg-price');
  const checksEl = document.getElementById('cfg-checks');
  const bookBtn = document.getElementById('cfg-book-btn');

  if (!titleEl || !priceEl || !checksEl) return;

  function round50(n) {
    return Math.round(n / 50) * 50;
  }

  function render() {
    const c = CLASSES[vClass];
    const p = PKGS[vPkg];
    const dMin = p.days[0] + c.extraDays;
    const dMax = p.days[1] + c.extraDays;
    const pMin = round50(p.baseMin * c.mult);
    const pMax = round50(p.baseMax * c.mult);

    titleEl.textContent = `${c.label} · ${p.label}`;
    thickEl.textContent = p.thick;
    daysEl.textContent = dMin === dMax ? `${dMin} İş Günü` : `${dMin}–${dMax} İş Günü`;
    warEl.textContent = p.warranty;
    priceEl.textContent = `€${pMin.toLocaleString('tr-TR')} – €${pMax.toLocaleString('tr-TR')}`;

    checksEl.textContent = '';
    [...p.checks, c.extraSpec].forEach((txt) => {
      const li = document.createElement('li');
      li.textContent = txt;
      checksEl.appendChild(li);
    });

    document.querySelectorAll('.class-btn').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-vclass') === vClass);
    });
    document.querySelectorAll('.pkg-btn').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-vpkg') === vPkg);
    });
  }

  document.querySelectorAll('.class-btn').forEach((b) => {
    b.addEventListener('click', () => {
      vClass = b.getAttribute('data-vclass') || 'coupe';
      render();
    });
  });
  document.querySelectorAll('.pkg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      vPkg = b.getAttribute('data-vpkg') || 'matte';
      render();
    });
  });

  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      const c = CLASSES[vClass];
      const p = PKGS[vPkg];
      const svc = vClass === 'ev' ? 'Elektrikli Araç (EV) Koruma' : p.service;
      const note = `${c.label} aracım için ${p.label} (${priceEl.textContent} bandı, ${daysEl.textContent}) hakkında net teklif ve randevu talep ediyorum.`;
      if (window.DEMO_OPEN_BOOKING) window.DEMO_OPEN_BOOKING(svc, note);
    });
  }

  render();
})();
