window.DEMO_CONFIG = {
  otomoKey: 'otm_FXLfCHwRHnl_MwHH0z0FnslrHX31nx7_D2KquF1x4bE',
  brand: 'BSE Global Patent',
  sector: 'Marka, Patent & Tasarım Tescili',
  consoleTitle: 'Sevilay · BSE Global AI Danışmanı',
  placeholder: 'Marka tescili, patent, Madrid Protokolü veya barkod sor…',
  barButton: 'Sevilay’a Sor →',
  dockText: 'Sevilay · Marka, patent, tasarım veya ön araştırma sor…',
  welcome: 'Merhaba, ben **Sevilay**. **BSE Global Patent** uzman ekibi adına marka tescili, patent/faydalı model, endüstriyel tasarım, WIPO Madrid / EUIPO uluslararası başvurular veya TOBB barkod süreçleri hakkında sorularınızı anında yanıtlayabilirim.',
  bookingTitle: 'Ücretsiz Ön Araştırma & Teklif Talebi',
  bookingSubtitle: 'BSE Global Patent (İstanbul Merkez & Ankara Şube) uzmanlarına doğrudan iletilir.',
  bookingServiceLabel: 'İlgilendiğiniz Hizmet',
  bookingOptions: [
    'Marka Tescili',
    'Uluslararası Marka (WIPO Madrid / EUIPO)',
    'Patent & Faydalı Model',
    'Endüstriyel Tasarım Tescili',
    'Telif Hakları',
    'Barkod Tescili (TOBB)',
    'ISO Kalite Belgelendirme',
    'Coğrafi İşaretler',
    'Alan Adı (Domain) Tescili',
    'Gümrük Marka Kaydı',
    'Logo Tasarımı',
  ],
  bookingNoteLabel: 'Marka / ürün alanı ve hedef ülkeler (gizli buluş detayı yazmayınız)',
  bookingNotePlaceholder: 'Örn. Türkiye ve AB için 2 sınıfta marka ön araştırması yaptırmak istiyoruz.',
  bookingSubmit: 'Talebi Hazırla',
  bookingCta: 'Ücretsiz ön araştırma talep et',
  fallbackSection: { label: 'Koruma sihirbazına git', href: '#sihirbaz' },
  whatsapp: '905435636222',
  email: 'info@bse-global.com',
  ribbonBackHref: '/demos/',
  ribbonBackLabel: '← Smart Web Demoları',
  ribbonBadge: 'Otomo Smart Web Özel Demo · BSE Global Patent (Canlı Sevilay AI)',
  ribbonCta: 'BSE Global için yayına alalım →',
  ribbonPrefill: 'BSE Global Patent Smart Web demosunu inceledik; kendi alan adımızda yayına almak için görüşmek istiyoruz.',
  chips: [
    { label: 'Marka tescili nasıl işler?', prompt: 'Türkiye’de marka tescil süreci ve ön araştırma nasıl ilerliyor?' },
    { label: 'Yurt dışı (Madrid / EUIPO)', prompt: 'Markamı Avrupa Birliği veya yurt dışında nasıl tescil ettirebilirim?' },
    { label: 'Patent mi, faydalı model mi?', prompt: 'Buluşum için patent ile faydalı model arasındaki fark nedir?' },
    { label: 'TOBB barkod belgeleri', prompt: 'Ürünlerimiz için barkod tescili yaptırmak istiyoruz, hangi belgeler gerekiyor?' },
  ],
  index: [
    { title: 'İnteraktif Koruma Sihirbazı', desc: 'Marka, patent, tasarım yol haritası ve kapsam planı', href: '#sihirbaz', keywords: 'sihirbaz hesapla plan sinif nice ulke' },
    { title: 'Marka Tescili & Uluslararası Sistemler', desc: 'TÜRKPATENT, WIPO Madrid, EUIPO, OAPI, Avrasya', href: '#hizmetler', keywords: 'marka tescil on arastirma madrid wipo euipo takip' },
    { title: 'Patent & Faydalı Model (Ulusal / PCT)', desc: '20 yıl patent · 10 yıl faydalı model · PCT', href: '#hizmetler', keywords: 'patent faydali model bulus pct icat' },
    { title: 'Endüstriyel Tasarım & Telif Hakları', desc: '2D/3D ürün görünümü ve FSEK koruması', href: '#hizmetler', keywords: 'tasarim endustriyel telif fsek yazilim' },
    { title: 'Barkod, ISO, Coğrafi İşaret & Gümrük', desc: 'TOBB barkod, ISO belgelendirme, gümrük kaydı, domain', href: '#hizmetler', keywords: 'barkod tobb iso cografi isaret gumruk domain logo' },
    { title: 'İstanbul Merkez & Ankara Şube', desc: 'Kartal YEK Tower & Çankaya · 0216 766 54 79', href: '#iletisim', keywords: 'adres telefon whatsapp iletisim istanbul ankara kartal cankaya' },
  ],
  kb: [
    {
      patterns: ['marka', 'madrid', 'euipo', 'wipo', 'sinif'],
      reply: '**Marka tescili** öncesinde benzerlik ön araştırması yaparak ret riskini baştan azaltıyoruz. Türkiye’de TÜRKPATENT tescili **10 yıl** geçerlidir ve sınırsız yenilenir; yurt dışı için **WIPO Madrid, EUIPO, Avrasya, OAPI ve Arap Birliği** sistemleriyle koruma sağlıyoruz.',
      actions: [
        { label: 'Ücretsiz marka ön araştırması iste', booking: true, service: 'Marka Tescili' },
        { label: 'Koruma sihirbazını aç', href: '#sihirbaz' },
      ],
    },
    {
      patterns: ['patent', 'faydali model', 'pct', 'bulus'],
      reply: '**Patent** incelemeli süreçle **20 yıl**, **Faydalı Model** ise daha hızlı ve ekonomik süreçle **10 yıl** koruma sağlar. Uluslararası başvurularda **PCT** sistemiyle 150+ ülkede öncelik hakkınızı koruyoruz.',
      actions: [
        { label: 'Patent / Faydalı Model görüşmesi', booking: true, service: 'Patent & Faydalı Model' },
      ],
    },
    {
      patterns: ['barkod', 'tobb', 'iso', 'gumruk', 'domain', 'logo'],
      reply: 'BSE Global Patent olarak **TOBB Barkod tescili, ISO kalite belgelendirme, Gümrük Marka Kaydı, Alan Adı (Domain) ve kurumsal Logo Tasarımı** süreçlerinin tamamını tek ekipte yönetiyoruz.',
      actions: [
        { label: 'Kurumsal başvuru teklifi al', booking: true, service: 'Barkod Tescili (TOBB)' },
      ],
    },
  ],
};

(function () {
  'use strict';

  /* 1. Mobile Navigation Toggle */
  const burger = document.getElementById('bse-burger');
  const nav = document.getElementById('bse-nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 2. Interactive IP Protection & Scope Wizard */
  const WIZ_TYPES = {
    marka: {
      name: 'Marka Tescili',
      service: 'Marka Tescili',
      term: '10 Yıl (Sınırsız Yenilenebilir)',
      scopeLabel: '03 · Nice Mal / Hizmet Sınıf Sayısı',
      scopes: [
        { id: '1', label: '1 Sınıf' },
        { id: '2', label: '2–3 Sınıf' },
        { id: '4', label: '4+ Sınıf' },
      ],
      routes: {
        tr: {
          title: 'TÜRKPATENT Ulusal Marka Tescili',
          summary: 'Marka adınız ve logonuz Türkiye genelinde 10 yıl koruma altına alınır; bülten yayın süreci boyunca benzer başvurulara karşı takip sağlanır.',
          time: 'Ön Araştırma 24 Saat · Tescil 6–8 Ay',
          steps: [
            'TÜRKPATENT veri tabanında benzerlik ön araştırması ve Nice sınıf tespiti',
            'Resmî başvuru dosyasının hazırlanması ve aynı gün dosyalama',
            'Resmî Marka Bülteni yayını ve 2 aylık itiraz sürecinin takibi',
            'Tescil belgesinin teslimi ve 10 yıllık yenileme takviminin kaydı',
          ],
        },
        eu: {
          title: 'Avrupa Birliği Marka Tescili (EUIPO)',
          summary: 'Tek bir EUIPO başvurusu ile 27 Avrupa Birliği ülkesinin tamamında eşzamanlı ve güçlü marka koruması elde edersiniz.',
          time: 'Ön Araştırma 48 Saat · Tescil 4–6 Ay',
          steps: [
            'AB genelinde çok dilli benzerlik ve ayırt edicilik ön taraması',
            'Nice sınıflarının Avrupa Birliği standartlarında düzenlenmesi',
            'EUIPO başvurusu ve 3 aylık itiraz dönemi yönetimi',
            '27 üye ülkede geçerli AB Marka Tescil belgesi teslimi',
          ],
        },
        global: {
          title: 'WIPO Madrid Protokolü Uluslararası Tescil',
          summary: 'Tek başvuru, tek dil ve tek takip sistemiyle 130+ üye ülkeden dilediğiniz hedef pazarları seçerek küresel marka koruması kurabilirsiniz.',
          time: 'Dosyalama 1 Hafta · Ülke İncelemeleri 12–18 Ay',
          steps: [
            'Türkiye temel başvurusu/tescili üzerinden WIPO Madrid kapsam kurgusu',
            'Hedef ülkeler (AB, ABD, Birleşik Krallık, BAE vb.) için ayrı risk kontrolü',
            'WIPO Uluslararası Bürosu başvurusu ve ülke bildirim takibi',
            'Gerekli ülkelerde yerel vekil koordinasyonu ve tescil tamamlama',
          ],
        },
        both: {
          title: 'Türkiye + Küresel Çift Kademeli Marka Stratejisi',
          summary: 'Önce TÜRKPATENT temel başvurusuyla rüçhan (6 ay öncelik) hakkı kazanılır, ardından WIPO Madrid veya EUIPO ile hedef pazarlara genişlenir.',
          time: 'Ulusal Başvuru 24–48 Saat · Rüçhan Penceresi 6 Ay',
          steps: [
            'Türkiye ve hedef yabancı pazarlarda eşzamanlı benzerlik ön araştırması',
            'TÜRKPATENT temel marka başvurusunun yapılarak öncelik tarihinin alınması',
            '6 aylık rüçhan süresi içinde WIPO Madrid / EUIPO genişleme başvurusu',
            'Yurtiçi ve yurtdışı marka bülten izleme & gümrük koruma entegrasyonu',
          ],
        },
      },
    },
    patent: {
      name: 'Patent Başvurusu',
      service: 'Patent & Faydalı Model',
      term: '20 Yıl (İncelemeli Tam Koruma)',
      scopeLabel: '03 · Buluş Aşaması',
      scopes: [
        { id: '1', label: 'Konsept / Prototip' },
        { id: '2', label: 'Üretime Hazır Ürün' },
        { id: '4', label: 'Mevcut Patent Genişletme' },
      ],
      routes: {
        tr: {
          title: 'TÜRKPATENT Ulusal İncelemeli Patent',
          summary: 'Dünya çapında yeni, buluş basamağı taşıyan ve sanayiye uygulanabilir teknik çözümleriniz için 20 yıllık tekel, lisanslama ve devir hakkı.',
          time: 'Ön Araştırma 5–7 Gün · İnceleme 18–30 Ay',
          steps: [
            'Gizlilik altında dünya çapında yenilik ve önceki teknik araştırması',
            'Tarifname, istemler ve teknik çizim dosyasının mühendis/vekilce yazımı',
            'TÜRKPATENT başvurusu, araştırma ve inceleme raporlarının yönetimi',
            '20 yıl boyunca yıllık yenileme ve ihlal takip takvimi',
          ],
        },
        eu: {
          title: 'Avrupa Patent Başvurusu (Bölgesel)',
          summary: 'Avrupa ülkelerinde üretim, ihracat veya lisanslama planlanan yüksek katma değerli teknik buluşlar için merkezi inceleme süreci.',
          time: 'Dosya Hazırlığı 2–4 Hafta · Rüçhan 12 Ay',
          steps: [
            'Uluslararası önceki teknik (prior art) ve patentlenebilirlik analizi',
            'İngilizce teknik tarifname ve istem setinin hazırlanması',
            'Bölgesel başvuru, araştırma raporu ve ofis itiraz yanıtları',
            'Tescil sonrası hedef Avrupa ülkelerinde validasyon yönetimi',
          ],
        },
        global: {
          title: 'PCT (Patent Cooperation Treaty) Uluslararası Başvuru',
          summary: 'Tek bir PCT başvurusuyla 150’den fazla ülkede 30 aya kadar ulusal aşamaya geçiş hakkınızı ve öncelik tarihinizi güvence altına alın.',
          time: 'Dosyalama 2–3 Hafta · Ulusal Aşama 30 Ay',
          steps: [
            'Türkiye başvurusundan itibaren 12 ay içinde PCT uluslararası dosyalama',
            'Uluslararası Araştırma Raporu (ISR) ve Yazılı Görüş değerlendirmesi',
            'Yatırımcı ve pazar geri bildirimlerine göre hedef ülke seçimi',
            '30. ayda seçilen ülkelerde ulusal faz başvurularının yürütülmesi',
          ],
        },
        both: {
          title: 'Ulusal Patent + 12 Ay İçinde PCT Uluslararası Strateji',
          summary: 'Türkiye’de öncelik tarihini hemen güvence altına alıp, 12 ay içinde PCT ile tüm dünyaya açılan en verimli patent koruma modeli.',
          time: 'İlk Dosyalama 2–3 Hafta · 12 Ay PCT Penceresi',
          steps: [
            'Ön araştırma ve gizlilik sözleşmesi ile teknik kapsamın belirlenmesi',
            'TÜRKPATENT başvurusu ile uluslararası geçerli rüçhan tarihinin alınması',
            '12. ay dolmadan PCT başvurusuyla 150+ ülke opsiyonunun açılması',
            'Yıllık sicil, inceleme ve ticari lisanslama takibi',
          ],
        },
      },
    },
    faydali: {
      name: 'Faydalı Model',
      service: 'Patent & Faydalı Model',
      term: '10 Yıl (Hızlı & Ekonomik Koruma)',
      scopeLabel: '03 · Ürün / Makine Kapsamı',
      scopes: [
        { id: '1', label: 'Mekanik / Aparat' },
        { id: '2', label: 'Endüstriyel Parça' },
        { id: '4', label: 'KOBİ Ürün Geliştirme' },
      ],
      routes: {
        tr: {
          title: 'TÜRKPATENT Faydalı Model Tescili',
          summary: 'İnceleme aşaması olmadan daha kısa sürede ve daha düşük maliyetle 10 yıllık teknik koruma sağlar; KOBİ ve sanayiciler için idealdir.',
          time: 'Ön Araştırma 3–5 Gün · Tescil 10–14 Ay',
          steps: [
            'Dünya çapında yenilik ve sanayiye uygulanabilirlik ön değerlendirmesi',
            'Tarifname, istemler ve teknik çizimlerin eksiksiz hazırlanması',
            'TÜRKPATENT başvurusu ve araştırma raporu takibi',
            '10 yıllık koruma belgesinin teslimi ve yıllık süre hatırlatmaları',
          ],
        },
        eu: {
          title: 'Avrupa Seçili Ülkeler Faydalı Model / Patent',
          summary: 'Faydalı model sistemi bulunan Avrupa ülkelerinde (Almanya, Avusturya, İtalya vb.) hızlı yerel koruma stratejisi.',
          time: 'Dosya Hazırlığı 2–3 Hafta · Rüçhan 12 Ay',
          steps: [
            'Hedef Avrupa ülkelerinde faydalı model uygunluk analizi',
            'Teknik çeviri ve yerel vekil dosya hazırlığı',
            '12 aylık rüçhan hakkı içinde ülke başvuruları',
            'Resmî yazışma ve belge teslim takibi',
          ],
        },
        global: {
          title: 'Uluslararası Faydalı Model / PCT Geçiş Planı',
          summary: 'Türkiye’deki faydalı model başvurunuzu 12 ay içinde rüçhanlı olarak PCT veya hedef ülke başvurularına dönüştürebilirsiniz.',
          time: 'İlk Başvuru 2 Hafta · 12 Ay Genişleme',
          steps: [
            'Türkiye faydalı model başvurusuyla öncelik tarihinin sabitlenmesi',
            'Hedef ihracat pazarlarına göre patent/faydalı model ülke matrisi',
            'PCT veya doğrudan ülke başvurularının yürütülmesi',
            'Süreç ve yıllık yenileme takibi',
          ],
        },
        both: {
          title: 'Türkiye Faydalı Model + Hedef İhracat Ülkeleri',
          summary: 'İç pazarda hızla koruma sağlarken ihracat yaptığınız ülkelerde yerel temsil ağımızla eşzamanlı başvuru planlaması.',
          time: 'İlk Başvuru 2 Hafta · Hızlı Belgelendirme',
          steps: [
            'Yenilik araştırması ve teknik dosyanın hazırlanması',
            'TÜRKPATENT faydalı model başvurusu',
            '12 ay içinde rüçhanlı yabancı ülke / PCT başvuruları',
            'Yurtiçi ve yurtdışı takip yönetimi',
          ],
        },
      },
    },
    tasarim: {
      name: 'Endüstriyel Tasarım',
      service: 'Endüstriyel Tasarım Tescili',
      term: '5 Yıl (25 Yıla Kadar Yenilenebilir)',
      scopeLabel: '03 · Tasarım Adedi',
      scopes: [
        { id: '1', label: 'Tek Ürün Tasarımı' },
        { id: '2', label: 'Çoklu Koleksiyon (2–10)' },
        { id: '4', label: 'Ambalaj / Desen Serisi' },
      ],
      routes: {
        tr: {
          title: 'TÜRKPATENT Endüstriyel Tasarım Tescili',
          summary: 'Ürününüzün 2D (desen, renk, çizgi) veya 3D (form, gövde, ambalaj) estetik görünümünü taklitlere karşı 25 yıla kadar koruyun.',
          time: 'Ön İnceleme 24 Saat · Bülten & Tescil 4–6 Ay',
          steps: [
            'Tasarım görsellerinin yönetmeliğe uygun açı ve çözünürlükte incelenmesi',
            'Yenilik ve ayırt edicilik ön araştırması',
            'TÜRKPATENT çoklu veya tekli tasarım başvurusu',
            'Yurtiçi tasarım bülten takibi ve 5 yıllık yenileme yönetimi',
          ],
        },
        eu: {
          title: 'Avrupa Birliği Topluluk Tasarımı (RCD)',
          summary: 'Tek başvuruyla 27 AB ülkesinde haftalar içinde tescil edilen hızlı ve etkili endüstriyel tasarım koruması.',
          time: 'Dosyalama 3–5 Gün · Tescil 2–4 Hafta',
          steps: [
            'Çok açılı teknik/estetik görsellerin EUIPO formatına hazırlanması',
            'Tek dosyada çoklu tasarım başvurusu avantajının kurgulanması',
            'EUIPO başvurusu ve hızlı tescil süreci',
            'Global tasarım izleme ve yenileme takibi',
          ],
        },
        global: {
          title: 'Uluslararası Tasarım Başvurusu (Lahey / Ülke Bazlı)',
          summary: 'İhracat yaptığınız veya ticari ilişki kurmayı hedeflediğiniz ülkelerde ürün tasarımınızı taklitlere karşı baştan koruma altına alın.',
          time: 'Dosyalama 1 Hafta · Rüçhan 6 Ay',
          steps: [
            'Ticari öncelikli hedef ülkelerin belirlenmesi',
            'Görsel set ve Locarno sınıf tanımlarının hazırlanması',
            'Uluslararası / doğrudan ülke tasarım başvurularının yapılması',
            'Global tasarım takip ve itiraz yönetimi',
          ],
        },
        both: {
          title: 'Türkiye + Uluslararası Tasarım Koruması',
          summary: 'Ürünü piyasaya sürmeden Türkiye’de öncelik alın, 6 aylık rüçhan süresi içinde Avrupa ve küresel pazarlarda tescili tamamlayın.',
          time: 'Ulusal Başvuru 48 Saat · 6 Ay Rüçhan',
          steps: [
            'Görsel kontrol ve yurtiçi tasarım başvurusu',
            '6 ay içinde Avrupa Birliği / Lahey uluslararası genişleme',
            'Yurtiçi ve global bülten izleme',
            '5’er yıllık dönemlerle 25 yıla kadar yenileme güvencesi',
          ],
        },
      },
    },
    kurumsal: {
      name: 'Kurumsal & Tamamlayıcı Koruma',
      service: 'Barkod Tescili (TOBB)',
      term: 'Sürekli / Yıllık Yenileme',
      scopeLabel: '03 · İhtiyaç Alanı',
      scopes: [
        { id: '1', label: 'TOBB Barkod & Domain' },
        { id: '2', label: 'ISO Kalite & Telif' },
        { id: '4', label: 'Gümrük Kaydı & Coğrafi İşaret' },
      ],
      routes: {
        tr: {
          title: 'TOBB Barkod, ISO, Telif ve Gümrük Koruma Paketi',
          summary: 'Marka ve patent yanında ürününüzün satışa çıkışı, kalite belgelendirmesi ve gümrükte taklit engellemesi için uçtan uca kurumsal işlemler.',
          time: 'Ön Değerlendirme 24 Saat · Hızlı Dosyalama',
          steps: [
            'İhtiyacınıza göre TOBB barkod, ISO, telif veya domain kapsam analizi',
            'Gerekli ticaret sicil, faaliyet ve noter evraklarının eksiksiz kontrolü',
            'İlgili kurumlara (TOBB, Gümrük, FSEK, ISO) resmî başvuruların yapılması',
            'Belge teslimi ve yıllık süre takibi',
          ],
        },
        eu: {
          title: 'Avrupa İhracatı İçin Gümrük, ISO & Alan Adı Koruması',
          summary: 'Avrupa pazarına açılan markalar için uluslararası barkod, ISO kalite standardı, gümrük taklit koruması ve domain yönetimi.',
          time: 'Planlama 48 Saat',
          steps: [
            'İhracat gerekliliklerine göre belge ve koruma eksiklik analizi',
            'Gümrük marka kaydı ve uluslararası alan adı (.com / .eu) tescili',
            'ISO kalite standartları danışmanlığı',
            'Tek ekipten sürekli takip ve yenileme yönetimi',
          ],
        },
        global: {
          title: 'Küresel Ticaret: Gümrük Marka Kaydı + Uluslararası Barkod',
          summary: 'İthalat/ihracat aşamasında taklit ürünlerin sınırda durdurulması ve küresel perakende standartlarına tam uyum.',
          time: 'Başvuru Planı 2–5 İş Günü',
          steps: [
            'Mevcut tescillerin gümrük koruma ve Madrid protokolü uyumu',
            'Gümrük marka kayıt dosyasının hazırlanması',
            'Uluslararası geçerli TOBB / GS1 barkod ve domain entegrasyonu',
            'Sürekli ihlal bildirimi ve hukuki koordinasyon',
          ],
        },
        both: {
          title: 'Türkiye + Yurt Dışı Bütünleşik Kurumsal Koruma',
          summary: 'Logo tasarımından alan adına, barkoddan ISO ve gümrük kaydına kadar markanızın tüm ticari altyapısı tek elden güvence altında.',
          time: 'Ön Planlama 24 Saat',
          steps: [
            'Şirketinizin tüm fikri mülkiyet ve belgelendirme haritasının çıkarılması',
            'Öncelik sırasına göre başvuru ve evrak hazırlığı',
            'Kurum başvuruları ve onay takibi',
            'Yıllık yenileme ve uyumluluk yönetimi',
          ],
        },
      },
    },
  };

  let wType = 'marka';
  let wRegion = 'tr';
  let wScope = '1';

  const wizTitle = document.getElementById('wiz-title');
  const wizSummary = document.getElementById('wiz-summary');
  const wizTerm = document.getElementById('wiz-term');
  const wizTime = document.getElementById('wiz-time');
  const wizCost = document.getElementById('wiz-cost');
  const wizSteps = document.getElementById('wiz-steps-list');
  const wizScopeLabel = document.getElementById('wiz-scope-label');
  const wizScopesWrap = document.getElementById('wiz-scopes');
  const wizBrandInput = document.getElementById('wiz-brand-input');
  const wizAskBtn = document.getElementById('wiz-ask-ai');
  const wizBookBtn = document.getElementById('wiz-book');

  function renderScopePills() {
    const cfgType = WIZ_TYPES[wType];
    if (!wizScopesWrap || !cfgType) return;
    wizScopeLabel.textContent = cfgType.scopeLabel;
    wizScopesWrap.textContent = '';
    cfgType.scopes.forEach((sc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wiz-pill' + (sc.id === wScope ? ' is-active' : '');
      btn.setAttribute('data-wscope', sc.id);
      btn.textContent = sc.label;
      btn.addEventListener('click', () => {
        wScope = sc.id;
        renderWizard();
      });
      wizScopesWrap.appendChild(btn);
    });
  }

  function renderWizard() {
    const cfgType = WIZ_TYPES[wType];
    const route = cfgType.routes[wRegion] || cfgType.routes.tr;
    const scopeObj = cfgType.scopes.find((s) => s.id === wScope) || cfgType.scopes[0];
    const brandVal = wizBrandInput ? wizBrandInput.value.trim() : '';

    wizTitle.textContent = brandVal ? `${brandVal} — ${route.title}` : route.title;
    wizSummary.textContent = route.summary;
    wizTerm.textContent = cfgType.term;
    wizTime.textContent = route.time;
    wizCost.textContent = `${scopeObj.label} · Resmî Harç + Vekillik${wRegion !== 'tr' ? ' + Uluslararası Harç' : ''}`;

    wizSteps.textContent = '';
    route.steps.forEach((st) => {
      const li = document.createElement('li');
      li.textContent = st;
      wizSteps.appendChild(li);
    });

    document.querySelectorAll('#wiz-types .wiz-pill').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-wtype') === wType);
    });
    document.querySelectorAll('#wiz-regions .wiz-card').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-wregion') === wRegion);
    });
    document.querySelectorAll('#wiz-scopes .wiz-pill').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-wscope') === wScope);
    });
  }

  document.querySelectorAll('#wiz-types .wiz-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      wType = btn.getAttribute('data-wtype') || 'marka';
      wScope = '1';
      renderScopePills();
      renderWizard();
    });
  });
  document.querySelectorAll('#wiz-regions .wiz-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      wRegion = btn.getAttribute('data-wregion') || 'tr';
      renderWizard();
    });
  });
  if (wizBrandInput) wizBrandInput.addEventListener('input', renderWizard);

  if (wizAskBtn) {
    wizAskBtn.addEventListener('click', () => {
      const cfgType = WIZ_TYPES[wType];
      const route = cfgType.routes[wRegion];
      const scopeObj = cfgType.scopes.find((s) => s.id === wScope) || cfgType.scopes[0];
      const brandVal = wizBrandInput ? wizBrandInput.value.trim() : '';
      const q = `${brandVal ? `“${brandVal}” için ` : ''}${route.title} (${scopeObj.label}) yaptırmak istiyoruz. Ön araştırma, süreç adımları ve maliyeti etkileyen kalemler hakkında bilgi verir misin?`;
      if (window.DEMO_OPEN_CONSOLE) window.DEMO_OPEN_CONSOLE(q);
    });
  }
  if (wizBookBtn) {
    wizBookBtn.addEventListener('click', () => {
      const cfgType = WIZ_TYPES[wType];
      const route = cfgType.routes[wRegion];
      const scopeObj = cfgType.scopes.find((s) => s.id === wScope) || cfgType.scopes[0];
      const brandVal = wizBrandInput ? wizBrandInput.value.trim() : '';
      const note = `${brandVal ? `Marka/Proje: ${brandVal} · ` : ''}Plan: ${route.title} (${scopeObj.label}) — ücretsiz ön araştırma ve teklif talep ediyorum.`;
      if (window.DEMO_OPEN_BOOKING) window.DEMO_OPEN_BOOKING(cfgType.service, note);
    });
  }

  renderScopePills();
  renderWizard();

  /* 3. All 10 Real BSE Services Interactive Directory */
  const SERVICES = [
    {
      no: '01',
      cat: 'core',
      title: 'Marka Hizmetleri',
      short: 'Ön araştırma, TÜRKPATENT başvurusu, bülten takibi ve 5 uluslararası sistem.',
      desc: 'Markanızın isim, logo ve ayırt edici işaretlerini yatırımdan önce benzerlik araştırmasıyla analiz ediyor; TÜRKPATENT ve küresel sistemlerde tescil ile bülten takibini yürütüyoruz.',
      bullets: [
        'Marka Ön Araştırma ve Nice sınıf (1–45) stratejisi',
        'Yurtiçi Marka Tescil Başvurusu ve Bülten Takibi',
        'Madrid Protokolü (WIPO) ve Avrupa Birliği (EUIPO) başvurusu',
        'Avrasya Bölgesel, Afrika Birliği (OAPI) ve Arap Birliği marka tescili',
      ],
      meta: 'Koruma: 10 yıl (sınırsız yenilenebilir) · Ticaret Odası kaydı marka hakkı yerine geçmez.',
      service: 'Marka Tescili',
      prompt: 'Marka ön araştırması ve yurtiçi/yurtdışı marka tescil süreci hakkında bilgi verir misin?',
    },
    {
      no: '02',
      cat: 'core',
      title: 'Patent & Faydalı Model',
      short: 'Patente uygunluk araştırması, ulusal başvuru ve PCT uluslararası koruma.',
      desc: 'Teknik bir soruna yenilikçi çözüm getiren buluşlarınız için patent (20 yıl) veya daha hızlı/ekonomik faydalı model (10 yıl) yolunu belirliyor, dosya yazımı ve PCT sürecini yönetiyoruz.',
      bullets: [
        'Dünya çapında yenilik ve patente uygunluk ön araştırması',
        'Yurtiçi İncelemeli Patent (20 yıl) ve Faydalı Model (10 yıl)',
        'PCT (Patent Cooperation Treaty) uluslararası başvuru',
        'Kiralama, lisanslama, devir ve yıllık yenileme takibi',
      ],
      meta: 'Önemli: Buluşunuzu kamuya açıklamadan önce başvuru tarihini güvenceye almanız gerekir.',
      service: 'Patent & Faydalı Model',
      prompt: 'Buluşumuz için patent, faydalı model ve PCT başvuru süreci nasıl ilerliyor?',
    },
    {
      no: '03',
      cat: 'core',
      title: 'Endüstriyel Tasarım',
      short: '2D desenlerden 3D ürün ve ambalaj formlarına ulusal ve global tasarım koruması.',
      desc: 'Ürününüzün renk, çizgi, desen veya üç boyutlu estetik görünümünü Sınai Mülkiyet Kanunu ve uluslararası anlaşmalar kapsamında taklitlere karşı koruma altına alıyoruz.',
      bullets: [
        'Tasarım tescil ön araştırma ve görsel uygunluk kontrolü',
        'Yurtiçi tekli veya çoklu tasarım tescil başvurusu',
        'Uluslararası tasarım başvurusu (hedef ticaret ülkeleri)',
        'Yurtiçi ve global tasarım bülten takip hizmeti',
      ],
      meta: 'Koruma: 5’er yıllık dönemlerle toplam 25 yıla kadar yenilenebilir.',
      service: 'Endüstriyel Tasarım Tescili',
      prompt: 'Ürün tasarımımızı Türkiye ve yurt dışında tescil ettirmek için neler gerekiyor?',
    },
    {
      no: '04',
      cat: 'core',
      title: 'Telif Hakları',
      short: 'Fikir ve Sanat Eserleri Kanunu (FSEK) kapsamında eser ve yazılım koruması.',
      desc: 'Ürettiğiniz yazılım, görsel, metin, müzik ve yaratıcı eserlerin orijinallik tespiti, kayıt altına alınması ve izinsiz ticari kullanıma karşı hak yönetimi konusunda danışmanlık sağlıyoruz.',
      bullets: [
        'Fikir ve Sanat Eserleri Kanunu (FSEK) kapsamında koruma danışmanlığı',
        'Eser sahipliği kanıt ve tescil süreçlerinin yönetimi',
        'Çoğaltma, dağıtım ve kullanım lisans haklarının planlanması',
        'İzinsiz kullanım ve ihlallere karşı önleyici yol haritası',
      ],
      meta: 'Eserin oluştuğu andan itibaren doğan hakların hukuken ispatlanabilir kaydı sağlanır.',
      service: 'Telif Hakları',
      prompt: 'Yazılım veya özgün içeriklerimiz için telif hakkı koruması nasıl yapılır?',
    },
    {
      no: '05',
      cat: 'corp',
      title: 'Barkod Tescili (TOBB)',
      short: 'Perakende, e-ticaret ve stok takibi için eksiksiz TOBB barkod başvurusu.',
      desc: 'Ürünlerinizin market, e-ticaret ve lojistik zincirlerinde sorunsuz taranması için Türkiye Odalar ve Borsalar Birliği (TOBB) nezdinde barkod tescil ve numaralandırma sürecini yürütüyoruz.',
      bullets: [
        'Başvuru formu ve noter onaylı taahhütname hazırlığı',
        'Ticaret Sicil Gazetesi, faaliyet ve gelir belgesi kontrolü',
        'TOBB sistem kayıt ve katılım bedeli süreç takibi',
        'Ürün gamınıza göre barkod numaralandırma danışmanlığı',
      ],
      meta: 'Gerekli: Başvuru formu, noter taahhütnamesi, sicil gazetesi, faaliyet & gelir belgesi.',
      service: 'Barkod Tescili (TOBB)',
      prompt: 'TOBB barkod tescili için hangi belgeler gerekiyor ve kaç günde alınır?',
    },
    {
      no: '06',
      cat: 'corp',
      title: 'ISO Kalite Belgelendirme',
      short: 'İşletmenize uygun ISO kalite standartları için hazırlık ve belgelendirme süreci.',
      desc: 'Kurumsal ihale, ihracat ve müşteri güveni için şirketinizin faaliyet alanına uygun ISO kalite yönetim standartlarını belirliyor; dokümantasyon ve belgelendirme sürecinde rehberlik ediyoruz.',
      bullets: [
        'İşletmeye uygun ISO standartlarının (ISO 9001 vb.) tespiti',
        'Ön analiz ve süreç dokümantasyonu hazırlık desteği',
        'Akredite belgelendirme başvuru ve denetim koordinasyonu',
        'Yıllık gözetim ve yenileme takvimi takibi',
      ],
      meta: 'İhracat, kurumsal tedarik ve kalite güvencesi için uçtan uca rehberlik.',
      service: 'ISO Kalite Belgelendirme',
      prompt: 'Şirketimiz için ISO kalite belgelendirme süreci nasıl planlanır?',
    },
    {
      no: '07',
      cat: 'global',
      title: 'Coğrafi İşaretler',
      short: 'Yöreye özgü tarım ve geleneksel üretim ürünlerinin belgelendirilmesi ve tescili.',
      desc: 'Belirli bir bölgeye özgü kalite, ün veya üretim becerisine sahip ürünlerin (Antep Baklavası veya Swiss Made örneklerinde olduğu gibi) coğrafi işaret tescil sürecini baştan sona yönetiyoruz.',
      bullets: [
        'Menşe adı veya mahreç işareti kapsam belirleme',
        'Bölgesel kalite ve üretim özelliklerinin teknik belgelenmesi',
        'TÜRKPATENT coğrafi işaret başvuru ve yayın takibi',
        'Denetim ve kullanım hakları danışmanlığı',
      ],
      meta: 'Kooperatifler, belediyeler, üretici birlikleri ve bölgesel markalar için uzman destek.',
      service: 'Coğrafi İşaretler',
      prompt: 'Yöresel bir ürün için coğrafi işaret tescili nasıl alınır?',
    },
    {
      no: '08',
      cat: 'corp',
      title: 'Alan Adı (Domain) Tescili',
      short: 'Markanızla birebir uyumlu .com, .com.tr, .net ve .org uzantılarının koruması.',
      desc: 'Markanızın dijital kimliğini korumak için ana `.com` / `.com.tr` alan adınızla birlikte rakip kullanımları önleyen alternatif uzantıların stratejik kayıt ve yenileme planlamasını yapıyoruz.',
      bullets: [
        'Marka tescilinizle uyumlu alan adı uygunluk taraması',
        '.com, .com.tr, .net, .org, .biz uzantılarının toplu koruması',
        'Yönlendirme ve dijital marka bütünlüğü danışmanlığı',
        'Süre bitimi riskine karşı düzenli yenileme takibi',
      ],
      meta: 'Marka tescili ile birlikte alan adı koruması dijital taklitleri baştan önler.',
      service: 'Alan Adı (Domain) Tescili',
      prompt: 'Markamız için alan adı (domain) tescili ve uzantı koruması nasıl yapılmalı?',
    },
    {
      no: '09',
      cat: 'global',
      title: 'Gümrük Marka Kaydı',
      short: 'Taklit ve sahte ürünlerin sınır kapılarında durdurulması için gümrük kaydı.',
      desc: 'Tescilli markanızın taklit ürünlerle ithalat veya ihracat aşamasında zarar görmesini önlemek için Gümrük Marka Kaydı başvurularını hazırlıyor ve uluslararası koruma süreçleriyle entegre ediyoruz.',
      bullets: [
        'Tescilli marka belgesiyle gümrük koruma başvurusu',
        'Madrid Protokolü ve uluslararası koruma entegrasyonu',
        'Şüpheli taklit sevkiyatlarında hızlı bildirim süreci',
        'Yasal yaptırım ve marka itibarı koruma danışmanlığı',
      ],
      meta: 'İhracat yapan ve perakende/e-ticaret satışı bulunan markalar için kritik kalkan.',
      service: 'Gümrük Marka Kaydı',
      prompt: 'Taklit ürünlere karşı gümrük marka kaydı nasıl yapılır?',
    },
    {
      no: '10',
      cat: 'corp',
      title: 'Logo Tasarımı',
      short: 'Tescil edilebilir, ayırt edici ve sektöre özgü kurumsal logo tasarımı.',
      desc: 'Markanızın kimliğini yansıtan, rakiplerden net biçimde ayrışan ve marka tescilinde benzerlik engeline takılmayacak özgün kurumsal logo tasarım sürecini planlıyoruz.',
      bullets: [
        'Sektör ve hedef kitleye uygun özgün sembol ve renk kurgusu',
        'Tescil edilebilirlik odaklı ayırt edici tasarım alternatifleri',
        'Farklı mecralara uyumlu vektörel kurumsal teslim',
        'Logo sonrası doğrudan TÜRKPATENT marka tescil başvurusu',
      ],
      meta: 'Tasarım aşamasından itibaren tescil kriterlerine tam uyumlu yaklaşım.',
      service: 'Logo Tasarımı',
      prompt: 'Tescile uygun kurumsal logo tasarımı ve ardından marka başvurusu nasıl ilerler?',
    },
  ];

  let activeSvcNo = '01';
  let activeCat = 'all';

  const svcGrid = document.getElementById('svc-grid');
  const detNum = document.getElementById('det-num');
  const detTitle = document.getElementById('det-title');
  const detDesc = document.getElementById('det-desc');
  const detBullets = document.getElementById('det-bullets');
  const detMeta = document.getElementById('det-meta');
  const detBook = document.getElementById('det-book');
  const detAsk = document.getElementById('det-ask');

  function renderDetail(no) {
    const s = SERVICES.find((x) => x.no === no) || SERVICES[0];
    activeSvcNo = s.no;
    detNum.textContent = `${s.no} / ${s.title.toUpperCase()}`;
    detTitle.textContent = s.title;
    detDesc.textContent = s.desc;
    detMeta.textContent = s.meta;
    detBullets.textContent = '';
    s.bullets.forEach((b) => {
      const li = document.createElement('li');
      li.textContent = b;
      detBullets.appendChild(li);
    });
    document.querySelectorAll('.svc-card').forEach((card) => {
      card.classList.toggle('is-active', card.getAttribute('data-no') === activeSvcNo);
    });
  }

  if (svcGrid) {
    SERVICES.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'svc-card' + (s.no === activeSvcNo ? ' is-active' : '');
      btn.setAttribute('data-no', s.no);
      btn.setAttribute('data-cat', s.cat);
      const noEl = document.createElement('span');
      noEl.className = 'svc-no';
      noEl.textContent = s.no;
      const st = document.createElement('strong');
      st.textContent = s.title;
      const sp = document.createElement('span');
      sp.textContent = s.short;
      btn.append(noEl, st, sp);
      btn.addEventListener('click', () => renderDetail(s.no));
      svcGrid.appendChild(btn);
    });
    renderDetail('01');
  }

  document.querySelectorAll('.svc-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-scat') || 'all';
      document.querySelectorAll('.svc-filter').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      let firstVisible = null;
      document.querySelectorAll('.svc-card').forEach((card) => {
        const show = activeCat === 'all' || card.getAttribute('data-cat') === activeCat;
        card.hidden = !show;
        if (show && !firstVisible) firstVisible = card.getAttribute('data-no');
      });
      const currentCard = document.querySelector(`.svc-card[data-no="${activeSvcNo}"]`);
      if (currentCard && currentCard.hidden && firstVisible) renderDetail(firstVisible);
    });
  });

  if (detBook) {
    detBook.addEventListener('click', () => {
      const s = SERVICES.find((x) => x.no === activeSvcNo) || SERVICES[0];
      if (window.DEMO_OPEN_BOOKING) window.DEMO_OPEN_BOOKING(s.service, `${s.title} hakkında ön değerlendirme ve teklif rica ediyorum.`);
    });
  }
  if (detAsk) {
    detAsk.addEventListener('click', () => {
      const s = SERVICES.find((x) => x.no === activeSvcNo) || SERVICES[0];
      if (window.DEMO_OPEN_CONSOLE) window.DEMO_OPEN_CONSOLE(s.prompt);
    });
  }

  /* 4. On-Page Contact Form (Direct Functional WhatsApp + Email Handoff) */
  const cForm = document.getElementById('bse-contact-form');
  const cOk = document.getElementById('cf-ok');
  if (cForm) {
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(cForm);
      const svc = String(fd.get('service') || 'Fikri Mülkiyet Danışmanlığı');
      const name = String(fd.get('name') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const region = String(fd.get('region') || 'Türkiye');
      const note = String(fd.get('note') || '').trim();
      const channel = (e.submitter && e.submitter.value) || 'whatsapp';
      const body = `Merhaba BSE Global Patent,\n\nAd Soyad: ${name}\nTelefon: ${phone}\nHizmet: ${svc}\nKoruma Bölgesi: ${region}${note ? `\nNot: ${note}` : ''}\n\nÜcretsiz ön değerlendirme ve teklif rica ediyorum.`;

      if (cOk) {
        cOk.hidden = false;
        cOk.textContent = `Teşekkürler ${name}! “${svc}” talebiniz ${channel === 'email' ? 'e-posta uygulamanızda' : 'WhatsApp üzerinde'} gönderime hazırlandı.`;
      }

      if (channel === 'email') {
        window.location.href = `mailto:info@bse-global.com?subject=${encodeURIComponent(`${svc} — Teklif Talebi`)}&body=${encodeURIComponent(body)}`;
      } else {
        window.open(`https://wa.me/905435636222?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
      }
    });
  }
})();
