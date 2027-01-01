window.DEMO_CONFIG = {
  otomoKey: 'otm_VM89LmBjDC7JsOamIxt7GnmqFoL20NlleZcJ2KefqI0',
  brand: 'Casa Solis Urla',
  sector: 'Butik Otel',
  consoleTitle: 'Casa Solis Misafir Asistanı',
  placeholder: 'Süit fiyatları, transfer, evcil hayvan veya hafta sonu sor…',
  barButton: 'Concierge’a Sor →',
  dockText: 'Müsait süitler, transfer veya Urla deneyimleri hakkında sor…',
  welcome: 'Hoş geldiniz! **Casa Solis Urla** süitleri, %12 doğrudan rezervasyon avantajı, havalimanı transferi ve evcil hayvan politikamızı anında sorabilirsiniz.',
  bookingTitle: 'Doğrudan Konaklama Talebi',
  bookingSubtitle: 'Komisyonsuz doğrudan rezervasyonla %12 avantajlı en iyi fiyat.',
  bookingServiceLabel: 'Tercih Ettiğiniz Süit',
  bookingOptions: [
    'Doğrudan Konaklama Talebi',
    'Olive Garden Süit (€240/gece)',
    'Aegean Terrace Süit (€330/gece)',
    'Solis Pool Villa (€520/gece)',
  ],
  bookingNoteLabel: 'Giriş–çıkış tarihleriniz ve kişi sayısı',
  bookingNotePlaceholder: 'Örn. 14–16 Mayıs, 2 yetişkin, havalimanı transferi istiyoruz.',
  bookingSubmit: 'Müsaitlik & Fiyat İste',
  bookingCta: 'Doğrudan rezervasyon talebi',
  fallbackSection: { label: 'Doğrudan fiyat hesapla', href: '#hesapla' },
  chips: [
    { label: 'Hafta sonu süit fiyatları', prompt: 'Hafta sonu için süit fiyatları ve kahvaltı dahil mi?' },
    { label: 'Evcil hayvan kabul mü?', prompt: 'Küçük ırk köpeğimizle konaklayabilir miyiz?' },
    { label: 'Havalimanı transferi', prompt: 'İzmir Havalimanı’ndan transfer ne kadar sürer?' },
    { label: 'Özel havuzlu villa', prompt: 'Özel havuzlu Solis Pool Villa hakkında bilgi verir misin?' },
  ],
  index: [
    { title: 'Olive Garden Süit (€240/gece)', desc: '42 m², özel taş avlu, evcil hayvan dostu', href: '#suitler', keywords: 'olive garden bahce suit fiyat oda' },
    { title: 'Aegean Terrace Süit (€330/gece)', desc: '58 m², deniz manzaralı teras', href: '#suitler', keywords: 'aegean teras deniz manzara suit' },
    { title: 'Solis Pool Villa (€520/gece)', desc: '85 m², müstakil ısıtmalı havuz', href: '#suitler', keywords: 'villa ozel havuz mahremiyet 4 kisi' },
    { title: 'Doğrudan Rezervasyon Hesaplayıcı', desc: 'OTA fiyatına göre %12 anında Euro tasarruf', href: '#hesapla', keywords: 'hesapla fiyat indirim dogrudan rezervasyon' },
    { title: 'Transfer, Bağ Rotası & Evcil Hayvan', desc: 'İzmir ADB transfer ve otel deneyimleri', href: '#deneyimler', keywords: 'transfer havalimani kopek kedi evcil hayvan bag sarap' },
  ],
  kb: [
    {
      patterns: ['fiyat', 'hafta sonu', 'kahvalti', 'gecelik', 'suit', 'oda'],
      reply: 'Doğrudan sitemiz üzerinden yapılan rezervasyonlarda **%12 avantaj** ve **serpme Urla kahvaltısı dahildir**:\n• **Olive Garden Süit (42 m²):** €240 / gece\n• **Aegean Terrace Süit (58 m², deniz manzaralı):** €330 / gece\n• **Solis Pool Villa (85 m², özel havuzlu):** €520 / gece\n\nSayfadaki hesaplayıcıdan gece sayısını seçip net tutarı görebilir veya tarihlerinizi paylaşabilirsiniz.',
      actions: [
        { label: 'Tarih ve fiyat talebi gönder', booking: true, service: 'Aegean Terrace Süit (€330/gece)' },
        { label: 'Doğrudan fiyat hesaplayıcıya git', href: '#hesapla' },
      ],
    },
    {
      patterns: ['evcil', 'kopek', 'kedi', 'patili', 'hayvan'],
      reply: 'Evet! **Olive Garden** bahçe katı süitlerimizde **10 kg’a kadar evcil dostlarınızı** memnuniyetle ağırlıyoruz.\n• Oda içinde özel yatak ve mama/su kabı sizin için önceden hazırlanır.',
      actions: [
        { label: 'Olive Garden Süit için talep bırak', booking: true, service: 'Olive Garden Süit (€240/gece)', note: 'Evcil dostumuzla konaklama planlıyoruz.' },
      ],
    },
    {
      patterns: ['transfer', 'havalimani', 'izmir', 'ulasim', 'alacati'],
      reply: 'İzmir Adnan Menderes Havalimanı’ndan otelimize özel VIP aracımızla **yaklaşık 45 dakikada** ulaşabilirsiniz.\n• Solis Pool Villa konaklamalarında çift yön transfer ücretsizdir; diğer süitler için tek yön €65 sabit ücretle organize ediyoruz.\n• Alaçatı merkezine 25 dk, Urla Bağ Yolu’na ise sadece 10 dk mesafedeyiz.',
      actions: [
        { label: 'Transferli rezervasyon iste', booking: true, service: 'Doğrudan Konaklama Talebi', note: 'İzmir Havalimanı transferi dahil fiyat rica ediyorum.' },
      ],
    },
    {
      patterns: ['villa', 'havuz', 'ozel havuz', 'mahremiyet'],
      reply: '**Solis Pool Villa (85 m²)** tamamen müstakil bahçe ve ısıtmalı özel dalma havuzuna sahiptir:\n• 4 misafire kadar konforlu konaklama, şömine, kahvaltı ve çift yön havalimanı transferi dahildir (€520/gece).',
      actions: [
        { label: 'Solis Pool Villa müsaitliğini sor', booking: true, service: 'Solis Pool Villa (€520/gece)' },
      ],
    },
  ],
};

/* Interactive Direct-Booking Savings Calculator */
(function () {
  const SUITES = {
    olive: {
      name: 'Olive Garden Süit',
      option: 'Olive Garden Süit (€240/gece)',
      rate: 240,
      freeTransfer: false,
      extraPerk: '10 kg’a kadar patili dost kabulü ve özel taş avlu',
    },
    aegean: {
      name: 'Aegean Terrace Süit',
      option: 'Aegean Terrace Süit (€330/gece)',
      rate: 330,
      freeTransfer: false,
      extraPerk: 'Panoramik gün batımı terası ve açık hava küveti',
    },
    villa: {
      name: 'Solis Pool Villa',
      option: 'Solis Pool Villa (€520/gece)',
      rate: 520,
      freeTransfer: true,
      extraPerk: 'Çift yön VIP İzmir Havalimanı transferi ve ısıtmalı özel havuz dahil',
    },
  };

  let activeSuite = 'aegean';
  let activeNights = 3;

  const titleEl = document.getElementById('calc-title');
  const otaEl = document.getElementById('calc-ota');
  const totalEl = document.getElementById('calc-total');
  const badgeEl = document.getElementById('calc-save-badge');
  const perksEl = document.getElementById('calc-perks');
  const transferCheck = document.getElementById('calc-transfer');
  const transferRow = document.getElementById('calc-transfer-row');
  const transferVal = document.getElementById('calc-transfer-val');
  const transferHint = document.getElementById('calc-transfer-hint');
  const bookBtn = document.getElementById('calc-book-btn');

  if (!titleEl || !otaEl || !totalEl) return;

  function fmtEur(n) {
    return '€' + Math.round(n).toLocaleString('tr-TR');
  }

  function render() {
    const s = SUITES[activeSuite];
    const stayDirect = s.rate * activeNights;
    const stayOta = Math.round(stayDirect / 0.88);
    const wantTransfer = !!(transferCheck && transferCheck.checked);
    const transferCost = wantTransfer ? (s.freeTransfer ? 0 : 65) : 0;
    const grandTotal = stayDirect + transferCost;
    const savings = stayOta - stayDirect + (wantTransfer && s.freeTransfer ? 130 : 0);

    titleEl.textContent = `${s.name} · ${activeNights} Gece`;
    otaEl.textContent = fmtEur(stayOta + (wantTransfer ? 65 : 0));
    totalEl.textContent = fmtEur(grandTotal);
    badgeEl.textContent = `Doğrudan Kazanç: ${fmtEur(savings)} (%12+)`;

    if (transferRow && transferVal) {
      transferRow.hidden = !wantTransfer;
      transferVal.textContent = s.freeTransfer ? 'Ücretsiz (Villa)' : '€65';
    }
    if (transferHint) {
      transferHint.textContent = s.freeTransfer
        ? 'Solis Pool Villa seçiminizde çift yön VIP transfer tamamen ücretsizdir.'
        : 'Tek yön €65 · Solis Pool Villa’da çift yön ücretsizdir.';
    }
    if (perksEl) {
      perksEl.textContent = '';
      [
        'Her sabah yerel organik serpme Urla kahvaltısı',
        s.extraPerk,
        'Varıştan 7 gün öncesine kadar ücretsiz tarih değişikliği',
      ].forEach((txt) => {
        const li = document.createElement('li');
        li.textContent = txt;
        perksEl.appendChild(li);
      });
    }

    document.querySelectorAll('.suite-tab').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-suite') === activeSuite);
    });
    document.querySelectorAll('.night-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-nights')) === activeNights);
    });
  }

  document.querySelectorAll('.suite-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSuite = btn.getAttribute('data-suite') || 'aegean';
      render();
    });
  });

  document.querySelectorAll('.night-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeNights = Number(btn.getAttribute('data-nights')) || 3;
      render();
    });
  });

  document.querySelectorAll('[data-pick-suite]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSuite = btn.getAttribute('data-pick-suite') || 'aegean';
      render();
      const target = document.getElementById('hesapla');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  if (transferCheck) transferCheck.addEventListener('change', render);

  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      const s = SUITES[activeSuite];
      const wantTransfer = !!(transferCheck && transferCheck.checked);
      const note = `${activeNights} gece ${s.name} için doğrudan rezervasyon (${totalEl.textContent})${wantTransfer ? ' + İzmir ADB VIP transfer' : ''} talep ediyorum.`;
      if (window.DEMO_OPEN_BOOKING) window.DEMO_OPEN_BOOKING(s.option, note);
    });
  }

  render();
})();
