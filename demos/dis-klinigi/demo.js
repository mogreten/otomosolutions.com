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
  fallbackSection: { label: 'Tedavileri incele', href: '#tedaviler' },
  chips: [
    { label: 'İmplant ne kadar sürer?', prompt: 'İmplant tedavisi kaç günde tamamlanır ve ağrılı mı?' },
    { label: 'Diş beyazlatma & lamina', prompt: 'Diş beyazlatma ve porselen lamina hakkında bilgi alabilir miyim?' },
    { label: 'Cumartesi boş saatler', prompt: 'Cumartesi günü için boş randevu saatiniz var mı?' },
    { label: 'Yurt dışından geliyorum', prompt: 'Avrupa’dan tedavi için gelmek istiyorum, nasıl planlanır?' },
  ],
  index: [
    { title: 'İsviçre İmplant Tedavisi', desc: '3D rehberli dikişsiz implant uygulaması', href: '#tedaviler', keywords: 'implant cerrahi dis eksigi tomografi' },
    { title: 'Porselen Lamina & Gülüş Tasarımı', desc: '5–7 günde dijital provalı yaprak porselen', href: '#tedaviler', keywords: 'lamina gulus tasarimi estetik porselen' },
    { title: 'Şeffaf Plak (Ortodonti)', desc: 'Telsiz ortodonti ve 3D simülasyon', href: '#tedaviler', keywords: 'seffaf plak invisalign ortodonti tel' },
    { title: 'Klinik Diş Beyazlatma', desc: '45 dakikada tek seans beyazlatma', href: '#tedaviler', keywords: 'beyazlatma leke bleaching' },
    { title: 'Hekim Kadromuz & Nişantaşı Kliniği', desc: 'Dt. Selin Demirtaş, Dr. Kerem Alkan, Uzm. Dt. Ece Yalçın', href: '#klinik', keywords: 'doktor hekim ekip uzman adres nerede saat acik cumartesi telefon' },
    { title: '3 Adımda Klinik Yolculuğu', desc: 'Dijital tarama, 3D prova ve ağrısız uygulama', href: '#yolculuk', keywords: 'surec nasil yolculuk muayene tarama' },
  ],
  kb: [
    {
      patterns: ['implant', 'cerrahi', 'agri', 'kac gun'],
      reply: '**İsviçre implant uygulaması** 3D tomografi rehberliğinde tek seansta (ortalama 20–30 dk) lokal anesteziyle **ağrısız** olarak yapılır:\n• İlk aşamada implant yerleştirilir ve günlük hayatınıza aynı gün dönersiniz.\n• İyileşme sonrası (genellikle 8–12 hafta) kalıcı zirkonyum veya porselen dişiniz takılır.\n• Net fiyat ve kemik durumu, 30 dakikalık ilk muayene ve dijital röntgen sonrası sabitlenir.',
      actions: [
        { label: 'İmplant değerlendirme randevusu al', booking: true, service: 'İsviçre İmplant Değerlendirmesi' },
        { label: 'Klinik ve hekim ekibi', href: '#klinik' },
      ],
    },
    {
      patterns: ['beyazlatma', 'lamina', 'gulus', 'fiyat', 'ucret'],
      reply: 'Estetik tedavilerimizde tüm süreç baştan şeffaf planlanır:\n• **Klinik Diş Beyazlatma:** Tek seansta 45 dakikada tamamlanır, hassasiyet önleyici koruma jelini içerir.\n• **Porselen Lamina:** Dijital tarama sonrası 5–7 gün içinde teslim edilir; işlemden önce gülüşünüzün provasını aynada görürsünüz.\n• Kişiye özel tam tedavi planı ve net ücret bilgisi için ilk muayene ve dijital tarama randevusu oluşturabilirsiniz.',
      actions: [
        { label: 'Gülüş tasarımı / beyazlatma randevusu', booking: true, service: 'Gülüş Tasarımı & Lamina' },
        { label: 'Tüm tedavileri gör', href: '#tedaviler' },
      ],
    },
    {
      patterns: ['cumartesi', 'saat', 'musait', 'randevu', 'acik', 'hafta sonu'],
      reply: 'Kliniğimiz **Cumartesi günleri 10:00 – 17:00** arasında açıktır.\n• Bu Cumartesi için **11:30**, **14:00** ve **15:30** saatlerinde muayene kontenjanımız görünüyor.\n• Hangi saat sizin için uygunsa hemen ayırabiliriz.',
      actions: [
        { label: 'Cumartesi 14:00 için talep bırak', booking: true, service: 'İlk Muayene & Dijital Tarama', note: 'Cumartesi 14:00 için randevu talep ediyorum.' },
        { label: 'Klinik bilgileri ve saatler', href: '#klinik' },
      ],
    },
    {
      patterns: ['yurt disi', 'avrupa', 'almanya', 'avusturya', 'seyahat', 'transfer'],
      reply: '**Yurt dışından gelen hastalarımız** için tüm takvimi gelmeden önce netleştiriyoruz:\n• Mevcut röntgeninizi veya fotoğraflarınızı paylaştığınızda hekimlerimiz ön plan ve tahmini bütçeyi 24 saatte hazırlar.\n• Lamina, zirkonyum ve implant ilk aşama tedavileri genellikle **5 günlük İstanbul programı** içinde tamamlanır.\n• İngilizce ve Almanca destekli hasta koordinatörümüz havalimanı transferinizi de organize eder.',
      actions: [
        { label: 'Online ön planlama başlat', booking: true, service: 'Yurt Dışı Hasta Planlaması' },
      ],
    },
  ],
};
