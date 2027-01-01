window.DEMO_CONFIG = {
  otomoKey: 'otm_ESYKYmxGAMiqAuA5vfHzEhxH-VoytrWIAQpoTmSqfCU',
  brand: 'Kora Prime Realty',
  sector: 'Lüks Gayrimenkul',
  consoleTitle: 'Kora Prime Portföy Asistanı',
  placeholder: 'Örn. “Boğaz manzaralı 4+1”, “Viyana kira getirisi” veya bütçe yazın…',
  barButton: 'Portföyde Ara →',
  dockText: 'Boğaz, Bodrum veya Viyana portföyünde ara…',
  welcome: 'Merhaba! **Kora Prime Realty** portföyünde bölge, oda sayısı veya kira getirisi hedefine göre arama yapabilir, gizli portföy dosyası isteyebilirsiniz.',
  bookingTitle: 'Özel Gösterim & Yatırım Görüşmesi',
  bookingSubtitle: 'Kıdemli portföy danışmanımız gizlilik içinde sizinle iletişime geçer.',
  bookingServiceLabel: 'İlgilendiğiniz Portföy / Konu',
  bookingOptions: [
    'Özel Gösterim & Sunum',
    'Bebek Boğaz Dubleksi Özel Gösterim',
    'Viyana 1. Bölge Penthouse Sunumu',
    'Yalıkavak Özel İskeleli Villa',
    'Kandilli Bahçe Katı Rezidans',
    'Yatırım Görüşmesi',
  ],
  bookingSubmit: 'Gizli Sunum Talep Et',
  bookingCta: 'Özel gösterim planla',
  fallbackSection: { label: 'Portföy dizinine git', href: '#portfoy' },
  chips: [
    { label: 'Boğaz manzaralı 4+1', prompt: 'Boğaz manzaralı 4+1 portföyleriniz hangileri?' },
    { label: 'Viyana Euro kira getirisi', prompt: 'Viyana yatırım mülklerinde kira getirisi ve süreç nasıl?' },
    { label: 'Bodrum özel iskeleli villa', prompt: 'Bodrum’da özel iskeleli villanız var mı?' },
    { label: 'Off-market portföyler', prompt: 'İlanlarda olmayan gizli (off-market) portföylere nasıl ulaşırım?' },
  ],
  index: [
    { title: 'Bebek Boğaz Dubleksi (4+1 · €3.45M)', desc: '340 m² net, 180° Boğaz manzarası', href: '#portfoy', keywords: 'bebek bogaz 4+1 dubleks istanbul manzara' },
    { title: 'Viyana 1. Bölge Penthouse (3+1 · €1.68M)', desc: '148 m² net, ~%4.6 EUR kira getirisi', href: '#portfoy', keywords: 'viyana avusturya avrupa yatirim kira euro 3+1' },
    { title: 'Yalıkavak Özel İskeleli Villa (5+1 · €4.2M)', desc: '1.400 m² arsa, denize sıfır', href: '#portfoy', keywords: 'bodrum yalikavak villa iskele deniz 5+1' },
    { title: 'Kandilli Bahçe Katı Rezidans (4+1 · €2.15M)', desc: '265 m² net, özel bahçeli off-market', href: '#portfoy', keywords: 'kandilli anadolu yakasi bahce off market 4+1' },
  ],
  kb: [
    {
      patterns: ['bogaz', 'bebek', 'kandilli', '4+1', 'istanbul'],
      reply: 'İstanbul Boğaziçi hattında öne çıkan iki **4+1** portföyümüz:\n• **Bebek Çatı Dubleksi (€3.450.000):** 340 m² net, 180° Boğaz manzarası ve özel asansör girişi.\n• **Kandilli Bahçe Katı (€2.150.000):** 265 m² net + 110 m² özel bahçe, off-market mülk.',
      actions: [
        { label: 'Bebek Dubleksi gösterimi planla', booking: true, service: 'Bebek Boğaz Dubleksi Özel Gösterim' },
        { label: 'Portföy dizinine git', href: '#portfoy' },
      ],
    },
    {
      patterns: ['viyana', 'avusturya', 'avrupa', 'yatirim', 'kira', 'euro', 'getiri'],
      reply: '**Viyana 1. Bölge (Innere Stadt)** portföyümüzde **€1.680.000** değerinde 148 m² teraslı tarihi penthouse yer alıyor:\n• Tahmini **~%4.6 yıllık EUR kira getirisi**.\n• Tapu, vergi danışmanlığı ve kiracı yönetimini Avusturya ekibimiz yürütür.',
      actions: [{ label: 'Viyana yatırım dosyasını iste', booking: true, service: 'Viyana 1. Bölge Penthouse Sunumu' }],
    },
    {
      patterns: ['bodrum', 'yalikavak', 'villa', 'iskele', 'deniz'],
      reply: '**Yalıkavak’ta denize sıfır, özel iskeleli** 5+1 taş villamız (€4.200.000) aktif portföyümüzdedir: 1.400 m² arsa, 480 m² kapalı alan, misafir evi ve ısıtmalı sonsuzluk havuzu.',
      actions: [{ label: 'Bodrum villa gösterimi iste', booking: true, service: 'Yalıkavak Özel İskeleli Villa' }],
    },
    {
      patterns: ['off-market', 'off market', 'gizli', 'ozel'],
      reply: 'Portföyümüzün **%40’ı ilanlarda yayınlanmaz**. Bütçe ve bölge kriterinizi paylaştığınızda uygun gizli dosyaları doğrudan iletiyoruz.',
      actions: [{ label: 'Gizli portföy görüşmesi', booking: true, service: 'Yatırım Görüşmesi' }],
    },
  ],
};

document.addEventListener('DOMContentLoaded', () => {
  const rows = document.querySelectorAll('.listing-row');
  const rTabs = document.querySelectorAll('.r-tab');
  const cBtns = document.querySelectorAll('.cur-btn');
  const rates = {
    EUR: { sym: '€', mult: 1 },
    USD: { sym: '$', mult: 1.09 },
    TRY: { sym: '₺', mult: 40.5 },
  };

  rTabs.forEach((t) => {
    t.addEventListener('click', () => {
      rTabs.forEach((x) => x.classList.remove('is-active'));
      t.classList.add('is-active');
      const r = t.dataset.region;
      rows.forEach((row) => { row.hidden = r !== 'all' && row.dataset.region !== r; });
    });
  });

  cBtns.forEach((b) => {
    b.addEventListener('click', () => {
      cBtns.forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
      const cur = rates[b.dataset.cur] || rates.EUR;
      rows.forEach((row) => {
        const eur = Number(row.dataset.eur || 0);
        const val = Math.round((eur * cur.mult) / 10000) * 10000;
        const el = row.querySelector('.dyn-price');
        if (el) el.textContent = cur.sym + val.toLocaleString('tr-TR');
      });
    });
  });
});
