window.DEMO_CONFIG = {
  otomoKey: 'otm_aBkzGGOancNrLOai82MpZC43Zj6tPAhMOTTzp83ROlw',
  brand: 'Mera Şef Mutfağı',
  sector: 'Fine Dining Restoran',
  consoleTitle: 'Mera Masa & Sommelier Asistanı',
  placeholder: 'Alerjen, vegan tabaklar, şarap eşleşmesi veya grup yemeği sor…',
  barButton: 'Şefe Sor →',
  dockText: 'Bu akşamki masalar, glütensiz menü veya özel yemek sor…',
  welcome: 'Hoş geldiniz! **Mera Karaköy** menüsü, alerjen seçenekleri, şarap eşleşmesi veya 8–16 kişilik özel yemek odamız hakkında her şeyi sorabilirsiniz.',
  bookingTitle: 'Masa Rezervasyonu',
  bookingSubtitle: 'Karaköy restoranımızda masanızı hemen ayıralım.',
  bookingServiceLabel: 'Rezervasyon Tipi',
  bookingOptions: [
    'Akşam Masa Rezervasyonu',
    'Şefin Tadım Menüsü (6 Aşamalı)',
    'Özel Oda / Grup Yemeği (8–16 Kişi)',
    'Doğum Günü / Kutlama Masası',
  ],
  bookingNoteLabel: 'Kişi sayısı, saat ve alerjen notunuz',
  bookingNotePlaceholder: 'Örn. 4 kişi, 1 kişi glütensiz besleniyor.',
  bookingSubmit: 'Masanızı Ayırtın',
  bookingCta: 'Masa rezervasyonu yap',
  fallbackSection: { label: 'Menüye git', href: '#menu' },
  chips: [
    { label: 'Glütensiz & vegan tabaklar', prompt: 'Glütensiz ve vegan menü seçenekleriniz neler?' },
    { label: '12 kişilik iş yemeği', prompt: '12 kişilik özel grup / iş yemeği için odanız var mı?' },
    { label: 'Şefin tadım menüsü', prompt: 'Şefin tadım menüsü ve şarap eşleşmesi nasıl?' },
    { label: 'Vale ve otopark var mı?', prompt: 'Karaköy’de vale veya otopark imkânı var mı?' },
  ],
  index: [
    { title: 'Bu Akşamki Müsait Masa Saatleri', desc: '19:00 · 19:30 · 20:00 · 21:00 · 21:30', href: '#masalar', keywords: 'masa saat rezervasyon bugun aksam' },
    { title: 'Akşam Menüsü & Alerjen Filtresi', desc: 'Glütensiz, vegan ve imza tabaklar', href: '#menu', keywords: 'menu yemek glutensiz vegan kuzu levrek tatli' },
  ],
  kb: [
    {
      patterns: ['glutensiz', 'vegan', 'vejetaryen', 'alerjen'],
      reply: 'Menümüzün neredeyse tamamı doğal olarak **glütensiz**dir:\n• **Vegan & Glütensiz:** Odun fırınında Karnabahar Steak (₺740) ve sebze başlangıçları.\n• **Glütensiz İmza Tabaklar:** Ege Levrek Crudo (₺680), 14 Saat Kuzu İncik (₺1.290), Kömürde Ahtapot (₺1.180) ve Yanık Sütlaç (₺420).',
      actions: [
        { label: 'Alerjen notuyla masa ayırt', booking: true, service: 'Akşam Masa Rezervasyonu', note: 'Glütensiz / vegan seçeneklerle ilgileniyoruz.' },
        { label: 'Menüde filtrele', href: '#menu' },
      ],
    },
    {
      patterns: ['grup', '12', 'is yemegi', 'ozel oda', 'kutlama'],
      reply: '**8–16 kişilik gruplar** için ses yalıtımlı özel yemek odamız bulunur. 6 aşamalı Şefin Tadım Menüsü (₺2.850/kişi) ve kurumsal faturalama sunulur.',
      actions: [{ label: 'Özel oda rezervasyonu iste', booking: true, service: 'Özel Oda / Grup Yemeği (8–16 Kişi)' }],
    },
    {
      patterns: ['tadim', 'sarap', 'eslesme', 'fiyat'],
      reply: '**6 aşamalı Şefin Tadım Menüsü** kişi başı **₺2.850**, 4 kadeh yerli butik bağ şarap eşleşmesi ise **+₺1.450**’dir.',
      actions: [{ label: 'Tadım menüsü ayırt', booking: true, service: 'Şefin Tadım Menüsü (6 Aşamalı)' }],
    },
    {
      patterns: ['vale', 'otopark', 'adres', 'karakoy', 'saat'],
      reply: 'Kemankeş Cad. No: 18, Karaköy’deyiz. **Kapıda vale hizmetimiz** her akşam 18:00–00:00 arasında aktiftir.',
      actions: [{ label: 'Bu akşam için masa ayırt', booking: true, service: 'Akşam Masa Rezervasyonu' }],
    },
  ],
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.slot-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = btn.dataset.slot;
      if (window.DEMO_OPEN_BOOKING) {
        window.DEMO_OPEN_BOOKING('Akşam Masa Rezervasyonu', `Bu akşam saat ${slot} için masa ayırtmak istiyorum.`);
      }
    });
  });

  const dBtns = document.querySelectorAll('.d-btn');
  const items = document.querySelectorAll('.menu-item');
  dBtns.forEach((b) => {
    b.addEventListener('click', () => {
      dBtns.forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
      const f = b.dataset.diet;
      items.forEach((it) => {
        const tags = (it.dataset.tags || '').split(' ');
        it.hidden = f !== 'all' && !tags.includes(f);
      });
    });
  });
});
