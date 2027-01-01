/* Otomo Solutions — Smart Web Console (Hybrid Site Search + Live Otomo AI Bridge)
 * Self-contained, zero-dependency module supporting EN / TR / DE.
 * Connects to https://ai.otomosolutions.com/embed?key=...&mode=bridge for real
 * streaming Otomo AI conversations, with graceful local KB fallback on preview origins.
 */
(function () {
  'use strict';

  const CURRENT_SCRIPT =
    document.currentScript ||
    document.querySelector("script[src*='smart-console.js']");
  const OTOMO_KEY = (CURRENT_SCRIPT && CURRENT_SCRIPT.getAttribute('data-otomo-key')) || '';
  const OTOMO_ORIGIN = (
    (CURRENT_SCRIPT && CURRENT_SCRIPT.getAttribute('data-otomo-origin')) ||
    'https://ai.otomosolutions.com'
  ).replace(/\/+$/, '');
  const BRIDGE_SOURCE = 'otomo-bridge';
  const CHOICES_MARK = '[[choices]]';

  const rawLang = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
  const LANG = rawLang === 'tr' || rawLang === 'de' ? rawLang : 'en';
  const BASE = LANG === 'en' ? '/' : `/${LANG}/`;
  const IS_HOME = document.body.classList.contains('home');
  const IS_MAC = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  const SHORTCUT = IS_MAC ? '⌘K' : 'Ctrl K';

  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/ı/g, 'i')
      .replace(/İ/g, 'i')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/ä/g, 'a')
      .replace(/ß/g, 'ss')
      .replace(/[^a-z0-9.\s]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitOtomoChoices(content) {
    const raw = String(content || '');
    const index = raw.indexOf(CHOICES_MARK);
    if (index < 0) {
      return { text: raw.trim(), choices: [] };
    }
    const text = raw.slice(0, index).trim();
    const choices = raw
      .slice(index + CHOICES_MARK.length)
      .split('\n')
      .map((line) => {
        const parts = line.split('\t');
        const label = (parts[0] || '').trim();
        const send = (parts[1] || '').trim();
        return label && send ? { label, send } : null;
      })
      .filter(Boolean);
    return { text, choices };
  }

  function stripPartialChoicesMark(text) {
    const raw = String(text || '');
    const idx = raw.indexOf('[[');
    if (idx >= 0 && CHOICES_MARK.startsWith(raw.slice(idx, idx + CHOICES_MARK.length))) {
      return raw.slice(0, idx).trimEnd();
    }
    const full = raw.indexOf(CHOICES_MARK);
    return full >= 0 ? raw.slice(0, full).trimEnd() : raw;
  }

  const I18N = {
    en: {
      consoleTitle: 'Otomo Smart Console',
      statusBadge: 'Otomo AI · Live',
      statusLocal: 'Smart Web · Preview',
      searchAndAsk: 'Search this site or ask Otomo anything…',
      modalPlaceholder: 'Type to jump to any page, or press Enter to ask Otomo AI…',
      dockDefault: 'Search or ask Otomo anything…',
      askButton: 'Ask',
      expandLabel: 'Expand console',
      closeLabel: 'Close console',
      resetLabel: 'New conversation',
      navAsk: 'Ask / Search',
      welcome: 'Search pages instantly or ask directly about **Smart Web**, **Otomo AI plans**, **integrations**, or **requesting a quote** — powered directly by **Otomo AI**, with no separate chat bubble.',
      footHint: `Instant site search + live Otomo AI · Press ${SHORTCUT} anywhere`,
      matchesTitle: 'Quick jump on site',
      askRowPrefix: 'Ask Otomo AI:',
      askRowHint: 'Enter ↵',
      thinking: 'Thinking…',
      modeHybridBadge: 'Search + AI',
      rateLimited: 'Too many messages in a short time. Please wait a moment or send your request directly via our contact form.',
      sendToFormLabel: 'Send to quote form',
      sectionPrompts: {
        ai: 'Search or ask Otomo anything…',
        process: 'Ask how Otomo AI works in 5 minutes…',
        services: 'Ask about UiPath, monday.com or SAP projects…',
        'web-design': 'Ask how Smart Web replaces classic sites…',
        products: 'Search GeoBuddy, Translate Document or SAP Scripting…',
        reviews: 'Ask about our marketplace apps & support…',
        faq: 'Still have a question? Ask directly…',
        contact: 'Want to summarize your project into the form?',
      },
      chips: [
        { icon: 'spark', label: 'What is Smart Web?', prompt: 'What is Smart Web and how is it different from a classic website?' },
        { icon: 'tag', label: 'Otomo AI pricing', prompt: 'What are the Otomo AI plans and prices?' },
        { icon: 'layers', label: 'UiPath, SAP & monday.com', prompt: 'Which custom integrations and automations do you build?' },
        { icon: 'send', label: 'Request a quote', prompt: 'How do I request a fixed quote or free consultation?' },
      ],
      index: [
        {
          title: 'Smart Web — AI-Native Websites',
          desc: 'Modern websites & redesigns with a built-in AI search and conversation console.',
          tag: 'Service',
          href: IS_HOME ? '#web-design' : `${BASE}#web-design`,
          keywords: 'smart web website design redesign modern site ai console seo digital marketing google ads advertising',
        },
        {
          title: 'Smart Web — Full Scope & Comparison',
          desc: 'Classic brochure site vs. Smart Web, deliverables, and process.',
          tag: 'Page',
          href: `${BASE}web-design/`,
          keywords: 'web design details scope comparison classic vs smart web deliverables',
        },
        {
          title: 'Otomo AI — Create Your Assistant',
          desc: 'Set up an AI assistant in 5 minutes from your website and documents.',
          tag: 'Product',
          href: 'https://ai.otomosolutions.com/',
          external: true,
          keywords: 'otomo ai assistant chatbot voice whatsapp trial plans pricing studio',
        },
        {
          title: 'How Otomo AI Works (3 Steps)',
          desc: 'Add sources, test real questions, and publish to your site.',
          tag: 'Section',
          href: IS_HOME ? '#process' : `${BASE}#process`,
          keywords: 'how it works steps sources test publish setup no code',
        },
        {
          title: 'UiPath Automation & Custom Activities',
          desc: 'Reusable robot activities, Excel processing, and SAP GUI automation.',
          tag: 'Page',
          href: `${BASE}uipath-automation/`,
          keywords: 'uipath rpa robots excel sap scripting automation activities',
        },
        {
          title: 'monday.com Integrations & Apps',
          desc: 'Connect boards to external tools, GeoBuddy, Translate Document, JSON Export.',
          tag: 'Page',
          href: `${BASE}monday-com-integrations/`,
          keywords: 'monday monday.com boards workflow geobuddy translate document json export',
        },
        {
          title: 'SAP Automation & Scripting',
          desc: 'Automate recurring SAP entries, validations, and report exports.',
          tag: 'Page',
          href: `${BASE}sap-automation/`,
          keywords: 'sap erp scripting gui automation reports data entry',
        },
        {
          title: 'Ready-to-Use App Library',
          desc: 'GeoBuddy, Translate Document, JSON Export, SAP Scripting & Otomo Excel Activities.',
          tag: 'Section',
          href: IS_HOME ? '#products' : `${BASE}#products`,
          keywords: 'apps marketplace library geobuddy translate json export excel',
        },
        {
          title: 'Frequently Asked Questions',
          desc: 'No-code setup, supported sources, standalone integrations & pricing.',
          tag: 'Section',
          href: IS_HOME ? '#faq' : `${BASE}#faq`,
          keywords: 'faq questions pricing code sources consultation',
        },
        {
          title: 'Contact & Free Consultation',
          desc: 'Tell us about your project — reply within 1 business day.',
          tag: 'Action',
          href: IS_HOME ? '#contact' : `${BASE}#contact`,
          topic: 'Web',
          keywords: 'contact quote consultation email support message form',
        },
        {
          title: 'Support & Documentation',
          desc: 'Direct technical support for Otomo AI and marketplace apps.',
          tag: 'Page',
          href: `${BASE}support/`,
          keywords: 'support help docs email ticket',
        },
        {
          title: 'Privacy & Legal Notice (Austria HQ & Istanbul)',
          desc: 'GDPR details, VAT ID ATU84069936, Vienna & Istanbul offices.',
          tag: 'Page',
          href: `${BASE}privacy/`,
          keywords: 'privacy gdpr legal impressum vienna austria istanbul address vat uid',
        },
      ],
      kb: [
        {
          id: 'smart-web',
          patterns: ['smart web', 'akilli web', 'web design', 'website', 'redesign', 'console', 'brochure', 'embedded', 'classic', 'difference', 'landing'],
          reply: '**Smart Web** turns a passive brochure website into an interactive, AI-native experience:\n• Instead of a separate floating chat bubble, the site has a **built-in Smart Console** (like the one you are using right now) that handles both **instant site search** and **live AI conversation**.\n• Visitors ask in their own language, get direct answers, jump straight to sections, or submit a structured quote/booking request.\n• Classic navigation, fast performance, and technical SEO remain 100% intact — the Smart Console works as an intelligent layer on top.',
          actions: [
            { label: 'Explore Smart Web details', href: `${BASE}web-design/` },
            { label: 'Request a Smart Web quote', contactTopic: 'Web', prefill: 'I would like a quote for a Smart Web (AI-native website / redesign).' },
          ],
          followups: ['What are the Otomo AI plans and prices?', 'How do I request a fixed quote?'],
        },
        {
          id: 'pricing',
          patterns: ['price', 'pricing', 'cost', 'plan', 'plans', 'how much', 'eur', 'usd', 'try', 'trial', 'free', 'subscription', 'starter', 'professional', 'agency'],
          reply: '**Otomo AI plans** include a **14-day free trial** and automatic regional currency (EUR / USD / TRY):\n• **Starter** — €29/mo (€290/yr) or $35/mo · 1 AI assistant, 1,000 messages/month.\n• **Professional** — €69/mo (€690/yr) or $79/mo · 3 assistants, 5,000 messages/month, 300 voice minutes/month, WhatsApp integration & unbranded embed.\n• **Agency** — €189/mo (€1,890/yr) or $209/mo · Multi-client workspaces, higher limits & agency tools.\n\nFor **Smart Web builds and custom integrations**, we start with a free consultation and provide a **fixed quote** before work begins.',
          actions: [
            { label: 'Start 14-day free trial', href: 'https://ai.otomosolutions.com/', external: true },
            { label: 'Request a custom quote', contactTopic: 'Otomo AI', prefill: 'I would like to discuss Otomo AI plans / a custom Smart Web package.' },
          ],
          followups: ['What is Smart Web?', 'Do I need to write code for Otomo AI?'],
        },
        {
          id: 'otomo-ai',
          patterns: ['otomo ai', 'assistant', 'chatbot', 'voice', 'whatsapp', '5 minute', 'no code', 'code', 'document', 'pdf', 'sources', 'train', 'how does'],
          reply: '**Otomo AI** lets you launch a business-ready AI assistant in about **5 minutes** without writing code:\n• **Sources:** Add your website URL plus price lists, service guides, menus, or policies.\n• **Channels:** Web embed / Smart Console, WhatsApp integration, and real-time Voice conversations.\n• **Actions:** Answers questions 24/7 in your visitor’s language and captures appointment or quote leads directly.',
          actions: [
            { label: 'Open Otomo AI Studio', href: 'https://ai.otomosolutions.com/', external: true },
            { label: 'See the 3-step process', href: IS_HOME ? '#process' : `${BASE}#process` },
          ],
          followups: ['What are the Otomo AI plans and prices?', 'What is Smart Web?'],
        },
        {
          id: 'integrations',
          patterns: ['uipath', 'sap', 'monday', 'integration', 'automation', 'rpa', 'workflow', 'excel', 'geobuddy', 'translate', 'json', 'marketplace', 'board'],
          reply: 'Alongside Otomo AI and Smart Web, our engineering team builds **standalone integrations and automation**:\n• **UiPath:** Reusable custom activities, Excel workflows, and robust SAP GUI automation.\n• **monday.com:** Custom board integrations plus marketplace apps (**GeoBuddy**, **Translate Document**, **JSON Export**).\n• **SAP:** Automating recurring entries, validations, and report exports.\n\nYou can commission any integration standalone — Otomo AI is optional.',
          actions: [
            { label: 'UiPath Automation', href: `${BASE}uipath-automation/` },
            { label: 'monday.com Integrations', href: `${BASE}monday-com-integrations/` },
            { label: 'SAP Automation', href: `${BASE}sap-automation/` },
          ],
          followups: ['How do you price custom projects?', 'Tell me about GeoBuddy & apps'],
        },
        {
          id: 'apps',
          patterns: ['app', 'apps', 'geobuddy', 'location', 'distance', 'translate document', 'json export', 'sap scripting', 'excel activities'],
          reply: 'Our **ready-to-use marketplace apps** are live on monday.com and UiPath:\n• **GeoBuddy (monday.com):** Convert addresses to coordinates, split addresses, and calculate travel times.\n• **Translate Document (monday.com):** Translate files directly on your board.\n• **JSON Export (monday.com):** Export boards or single items as structured JSON.\n• **SAP Scripting & Otomo Excel Activities (UiPath):** Proven activities for SAP GUI and spreadsheet workflows.',
          actions: [
            { label: 'View App Library', href: IS_HOME ? '#products' : `${BASE}#products` },
            { label: 'GeoBuddy User Guide', href: '/monday-com-geobuddy-user-guide/' },
          ],
          followups: ['Which custom integrations do you build?', 'How can I contact support?'],
        },
        {
          id: 'contact',
          patterns: ['contact', 'quote', 'consultation', 'call', 'meeting', 'book', 'appointment', 'email', 'reach', 'support', 'timeline', 'how long', 'start'],
          reply: 'Getting started is simple:\n• **Free consultation:** Share your current website, goals, or workflow — we reply within **1 business day**.\n• **Fixed quote & schedule:** Before any build begins, we agree on exact scope, price, and delivery timeline.\n• **Direct email:** `support@otomosolutions.com` (Vienna HQ & Istanbul office).',
          actions: [
            { label: 'Open quote form (Smart Web)', contactTopic: 'Web', prefill: 'Hi Otomo team, I would like to schedule a free consultation for a Smart Web project.' },
            { label: 'Email support@otomosolutions.com', href: 'mailto:support@otomosolutions.com' },
          ],
          followups: ['What is Smart Web?', 'Where is Otomo Solutions based?'],
        },
        {
          id: 'company',
          patterns: ['where', 'location', 'austria', 'vienna', 'wien', 'istanbul', 'turkey', 'company', 'legal', 'gdpr', 'privacy', 'vat', 'uid', 'mehmet'],
          reply: '**Otomo Solutions** operates across Europe and Turkey:\n• **EU & International HQ:** Erdberger Lände 26/3/7, 1030 Vienna, Austria (VAT ID: `ATU84069936`).\n• **Turkey Office:** Cevizli Mah. Zühal Cad. A Ticari Blok Apt. No:46/50, Maltepe / İstanbul.\n• Full GDPR privacy notices and contact details are published on our Privacy & Support pages.',
          actions: [
            { label: 'Privacy & Legal Details', href: `${BASE}privacy/` },
            { label: 'Support Page', href: `${BASE}support/` },
          ],
          followups: ['How do I request a quote?', 'What is Smart Web?'],
        },
      ],
      fallbackReply(query) {
        return `Thanks for asking about **"${query}"**! Live Otomo AI answers run automatically on \`otomosolutions.com\`. You can also send this question straight to our team below.`;
      },
      fallbackActions(query) {
        return [
          { label: 'Send this question to our team', contactTopic: 'Web', prefill: `Question from Smart Console: ${query}` },
          { label: 'Explore Smart Web', href: `${BASE}web-design/` },
          { label: 'Try Otomo AI Studio', href: 'https://ai.otomosolutions.com/', external: true },
        ];
      },
    },

    tr: {
      consoleTitle: 'Otomo Akıllı Konsol',
      statusBadge: 'Otomo AI · Canlı',
      statusLocal: 'Smart Web · Önizleme',
      searchAndAsk: 'Sitede ara veya Otomo’ya doğrudan sor…',
      modalPlaceholder: 'Sayfalarda anında ara veya Enter ile Otomo AI’a sor…',
      dockDefault: 'Sitede ara veya Otomo’ya sor…',
      askButton: 'Sor',
      expandLabel: 'Konsolu büyüt',
      closeLabel: 'Konsolu kapat',
      resetLabel: 'Yeni sohbet',
      navAsk: 'Sor / Ara',
      welcome: 'Sayfalar arasında anında arama yapabilir veya **Akıllı Web Sitesi (Smart Web)**, **Otomo AI fiyatları**, **entegrasyonlar** ve **teklif** hakkında doğrudan **Otomo AI**’a sorabilirsin — ayrı sohbet baloncuğuna gerek yok.',
      footHint: `Anında site içi arama + canlı Otomo AI · Her yerden aç: ${SHORTCUT}`,
      matchesTitle: 'Sitede hızlı geçiş',
      askRowPrefix: 'Otomo AI’a sor:',
      askRowHint: 'Enter ↵',
      thinking: 'Yanıt hazırlanıyor…',
      modeHybridBadge: 'Arama + AI',
      rateLimited: 'Kısa sürede çok fazla mesaj gönderildi. Lütfen biraz bekleyin veya talebinizi doğrudan iletişim formundan iletin.',
      sendToFormLabel: 'Teklif formuna aktar',
      sectionPrompts: {
        ai: 'Sitede ara veya Otomo’ya sor…',
        process: 'Otomo AI 5 dakikada nasıl kurulur? Sor…',
        services: 'UiPath, monday.com veya SAP hakkında sor…',
        'web-design': 'Akıllı Web Sitesi (Smart Web) hakkında sor…',
        products: 'GeoBuddy, Translate Document veya SAP Scripting ara…',
        reviews: 'Uygulamalar ve kullanıcı yorumları hakkında sor…',
        faq: 'Aklındaki başka bir soruyu doğrudan sor…',
        contact: 'Projeni hızlıca teklif formuna özetleyelim mi?',
      },
      chips: [
        { icon: 'spark', label: 'Akıllı Web Sitesi nedir?', prompt: 'Akıllı Web Sitesi (Smart Web) nedir ve klasik siteden farkı ne?' },
        { icon: 'tag', label: 'Otomo AI fiyatları', prompt: 'Otomo AI paketleri ve fiyatları neler?' },
        { icon: 'layers', label: 'UiPath, SAP & monday.com', prompt: 'Hangi özel entegrasyon ve otomasyon projelerini geliştiriyorsunuz?' },
        { icon: 'send', label: 'Teklif / görüşme al', prompt: 'Ücretsiz görüşme veya sabit fiyat teklifi nasıl alabilirim?' },
      ],
      index: [
        {
          title: 'Akıllı Web Sitesi (Smart Web)',
          desc: 'Dahili yapay zekâ arama ve sohbet konsoluyla yeni nesil web sitesi ve yenileme.',
          tag: 'Hizmet',
          href: IS_HOME ? '#web-design' : `${BASE}#web-design`,
          keywords: 'akilli web sitesi smart web tasarim yenileme modern site konsol ai seo dijital pazarlama reklam google ads sosyal medya',
        },
        {
          title: 'Smart Web — Kapsam ve Karşılaştırma',
          desc: 'Klasik broşür site vs. Akıllı Web Sitesi farkları, kapsam ve süreç.',
          tag: 'Sayfa',
          href: `${BASE}web-design/`,
          keywords: 'web tasarim detay kapsam karsilastirma klasik smart web farki',
        },
        {
          title: 'Otomo AI — Asistanını Oluştur',
          desc: 'Web siten ve belgelerinle 5 dakikada yapay zekâ asistanı kur.',
          tag: 'Ürün',
          href: 'https://ai.otomosolutions.com/',
          external: true,
          keywords: 'otomo ai asistan chatbot sesli whatsapp deneme fiyat paket studio',
        },
        {
          title: 'Otomo AI Nasıl Çalışır? (3 Adım)',
          desc: 'Kaynaklarını ekle, gerçek sorularla dene ve sitende yayınla.',
          tag: 'Bölüm',
          href: IS_HOME ? '#process' : `${BASE}#process`,
          keywords: 'nasil calisir adimlar kaynak test kurulum kodsuz',
        },
        {
          title: 'UiPath Otomasyonu ve Özel Aktiviteler',
          desc: 'Robotlarınız için yeniden kullanılabilir aktiviteler, Excel ve SAP otomasyonu.',
          tag: 'Sayfa',
          href: `${BASE}uipath-automation/`,
          keywords: 'uipath rpa robot excel sap scripting otomasyon aktivite',
        },
        {
          title: 'monday.com Entegrasyonları ve Uygulamalar',
          desc: 'Pano entegrasyonları, GeoBuddy, Translate Document ve JSON Export.',
          tag: 'Sayfa',
          href: `${BASE}monday-com-integrations/`,
          keywords: 'monday monday.com pano entegrasyon geobuddy translate document json export',
        },
        {
          title: 'SAP Otomasyonu ve Scripting',
          desc: 'Kayıt girişi, veri kontrolü ve rapor aktarımlarını otomatikleştirin.',
          tag: 'Sayfa',
          href: `${BASE}sap-automation/`,
          keywords: 'sap erp scripting gui otomasyon rapor veri',
        },
        {
          title: 'Kullanıma Hazır Uygulamalarımız',
          desc: 'GeoBuddy, Translate Document, JSON Export, SAP Scripting ve Otomo Excel.',
          tag: 'Bölüm',
          href: IS_HOME ? '#products' : `${BASE}#products`,
          keywords: 'uygulamalar marketplace kutuphane geobuddy translate json export excel',
        },
        {
          title: 'Sık Sorulan Sorular',
          desc: 'Kodsuz kurulum, kaynak türleri, bağımsız entegrasyonlar ve fiyatlandırma.',
          tag: 'Bölüm',
          href: IS_HOME ? '#faq' : `${BASE}#faq`,
          keywords: 'sss sik sorulan sorular fiyat kod kaynak gorusme',
        },
        {
          title: 'İletişim ve Ücretsiz Görüşme',
          desc: 'Projenizi anlatın — bir iş günü içinde dönüş yapalım.',
          tag: 'Aksiyon',
          href: IS_HOME ? '#contact' : `${BASE}#contact`,
          topic: 'Web',
          keywords: 'iletisim teklif gorusme eposta destek mesaj form',
        },
        {
          title: 'Destek ve Dokümantasyon',
          desc: 'Otomo AI ve marketplace uygulamaları için doğrudan teknik destek.',
          tag: 'Sayfa',
          href: `${BASE}support/`,
          keywords: 'destek yardim dokuman eposta',
        },
        {
          title: 'Gizlilik ve Yasal Bilgiler (Viyana & İstanbul)',
          desc: 'KVKK/GDPR, Avusturya merkez (ATU84069936) ve İstanbul Maltepe ofis bilgileri.',
          tag: 'Sayfa',
          href: `${BASE}privacy/`,
          keywords: 'gizlilik kvkk gdpr yasal adres viyana avusturya istanbul maltepe vergi',
        },
      ],
      kb: [
        {
          id: 'smart-web',
          patterns: ['smart web', 'akilli web', 'web sitesi', 'web tasarim', 'yenileme', 'konsol', 'baloncuk', 'farki', 'klasik', 'brosur', 'site'],
          reply: '**Akıllı Web Sitesi (Smart Web)**, pasif broşür sitelerin yerine geçen yeni nesil bir kurgudur:\n• Sağ altta göz ardı edilen ayrı bir sohbet baloncuğu yerine, tasarımın parçası olan **dahili Akıllı Konsol** (şu an kullandığın alan) hem **anında site içi arama** hem de **yapay zekâ ile sohbet** sunar.\n• Ziyaretçi ne aradığını kendi dilinde yazar; konsol sorusunu yanıtlar, ilgili sayfaya yönlendirir veya teklif/randevu talebini anında toplar.\n• Klasik menü, yüksek açılış hızı ve teknik SEO eksiksiz korunur — yapay zekâ sitenin yerine değil, üstüne binen akıllı katman olarak çalışır.',
          actions: [
            { label: 'Smart Web kapsamını incele', href: `${BASE}web-design/` },
            { label: 'Smart Web için teklif al', contactTopic: 'Web', prefill: 'Akıllı Web Sitesi (Smart Web) tasarımı / yenilemesi hakkında teklif almak istiyorum.' },
          ],
          followups: ['Otomo AI paketleri ve fiyatları neler?', 'Ücretsiz görüşme nasıl alabilirim?'],
        },
        {
          id: 'pricing',
          patterns: ['fiyat', 'ucret', 'paket', 'plan', 'ne kadar', 'tl', 'try', 'eur', 'euro', 'dolar', 'deneme', 'abonelik', 'baslangic', 'profesyonel', 'ajans'],
          reply: '**Otomo AI paketleri** 14 gün ücretsiz deneme ile gelir ve bulunduğunuz bölgeye göre otomatik para birimi sunar (TRY / EUR / USD):\n• **Başlangıç** — ₺1.490/ay (₺14.900/yıl) veya €29/ay · 1 yapay zekâ asistanı, ayda 1.000 mesaj.\n• **Profesyonel** — ₺3.490/ay (₺34.900/yıl) veya €69/ay · 3 asistan, 5.000 mesaj/ay, 300 sesli görüşme dk/ay, WhatsApp entegrasyonu ve markasız görünüm.\n• **Ajans** — ₺9.490/ay (₺94.900/yıl) veya €189/ay · Çoklu müşteri yönetimi, yüksek kotalar ve ajans araçları.\n\n**Akıllı Web Sitesi ve özel yazılım projeleri** için önce ücretsiz görüşme yapıyor, işe başlamadan önce **sabit fiyat teklifi** sunuyoruz.',
          actions: [
            { label: '14 gün ücretsiz dene', href: 'https://ai.otomosolutions.com/', external: true },
            { label: 'Özel proje teklifi iste', contactTopic: 'Otomo AI', prefill: 'Otomo AI paketleri ve Akıllı Web Sitesi teklifi hakkında bilgi almak istiyorum.' },
          ],
          followups: ['Akıllı Web Sitesi (Smart Web) nedir?', 'Kurulum için kod yazmam gerekiyor mu?'],
        },
        {
          id: 'otomo-ai',
          patterns: ['otomo ai', 'asistan', 'chatbot', 'sesli', 'whatsapp', '5 dakika', 'kod', 'belge', 'pdf', 'kaynak', 'egit', 'nasil calisir'],
          reply: '**Otomo AI** ile kod yazmadan yaklaşık **5 dakikada** işletmenize özel yapay zekâ asistanı kurabilirsiniz:\n• **Kaynaklar:** Web sitenizi, fiyat listenizi, hizmet kılavuzunuzu veya PDF belgelerinizi ekleyin.\n• **Kanallar:** Web konsolu/widget, WhatsApp entegrasyonu ve gerçek zamanlı sesli görüşme desteği.\n• **Dönüşüm:** Müşterinin yazdığı dilde 7/24 yanıt verir, randevu ve teklif taleplerini doğrudan toplar.',
          actions: [
            { label: 'Otomo AI Studio’yu aç', href: 'https://ai.otomosolutions.com/', external: true },
            { label: '3 adımlı kurulumu gör', href: IS_HOME ? '#process' : `${BASE}#process` },
          ],
          followups: ['Otomo AI paketleri ve fiyatları neler?', 'Akıllı Web Sitesi (Smart Web) nedir?'],
        },
        {
          id: 'integrations',
          patterns: ['uipath', 'sap', 'monday', 'entegrasyon', 'otomasyon', 'rpa', 'is akisi', 'excel', 'geobuddy', 'translate', 'json', 'pano', 'robot'],
          reply: 'Otomo AI ve Smart Web dışında kurumsal süreçleriniz için **bağımsız entegrasyon ve otomasyon projeleri** de geliştiriyoruz:\n• **UiPath:** Robotlarınız için özel aktiviteler, Excel işleme ve SAP GUI otomasyonu.\n• **monday.com:** Pano entegrasyonları ve hazır marketplace uygulamaları (**GeoBuddy**, **Translate Document**, **JSON Export**).\n• **SAP:** Tekrarlayan kayıt girişi, veri doğrulama ve rapor aktarımlarının otomasyonu.\n\nOtomo AI kullanmadan da bu alanlarda bağımsız proje talep edebilirsiniz.',
          actions: [
            { label: 'UiPath Otomasyonu', href: `${BASE}uipath-automation/` },
            { label: 'monday.com Entegrasyonları', href: `${BASE}monday-com-integrations/` },
            { label: 'SAP Otomasyonu', href: `${BASE}sap-automation/` },
          ],
          followups: ['Özel projelerde fiyat nasıl belirleniyor?', 'Hazır uygulamalarınız neler?'],
        },
        {
          id: 'apps',
          patterns: ['uygulama', 'geobuddy', 'konum', 'mesafe', 'translate document', 'json export', 'sap scripting', 'excel activities', 'marketplace'],
          reply: 'monday.com ve UiPath Marketplace üzerinde **kullanıma hazır uygulamalarımız** bulunuyor:\n• **GeoBuddy (monday.com):** Adresleri koordinata çevirir, mesafe ve yolculuk süresi hesaplar.\n• **Translate Document (monday.com):** Belgeleri doğrudan panonuzdan çevirir.\n• **JSON Export (monday.com):** Pano veya tek bir öğeyi yapılandırılmış JSON olarak dışa aktarır.\n• **SAP Scripting & Otomo Excel Activities (UiPath):** Güvenilir SAP ve Excel robot aktiviteleri.',
          actions: [
            { label: 'Uygulamaları incele', href: IS_HOME ? '#products' : `${BASE}#products` },
            { label: 'GeoBuddy kılavuzu', href: '/monday-com-geobuddy-user-guide/' },
          ],
          followups: ['Hangi özel entegrasyonları geliştiriyorsunuz?', 'Destek ekibine nasıl ulaşırım?'],
        },
        {
          id: 'contact',
          patterns: ['iletisim', 'teklif', 'gorusme', 'randevu', 'eposta', 'mail', 'destek', 'ulas', 'sure', 'ne kadar surer', 'basla'],
          reply: 'Sürecimiz net ve şeffaf:\n• **Ücretsiz ön görüşme:** Mevcut sitenizi, hedeflerinizi veya otomatikleştirmek istediğiniz işi paylaşın — **1 iş günü** içinde dönüş yapıyoruz.\n• **Sabit teklif ve takvim:** Geliştirme başlamadan önce kapsam, sabit fiyat ve teslim tarihini netleştiriyoruz.\n• **Doğrudan e-posta:** `support@otomosolutions.com`',
          actions: [
            { label: 'Teklif formunu doldur (Smart Web)', contactTopic: 'Web', prefill: 'Merhaba, Akıllı Web Sitesi (Smart Web) projesi için ücretsiz görüşme ve teklif talep ediyorum.' },
            { label: 'E-posta gönder', href: 'mailto:support@otomosolutions.com' },
          ],
          followups: ['Akıllı Web Sitesi (Smart Web) nedir?', 'Ofisleriniz nerede?'],
        },
        {
          id: 'company',
          patterns: ['nerede', 'adres', 'ofis', 'avusturya', 'viyana', 'istanbul', 'maltepe', 'sirket', 'yasal', 'gizlilik', 'kvkk', 'gdpr', 'vergi', 'mehmet'],
          reply: '**Otomo Solutions** hem Avrupa hem Türkiye operasyonlarıyla hizmet verir:\n• **Avusturya Merkez (AB & Uluslararası):** Erdberger Lände 26/3/7, 1030 Viyana, Avusturya (UID: `ATU84069936`).\n• **Türkiye Ofisi:** Cevizli Mah. Zühal Cad. A Ticari Blok Apt. No:46/50, Maltepe / İstanbul.\n• Tüm gizlilik ve yasal detaylar Gizlilik sayfamızda yer alır.',
          actions: [
            { label: 'Gizlilik ve Yasal Bilgiler', href: `${BASE}privacy/` },
            { label: 'Destek Sayfası', href: `${BASE}support/` },
          ],
          followups: ['Teklif / görüşme nasıl alırım?', 'Akıllı Web Sitesi (Smart Web) nedir?'],
        },
      ],
      fallbackReply(query) {
        return `**"${query}"** hakkında sorduğun için teşekkürler! Canlı Otomo AI yanıtları \`otomosolutions.com\` üzerinde otomatik çalışır. İstersen bu soruyu tek tıkla ekibimize de iletebilirsin.`;
      },
      fallbackActions(query) {
        return [
          { label: 'Bu soruyu ekibimize gönder', contactTopic: 'Web', prefill: `Akıllı Konsol sorusu: ${query}` },
          { label: 'Smart Web detayları', href: `${BASE}web-design/` },
          { label: 'Otomo AI Studio’yu dene', href: 'https://ai.otomosolutions.com/', external: true },
        ];
      },
    },

    de: {
      consoleTitle: 'Otomo Smart Console',
      statusBadge: 'Otomo AI · Aktiv',
      statusLocal: 'Smart Web · Vorschau',
      searchAndAsk: 'Website durchsuchen oder Otomo fragen…',
      modalPlaceholder: 'Seiten sofort durchsuchen oder mit Enter Otomo AI fragen…',
      dockDefault: 'Website durchsuchen oder Otomo fragen…',
      askButton: 'Fragen',
      expandLabel: 'Konsole vergrößern',
      closeLabel: 'Konsole schließen',
      resetLabel: 'Neues Gespräch',
      navAsk: 'Fragen / Suche',
      welcome: 'Durchsuchen Sie diese Website in Echtzeit oder fragen Sie direkt **Otomo AI** zu **Smart Web**, **Preisen**, **Integrationen** oder einem **Angebot** — ganz ohne separates Chat-Symbol.',
      footHint: `Sofortsuche + Live Otomo AI · Überall öffnen mit ${SHORTCUT}`,
      matchesTitle: 'Direkt auf der Website',
      askRowPrefix: 'Otomo AI fragen:',
      askRowHint: 'Enter ↵',
      thinking: 'Antwort wird erstellt…',
      modeHybridBadge: 'Suche + KI',
      rateLimited: 'Zu viele Nachrichten in kurzer Zeit. Bitte warten Sie einen Moment oder nutzen Sie direkt das Kontaktformular.',
      sendToFormLabel: 'Ins Anfrageformular übernehmen',
      sectionPrompts: {
        ai: 'Website durchsuchen oder Otomo fragen…',
        process: 'Fragen, wie Otomo AI in 5 Minuten startet…',
        services: 'Fragen zu UiPath, monday.com oder SAP…',
        'web-design': 'Fragen zu Smart Web & Website-Relaunch…',
        products: 'GeoBuddy, Translate Document oder SAP Scripting suchen…',
        reviews: 'Fragen zu unseren Marketplace-Apps & Support…',
        faq: 'Noch eine offene Frage? Direkt stellen…',
        contact: 'Projekt kurz ins Kontaktformular übernehmen?',
      },
      chips: [
        { icon: 'spark', label: 'Was ist Smart Web?', prompt: 'Was ist Smart Web und was ist der Unterschied zu einer klassischen Website?' },
        { icon: 'tag', label: 'Otomo AI Preise', prompt: 'Welche Pläne und Preise gibt es für Otomo AI?' },
        { icon: 'layers', label: 'UiPath, SAP & monday.com', prompt: 'Welche individuellen Integrationen entwickeln Sie?' },
        { icon: 'send', label: 'Angebot anfragen', prompt: 'Wie kann ich ein Festpreisangebot oder Erstgespräch anfragen?' },
      ],
      index: [
        {
          title: 'Smart Web — KI-native Websites',
          desc: 'Moderne Websites & Relaunch mit integrierter KI-Such- und Gesprächskonsole.',
          tag: 'Leistung',
          href: IS_HOME ? '#web-design' : `${BASE}#web-design`,
          keywords: 'smart web webdesign relaunch website konsole ki modern seo digitales marketing werbung google ads',
        },
        {
          title: 'Smart Web — Umfang & Vergleich',
          desc: 'Klassische Broschüren-Website vs. Smart Web, Leistungen und Ablauf.',
          tag: 'Seite',
          href: `${BASE}web-design/`,
          keywords: 'webdesign details vergleich klassisch smart web umfang',
        },
        {
          title: 'Otomo AI — Assistenten erstellen',
          desc: 'In 5 Minuten einen KI-Assistenten aus Website und Dokumenten erstellen.',
          tag: 'Produkt',
          href: 'https://ai.otomosolutions.com/',
          external: true,
          keywords: 'otomo ai assistent chatbot sprache whatsapp test preise studio',
        },
        {
          title: 'So funktioniert Otomo AI (3 Schritte)',
          desc: 'Quellen hinzufügen, echte Fragen testen und live schalten.',
          tag: 'Bereich',
          href: IS_HOME ? '#process' : `${BASE}#process`,
          keywords: 'funktioniert schritte quellen testen einbinden ohne programmierung',
        },
        {
          title: 'UiPath-Automatisierung & Aktivitäten',
          desc: 'Wiederverwendbare Roboter-Aktivitäten, Excel- und SAP-Automatisierung.',
          tag: 'Seite',
          href: `${BASE}uipath-automation/`,
          keywords: 'uipath rpa roboter excel sap scripting automatisierung',
        },
        {
          title: 'monday.com-Integrationen & Apps',
          desc: 'Boards verbinden, GeoBuddy, Translate Document und JSON Export.',
          tag: 'Seite',
          href: `${BASE}monday-com-integrations/`,
          keywords: 'monday monday.com boards workflow geobuddy translate document json export',
        },
        {
          title: 'SAP-Automatisierung & Scripting',
          desc: 'Wiederkehrende Dateneingaben, Prüfungen und Berichtsexporte automatisieren.',
          tag: 'Seite',
          href: `${BASE}sap-automation/`,
          keywords: 'sap erp scripting gui automatisierung berichte',
        },
        {
          title: 'Direkt einsetzbare Apps',
          desc: 'GeoBuddy, Translate Document, JSON Export, SAP Scripting & Otomo Excel.',
          tag: 'Bereich',
          href: IS_HOME ? '#products' : `${BASE}#products`,
          keywords: 'apps marketplace geobuddy translate json export excel',
        },
        {
          title: 'Häufig gestellte Fragen (FAQ)',
          desc: 'Ohne Programmierung, Quellen, eigenständige Projekte und Preise.',
          tag: 'Bereich',
          href: IS_HOME ? '#faq' : `${BASE}#faq`,
          keywords: 'faq fragen preise programmierung quellen erstgespraech',
        },
        {
          title: 'Kontakt & kostenloses Erstgespräch',
          desc: 'Beschreiben Sie Ihr Vorhaben — Antwort innerhalb eines Werktags.',
          tag: 'Aktion',
          href: IS_HOME ? '#contact' : `${BASE}#contact`,
          topic: 'Web',
          keywords: 'kontakt angebot beratung email support formular',
        },
        {
          title: 'Support & Dokumentation',
          desc: 'Direkter technischer Support für Otomo AI und Marketplace-Apps.',
          tag: 'Seite',
          href: `${BASE}support/`,
          keywords: 'support hilfe anleitung email',
        },
        {
          title: 'Datenschutz & Impressum (Wien & Istanbul)',
          desc: 'DSGVO-Hinweise, UID ATU84069936, Hauptsitz Wien und Büro Istanbul.',
          tag: 'Seite',
          href: `${BASE}privacy/`,
          keywords: 'datenschutz dsgvo impressum wien oesterreich istanbul adresse uid',
        },
      ],
      kb: [
        {
          id: 'smart-web',
          patterns: ['smart web', 'webdesign', 'website', 'relaunch', 'konsole', 'klassisch', 'unterschied', 'broschuere', 'chat-symbol'],
          reply: '**Smart Web** macht aus einer passiven Firmenwebsite eine aktive, KI-native Plattform:\n• Statt eines separaten Chat-Buttons unten rechts ist die **Smart Console** direkt in das Design integriert (genau wie hier) — für **Sofortsuche** und **KI-Gespräche** in einem Feld.\n• Besucher fragen in ihrer Sprache, springen direkt zu passenden Bereichen oder senden sofort eine Angebots- oder Terminanfrage.\n• Klassische Navigation, schnelle Ladezeiten und technisches SEO bleiben vollständig erhalten.',
          actions: [
            { label: 'Smart Web Details ansehen', href: `${BASE}web-design/` },
            { label: 'Smart Web Angebot anfragen', contactTopic: 'Web', prefill: 'Ich interessiere mich für ein Smart Web (Website-Neubau / Relaunch) Angebot.' },
          ],
          followups: ['Welche Pläne und Preise gibt es für Otomo AI?', 'Wie läuft das Erstgespräch ab?'],
        },
        {
          id: 'pricing',
          patterns: ['preis', 'preise', 'kosten', 'plan', 'plaene', 'eur', 'euro', 'test', 'kostenlos', 'abo', 'starter', 'professional', 'agency'],
          reply: '**Otomo AI Pläne** starten mit **14 Tagen kostenlosem Test** (Währung automatisch in EUR / USD / TRY):\n• **Starter** — 29 €/Monat (290 €/Jahr) · 1 KI-Assistent, 1.000 Nachrichten/Monat.\n• **Professional** — 69 €/Monat (690 €/Jahr) · 3 Assistenten, 5.000 Nachrichten/Monat, 300 Sprachminuten/Monat, WhatsApp-Integration & ohne Branding.\n• **Agency** — 189 €/Monat (1.890 €/Jahr) · Mehrere Kunden-Workspaces & höhere Kontingente.\n\nFür **Smart Web & individuelle Integrationen** klären wir den Umfang im kostenlosen Erstgespräch und erstellen vorab ein **Festpreisangebot**.',
          actions: [
            { label: '14 Tage kostenlos testen', href: 'https://ai.otomosolutions.com/', external: true },
            { label: 'Festpreisangebot anfragen', contactTopic: 'Otomo AI', prefill: 'Ich möchte die Otomo AI Pläne bzw. ein individuelles Smart Web Paket besprechen.' },
          ],
          followups: ['Was ist Smart Web?', 'Brauche ich Programmierkenntnisse?'],
        },
        {
          id: 'otomo-ai',
          patterns: ['otomo ai', 'assistent', 'chatbot', 'sprache', 'whatsapp', '5 minuten', 'programmierung', 'dokument', 'pdf', 'quellen', 'funktioniert'],
          reply: 'Mit **Otomo AI** erstellen Sie in ca. **5 Minuten** ohne Programmierung einen eigenen KI-Assistenten:\n• **Quellen:** Website-URL sowie Preislisten, Leistungsübersichten oder PDFs hinzufügen.\n• **Kanäle:** Website-Konsole/Widget, WhatsApp-Integration und Echtzeit-Sprachgespräche.\n• **Nutzen:** Beantwortet Fragen rund um die Uhr in der Sprache Ihrer Besucher und nimmt Anfragen entgegen.',
          actions: [
            { label: 'Otomo AI Studio öffnen', href: 'https://ai.otomosolutions.com/', external: true },
            { label: 'Ablauf in 3 Schritten', href: IS_HOME ? '#process' : `${BASE}#process` },
          ],
          followups: ['Welche Pläne und Preise gibt es?', 'Was ist Smart Web?'],
        },
        {
          id: 'integrations',
          patterns: ['uipath', 'sap', 'monday', 'integration', 'automatisierung', 'rpa', 'workflow', 'excel', 'geobuddy', 'translate', 'json', 'board'],
          reply: 'Zusätzlich zu Otomo AI und Smart Web realisieren wir **eigenständige Integrations- und Automatisierungsprojekte**:\n• **UiPath:** Wiederverwendbare Aktivitäten, Excel-Workflows und stabile SAP-GUI-Automatisierung.\n• **monday.com:** Individuelle Board-Integrationen sowie Marketplace-Apps (**GeoBuddy**, **Translate Document**, **JSON Export**).\n• **SAP:** Automatisierung wiederkehrender Eingaben, Prüfungen und Berichtsexporte.',
          actions: [
            { label: 'UiPath-Automatisierung', href: `${BASE}uipath-automation/` },
            { label: 'monday.com-Integrationen', href: `${BASE}monday-com-integrations/` },
            { label: 'SAP-Automatisierung', href: `${BASE}sap-automation/` },
          ],
          followups: ['Wie berechnen Sie individuelle Projekte?', 'Welche fertigen Apps gibt es?'],
        },
        {
          id: 'apps',
          patterns: ['app', 'apps', 'geobuddy', 'adresse', 'fahrzeit', 'translate document', 'json export', 'sap scripting', 'excel activities'],
          reply: 'Unsere **sofort einsetzbaren Marketplace-Apps**:\n• **GeoBuddy (monday.com):** Adressen in Koordinaten umwandeln und Fahrzeiten berechnen.\n• **Translate Document (monday.com):** Dokumente direkt auf dem Board übersetzen.\n• **JSON Export (monday.com):** Boards oder einzelne Elemente als JSON exportieren.\n• **SAP Scripting & Otomo Excel Activities (UiPath):** Bewährte Aktivitäten für SAP GUI und Excel.',
          actions: [
            { label: 'Alle Apps ansehen', href: IS_HOME ? '#products' : `${BASE}#products` },
            { label: 'GeoBuddy Anleitung', href: '/monday-com-geobuddy-user-guide/' },
          ],
          followups: ['Welche individuellen Integrationen entwickeln Sie?', 'Wie erreiche ich den Support?'],
        },
        {
          id: 'contact',
          patterns: ['kontakt', 'angebot', 'erstgespraech', 'termin', 'email', 'support', 'dauer', 'wie lange', 'starten'],
          reply: 'So einfach starten wir:\n• **Kostenloses Erstgespräch:** Beschreiben Sie Ihre Website oder Ihren Prozess — wir antworten innerhalb eines **Werktags**.\n• **Festpreis & Zeitplan:** Umfang, Preis und Liefertermin stehen vor Projektbeginn fest.\n• **Direkte E-Mail:** `support@otomosolutions.com`',
          actions: [
            { label: 'Anfrageformular öffnen (Smart Web)', contactTopic: 'Web', prefill: 'Guten Tag, ich möchte ein kostenloses Erstgespräch für ein Smart Web Projekt vereinbaren.' },
            { label: 'E-Mail senden', href: 'mailto:support@otomosolutions.com' },
          ],
          followups: ['Was ist Smart Web?', 'Wo hat Otomo Solutions seinen Sitz?'],
        },
        {
          id: 'company',
          patterns: ['wo', 'sitz', 'adresse', 'wien', 'oesterreich', 'istanbul', 'tuerkei', 'impressum', 'datenschutz', 'dsgvo', 'uid', 'mehmet'],
          reply: '**Otomo Solutions** arbeitet mit Standorten in Österreich und der Türkei:\n• **Hauptsitz (EU & International):** Erdberger Lände 26/3/7, 1030 Wien, Österreich (UID: `ATU84069936`).\n• **Büro Türkei:** Cevizli Mah. Zühal Cad. A Ticari Blok Apt. No:46/50, Maltepe / İstanbul.\n• Vollständige DSGVO- und Impressumsangaben finden Sie auf unserer Datenschutzseite.',
          actions: [
            { label: 'Datenschutz & Impressum', href: `${BASE}privacy/` },
            { label: 'Support-Seite', href: `${BASE}support/` },
          ],
          followups: ['Wie frage ich ein Angebot an?', 'Was ist Smart Web?'],
        },
      ],
      fallbackReply(query) {
        return `Danke für Ihre Frage zu **„${query}“**! Live-Antworten von Otomo AI laufen automatisch auf \`otomosolutions.com\`. Sie können Ihre Frage auch direkt an unser Team senden.`;
      },
      fallbackActions(query) {
        return [
          { label: 'Frage direkt an unser Team senden', contactTopic: 'Web', prefill: `Frage aus der Smart Console: ${query}` },
          { label: 'Smart Web ansehen', href: `${BASE}web-design/` },
          { label: 'Otomo AI Studio testen', href: 'https://ai.otomosolutions.com/', external: true },
        ];
      },
    },
  };

  const T = I18N[LANG];

  const ICONS = {
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M19 3v4m2-2h-4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    tag: '<path d="M12 2H6a2 2 0 0 0-2 2v6l8.6 8.6a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8L12 2Z"/><circle cx="8.5" cy="8.5" r="1.2"/>',
    layers: '<path d="m3 8 9-4 9 4-9 4-9-4Z"/><path d="m3 12 9 4 9-4"/><path d="m3 16 9 4 9-4"/>',
    send: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    expand: '<path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    external: '<path d="M7 17 17 7M8 7h9v9"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  };

  function makeSvg(name, cls) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    if (cls) svg.setAttribute('class', cls);
    svg.innerHTML = ICONS[name] || ICONS.arrow;
    return svg;
  }

  // Safely render **bold**, `code`, and newline/bullet lines using DOM nodes only.
  function renderRichText(container, text) {
    container.textContent = '';
    const lines = String(text || '').split('\n');
    let listEl = null;

    function appendInline(parent, str) {
      const tokenRe = /(\*\*[^*]+\*\*|`[^`]+`)/g;
      let lastIndex = 0;
      let match;
      while ((match = tokenRe.exec(str)) !== null) {
        if (match.index > lastIndex) {
          parent.appendChild(document.createTextNode(str.slice(lastIndex, match.index)));
        }
        const tok = match[0];
        if (tok.startsWith('**')) {
          const strong = document.createElement('strong');
          strong.textContent = tok.slice(2, -2);
          parent.appendChild(strong);
        } else if (tok.startsWith('`')) {
          const code = document.createElement('code');
          code.textContent = tok.slice(1, -1);
          parent.appendChild(code);
        }
        lastIndex = tokenRe.lastIndex;
      }
      if (lastIndex < str.length) {
        parent.appendChild(document.createTextNode(str.slice(lastIndex)));
      }
    }

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        listEl = null;
        continue;
      }
      if (line.startsWith('• ') || line.startsWith('- ')) {
        if (!listEl) {
          listEl = document.createElement('ul');
          listEl.className = 'sc-reply-list';
          container.appendChild(listEl);
        }
        const li = document.createElement('li');
        appendInline(li, line.slice(2));
        listEl.appendChild(li);
      } else {
        listEl = null;
        const p = document.createElement('p');
        appendInline(p, line);
        container.appendChild(p);
      }
    }
  }

  function searchSite(query) {
    const q = normalize(query);
    if (q.length < 2) return [];
    const tokens = q.split(' ').filter(Boolean);
    const scored = [];
    for (const item of T.index) {
      const hayTitle = normalize(item.title);
      const hayDesc = normalize(item.desc);
      const hayKeys = normalize(item.keywords);
      let score = 0;
      if (hayTitle.includes(q)) score += 12;
      if (hayKeys.includes(q)) score += 8;
      if (hayDesc.includes(q)) score += 5;
      for (const tok of tokens) {
        if (tok.length < 2) continue;
        if (hayTitle.includes(tok)) score += 5;
        else if (hayKeys.includes(tok)) score += 4;
        else if (hayDesc.includes(tok)) score += 2;
      }
      if (score > 0) scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map((s) => s.item);
  }

  function matchKbEntry(text) {
    const q = normalize(text);
    let best = null;
    let bestScore = 0;
    for (const entry of T.kb) {
      let score = 0;
      for (const pat of entry.patterns) {
        const p = normalize(pat);
        if (!p) continue;
        if (q.includes(p)) {
          score += p.includes(' ') ? 8 : 4;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    }
    return bestScore >= 4 ? best : null;
  }

  function resolveLocalAnswer(query) {
    const best = matchKbEntry(query);
    if (best) {
      return {
        text: best.reply,
        actions: best.actions || [],
        followups: best.followups || [],
      };
    }
    return {
      text: T.fallbackReply(query),
      actions: T.fallbackActions(query),
      followups: T.chips.slice(0, 2).map((c) => c.prompt),
    };
  }

  // Infer helpful 1-click site navigation / quote actions to accompany live Otomo AI answers.
  function inferContextualActions(query, replyText) {
    const match = matchKbEntry(`${query} ${replyText}`);
    if (match && match.actions && match.actions.length > 0) {
      return match.actions.slice(0, 2);
    }
    return [
      {
        label: T.sendToFormLabel,
        contactTopic: 'Web',
        prefill: query,
      },
    ];
  }

  // Headless Otomo AI iframe bridge controller
  const bridge = {
    configured: OTOMO_KEY.indexOf('otm_') === 0,
    frame: null,
    connected: false,
    enabled: false,
    failed: false,
    conversationId: undefined,
    reqSeq: 0,
    active: null, // { id, query, msg, timeoutId, hadDelta }
    pendingSend: null, // { id, query, msg } queued while iframe connects
  };

  function postToBridge(payload) {
    if (!bridge.frame || !bridge.frame.contentWindow) return false;
    bridge.frame.contentWindow.postMessage(
      Object.assign({ source: BRIDGE_SOURCE }, payload),
      OTOMO_ORIGIN
    );
    return true;
  }

  function mountBridge() {
    if (!bridge.configured || bridge.frame) return;
    const frame = document.createElement('iframe');
    frame.src = `${OTOMO_ORIGIN}/embed?key=${encodeURIComponent(OTOMO_KEY)}&mode=bridge`;
    frame.title = 'Otomo AI Bridge';
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.position = 'fixed';
    frame.style.width = '0';
    frame.style.height = '0';
    frame.style.border = '0';
    frame.style.opacity = '0';
    frame.style.pointerEvents = 'none';
    frame.style.visibility = 'hidden';

    frame.addEventListener('load', () => {
      if (!bridge.connected) {
        window.setTimeout(() => {
          if (!bridge.connected) postToBridge({ type: 'init' });
        }, 180);
      }
    });

    bridge.frame = frame;
    document.body.appendChild(frame);
  }

  // Shared conversation state synced across Hero Console & Command Modal.
  const state = {
    messages: [],
    streaming: false,
    liveConnected: false,
    modalOpen: false,
    lastFocused: null,
    activeSection: IS_HOME ? 'ai' : 'web-design',
    streamTimer: null,
    listeners: new Set(),
  };

  function emit() {
    state.listeners.forEach((fn) => fn());
  }

  function navigateAction(action, closeModalAfter) {
    if (closeModalAfter && state.modalOpen) closeModal();
    if (action.contactTopic || action.prefill) {
      const contactForm = document.getElementById('contact-form');
      if (contactForm) {
        if (action.contactTopic && contactForm.elements.interest) {
          contactForm.elements.interest.value = action.contactTopic;
        }
        if (action.prefill && contactForm.elements.message) {
          contactForm.elements.message.value = action.prefill;
        }
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.setTimeout(() => {
            if (contactForm.elements.name) contactForm.elements.name.focus({ preventScroll: true });
          }, 420);
        }
        return;
      }
      const url = `${BASE}?topic=${encodeURIComponent(action.contactTopic || 'Web')}#contact`;
      window.location.href = url;
      return;
    }
    if (action.href) {
      if (action.external) {
        window.open(action.href, '_blank', 'noopener,noreferrer');
      } else if (action.href.startsWith('#')) {
        const target = document.querySelector(action.href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.classList.remove('sc-flash');
          void target.offsetWidth;
          target.classList.add('sc-flash');
          window.setTimeout(() => target.classList.remove('sc-flash'), 1400);
          return;
        }
        window.location.hash = action.href;
      } else {
        window.location.href = action.href;
      }
    }
  }

  function stopLocalStream() {
    if (state.streamTimer) {
      window.clearTimeout(state.streamTimer);
      state.streamTimer = null;
    }
  }

  function abortBridgeRequest() {
    if (bridge.active) {
      window.clearTimeout(bridge.active.timeoutId);
      const id = bridge.active.id;
      bridge.active = null;
      if (bridge.connected) postToBridge({ type: 'abort', requestId: id });
    }
    bridge.pendingSend = null;
  }

  function stopStreaming() {
    stopLocalStream();
    abortBridgeRequest();
    state.streaming = false;
  }

  function resetConversation() {
    stopStreaming();
    bridge.conversationId = undefined;
    if (bridge.connected) postToBridge({ type: 'reset_session' });
    state.messages = [];
    emit();
  }

  function streamLocalAnswer(query, assistantMsg) {
    stopLocalStream();
    const answer = resolveLocalAnswer(query);
    assistantMsg.text = '';
    assistantMsg.actions = [];
    assistantMsg.followups = [];
    assistantMsg.choices = [];
    assistantMsg.streaming = true;
    state.streaming = true;
    emit();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      assistantMsg.text = answer.text;
      assistantMsg.actions = answer.actions;
      assistantMsg.followups = answer.followups;
      assistantMsg.streaming = false;
      state.streaming = false;
      emit();
      return;
    }

    const words = answer.text.split(/(\s+)/);
    let idx = 0;
    function tick() {
      const step = idx < 6 ? 2 : 4;
      idx = Math.min(words.length, idx + step);
      assistantMsg.text = words.slice(0, idx).join('');
      if (idx >= words.length) {
        assistantMsg.streaming = false;
        assistantMsg.actions = answer.actions;
        assistantMsg.followups = answer.followups;
        state.streaming = false;
        state.streamTimer = null;
        emit();
        return;
      }
      emit();
      state.streamTimer = window.setTimeout(tick, 22);
    }
    state.streamTimer = window.setTimeout(tick, 90);
  }

  function dispatchBridgeSend(req) {
    bridge.pendingSend = null;
    const timeoutId = window.setTimeout(() => {
      if (!bridge.active || bridge.active.id !== req.id) return;
      const hadDelta = bridge.active.hadDelta;
      abortBridgeRequest();
      if (!hadDelta) {
        bridge.failed = true;
        state.liveConnected = false;
        streamLocalAnswer(req.query, req.msg);
      } else {
        req.msg.streaming = false;
        state.streaming = false;
        emit();
      }
    }, 18000);

    bridge.active = {
      id: req.id,
      query: req.query,
      msg: req.msg,
      timeoutId,
      hadDelta: false,
      rawStreamed: '',
    };

    postToBridge({
      type: 'send',
      requestId: req.id,
      content: req.query,
      ...(bridge.conversationId ? { conversationId: bridge.conversationId } : {}),
    });
  }

  window.addEventListener('message', (event) => {
    if (
      !bridge.frame ||
      event.origin !== OTOMO_ORIGIN ||
      event.source !== bridge.frame.contentWindow ||
      !event.data ||
      event.data.source !== BRIDGE_SOURCE
    ) {
      return;
    }

    const data = event.data;
    if (data.type === 'ready') {
      bridge.enabled = Boolean(data.enabled);
      postToBridge({ type: 'init' });
      return;
    }

    if (data.type === 'connected') {
      bridge.connected = true;
      bridge.enabled = Boolean(data.enabled);
      state.liveConnected = bridge.enabled && !bridge.failed;
      emit();
      if (bridge.pendingSend) {
        const queued = bridge.pendingSend;
        if (bridge.enabled) {
          dispatchBridgeSend(queued);
        } else {
          bridge.pendingSend = null;
          bridge.failed = true;
          state.liveConnected = false;
          streamLocalAnswer(queued.query, queued.msg);
        }
      }
      return;
    }

    const active = bridge.active;
    if (!active || data.requestId !== active.id) return;

    if (data.type === 'delta' && typeof data.text === 'string') {
      active.hadDelta = true;
      active.rawStreamed += data.text;
      active.msg.text = stripPartialChoicesMark(active.rawStreamed);
      emit();
      return;
    }

    if (data.type === 'reset') {
      active.rawStreamed = '';
      active.msg.text = '';
      emit();
      return;
    }

    if (data.type === 'done') {
      window.clearTimeout(active.timeoutId);
      bridge.active = null;
      if (data.conversationId) bridge.conversationId = data.conversationId;
      const parsed = splitOtomoChoices(data.content || active.rawStreamed);
      active.msg.text = parsed.text;
      active.msg.choices = parsed.choices;
      active.msg.actions = inferContextualActions(active.query, parsed.text);
      active.msg.followups = [];
      active.msg.streaming = false;
      state.streaming = false;
      emit();
      return;
    }

    if (data.type === 'error') {
      window.clearTimeout(active.timeoutId);
      bridge.active = null;

      if (data.code === 'rate_limited') {
        active.msg.text = T.rateLimited;
        active.msg.actions = [
          { label: T.sendToFormLabel, contactTopic: 'Web', prefill: active.query },
        ];
        active.msg.streaming = false;
        state.streaming = false;
        emit();
        return;
      }

      // Origin not allowed (e.g. localhost preview), disabled agent, or transient failure:
      // seamlessly fall back to local site KB so visitors always get an instant useful answer.
      if (data.code === 'forbidden' || data.code === 'disabled') {
        bridge.failed = true;
        state.liveConnected = false;
      }
      if (!active.hadDelta) {
        streamLocalAnswer(active.query, active.msg);
      } else {
        active.msg.streaming = false;
        state.streaming = false;
        emit();
      }
    }
  });

  function askQuestion(rawQuery) {
    const query = String(rawQuery || '').trim();
    if (!query) return;
    stopStreaming();

    state.messages.push({ role: 'user', text: query });
    const assistantMsg = {
      role: 'assistant',
      text: '',
      actions: [],
      followups: [],
      choices: [],
      streaming: true,
    };
    state.messages.push(assistantMsg);
    state.streaming = true;
    emit();

    if (bridge.configured && !bridge.failed) {
      mountBridge();
      const reqId = `sc-${Date.now()}-${++bridge.reqSeq}`;
      const req = { id: reqId, query, msg: assistantMsg };

      if (bridge.connected && bridge.enabled) {
        dispatchBridgeSend(req);
        return;
      }

      if (bridge.connected && !bridge.enabled) {
        bridge.failed = true;
        state.liveConnected = false;
        streamLocalAnswer(query, assistantMsg);
        return;
      }

      // Wait briefly for the hidden iframe handshake to finish, otherwise fall back cleanly.
      bridge.pendingSend = req;
      window.setTimeout(() => {
        if (!bridge.pendingSend || bridge.pendingSend.id !== reqId) return;
        bridge.pendingSend = null;
        bridge.failed = true;
        state.liveConnected = false;
        streamLocalAnswer(query, assistantMsg);
      }, 3500);
      return;
    }

    streamLocalAnswer(query, assistantMsg);
  }

  // Build reusable interactive console view (used in both Hero and Modal)
  function createConsoleView(mode) {
    const isModal = mode === 'modal';
    const root = document.createElement('div');
    root.className = isModal ? 'sc-shell sc-shell-modal' : 'sc-shell sc-shell-hero';

    // Header
    const head = document.createElement('div');
    head.className = 'sc-head';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'sc-title-wrap';
    const logo = document.createElement('img');
    logo.src = '/assets/favicon.svg?v=3';
    logo.alt = '';
    logo.width = 24;
    logo.height = 24;
    logo.className = 'sc-mark';
    const titleText = document.createElement('div');
    titleText.className = 'sc-title-text';
    const strong = document.createElement('strong');
    strong.textContent = T.consoleTitle;
    const badge = document.createElement('span');
    badge.className = 'sc-status';
    const dot = document.createElement('i');
    dot.setAttribute('aria-hidden', 'true');
    const statusText = document.createElement('span');
    statusText.textContent = bridge.configured ? T.statusBadge : T.statusLocal;
    badge.append(dot, statusText);
    titleText.append(strong, badge);
    titleWrap.append(logo, titleText);

    const headTools = document.createElement('div');
    headTools.className = 'sc-head-tools';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'sc-icon-btn';
    resetBtn.setAttribute('aria-label', T.resetLabel);
    resetBtn.title = T.resetLabel;
    resetBtn.hidden = true;
    resetBtn.appendChild(makeSvg('reset'));
    resetBtn.addEventListener('click', () => {
      resetConversation();
      input.focus();
    });
    headTools.appendChild(resetBtn);

    if (isModal) {
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'sc-icon-btn';
      closeBtn.setAttribute('aria-label', T.closeLabel);
      closeBtn.title = `${T.closeLabel} (Esc)`;
      closeBtn.appendChild(makeSvg('close'));
      closeBtn.addEventListener('click', closeModal);
      headTools.appendChild(closeBtn);
    } else {
      const expandBtn = document.createElement('button');
      expandBtn.type = 'button';
      expandBtn.className = 'sc-kbd-btn';
      expandBtn.setAttribute('aria-label', T.expandLabel);
      expandBtn.title = `${T.expandLabel} (${SHORTCUT})`;
      const kbd = document.createElement('kbd');
      kbd.textContent = SHORTCUT;
      expandBtn.append(makeSvg('expand'), kbd);
      expandBtn.addEventListener('click', () => openModal());
      headTools.appendChild(expandBtn);
    }

    head.append(titleWrap, headTools);

    // Stage (welcome + thread)
    const stage = document.createElement('div');
    stage.className = 'sc-stage';
    stage.setAttribute('aria-live', 'polite');

    const welcomeWrap = document.createElement('div');
    welcomeWrap.className = 'sc-welcome';

    if (!isModal) {
      const signal = document.createElement('img');
      signal.src = '/assets/signal.svg';
      signal.alt = '';
      signal.width = 600;
      signal.height = 140;
      signal.className = 'sc-signal';
      welcomeWrap.appendChild(signal);
    }

    const greetingRow = document.createElement('div');
    greetingRow.className = 'sc-msg sc-msg-ai sc-greeting';
    const gAvatar = document.createElement('img');
    gAvatar.src = '/assets/favicon.svg?v=3';
    gAvatar.alt = 'Otomo AI';
    gAvatar.width = 28;
    gAvatar.height = 28;
    const gBubble = document.createElement('div');
    gBubble.className = 'sc-bubble';
    renderRichText(gBubble, T.welcome);
    greetingRow.append(gAvatar, gBubble);
    welcomeWrap.appendChild(greetingRow);

    const chipGrid = document.createElement('div');
    chipGrid.className = 'sc-chips';
    T.chips.forEach((chip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sc-chip';
      btn.append(makeSvg(chip.icon), Object.assign(document.createElement('span'), { textContent: chip.label }));
      btn.addEventListener('click', () => {
        input.value = '';
        clearMatches();
        askQuestion(chip.prompt);
      });
      chipGrid.appendChild(btn);
    });
    welcomeWrap.appendChild(chipGrid);

    const thread = document.createElement('div');
    thread.className = 'sc-thread';
    thread.hidden = true;

    stage.append(welcomeWrap, thread);

    // Hybrid Search Matches Panel (floats above input, zero layout shift)
    const matchesBox = document.createElement('div');
    matchesBox.className = 'sc-matches';
    matchesBox.hidden = true;
    matchesBox.setAttribute('role', 'listbox');

    let currentMatches = [];
    let selectedMatchIdx = -1;

    function clearMatches() {
      currentMatches = [];
      selectedMatchIdx = -1;
      matchesBox.hidden = true;
      matchesBox.textContent = '';
    }

    function updateMatchHighlight() {
      const opts = matchesBox.querySelectorAll('.sc-match-row');
      opts.forEach((el, idx) => {
        el.classList.toggle('is-active', idx === selectedMatchIdx);
        el.setAttribute('aria-selected', String(idx === selectedMatchIdx));
      });
    }

    function renderMatches(val) {
      const trimmed = val.trim();
      if (trimmed.length < 2) {
        clearMatches();
        return;
      }
      const hits = searchSite(trimmed);
      currentMatches = hits;
      selectedMatchIdx = -1;
      matchesBox.textContent = '';

      if (hits.length > 0) {
        const label = document.createElement('div');
        label.className = 'sc-matches-label';
        label.textContent = T.matchesTitle;
        matchesBox.appendChild(label);

        hits.forEach((hit) => {
          const row = document.createElement('button');
          row.type = 'button';
          row.className = 'sc-match-row';
          row.setAttribute('role', 'option');
          row.setAttribute('aria-selected', 'false');

          const main = document.createElement('span');
          main.className = 'sc-match-main';
          const mt = document.createElement('strong');
          mt.textContent = hit.title;
          const md = document.createElement('small');
          md.textContent = hit.desc;
          main.append(mt, md);

          const meta = document.createElement('span');
          meta.className = 'sc-match-meta';
          const tag = document.createElement('em');
          tag.textContent = hit.tag;
          meta.append(tag, makeSvg(hit.external ? 'external' : 'arrow'));

          row.append(main, meta);
          row.addEventListener('click', () => {
            input.value = '';
            clearMatches();
            navigateAction({ href: hit.href, external: hit.external, contactTopic: hit.topic }, isModal);
          });
          matchesBox.appendChild(row);
        });
      }

      // Always show direct "Ask Otomo AI: <query>" row at bottom of matches
      const askRow = document.createElement('button');
      askRow.type = 'button';
      askRow.className = 'sc-match-row sc-match-ask';
      askRow.setAttribute('role', 'option');
      askRow.setAttribute('aria-selected', 'false');
      const askMain = document.createElement('span');
      askMain.className = 'sc-match-ask-main';
      askMain.append(makeSvg('spark'));
      const askSpan = document.createElement('span');
      askSpan.textContent = `${T.askRowPrefix} “${trimmed}”`;
      askMain.appendChild(askSpan);
      const askHint = document.createElement('kbd');
      askHint.textContent = T.askRowHint;
      askRow.append(askMain, askHint);
      askRow.addEventListener('click', () => {
        const q = input.value.trim();
        input.value = '';
        clearMatches();
        askQuestion(q);
      });
      matchesBox.appendChild(askRow);
      matchesBox.hidden = false;
    }

    // Input form
    const form = document.createElement('form');
    form.className = 'sc-form';
    form.setAttribute('role', 'search');

    const inputWrap = document.createElement('div');
    inputWrap.className = 'sc-input-wrap';
    inputWrap.appendChild(makeSvg('search', 'sc-input-icon'));

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'sc-input';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.placeholder = isModal ? T.modalPlaceholder : T.searchAndAsk;
    input.setAttribute('aria-label', T.searchAndAsk);

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'sc-submit';
    submitBtn.setAttribute('aria-label', T.askButton);
    submitBtn.append(Object.assign(document.createElement('span'), { textContent: T.askButton }), makeSvg('send'));

    inputWrap.append(input, submitBtn);
    form.append(matchesBox, inputWrap);

    input.addEventListener('input', () => renderMatches(input.value));
    input.addEventListener('keydown', (e) => {
      if (matchesBox.hidden) return;
      const total = currentMatches.length + 1; // +1 for Ask AI row
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedMatchIdx = (selectedMatchIdx + 1) % total;
        updateMatchHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedMatchIdx = (selectedMatchIdx - 1 + total) % total;
        updateMatchHighlight();
      } else if (e.key === 'Escape') {
        if (input.value) {
          e.preventDefault();
          e.stopPropagation();
          input.value = '';
          clearMatches();
        }
      } else if (e.key === 'Enter' && selectedMatchIdx >= 0) {
        e.preventDefault();
        const rows = matchesBox.querySelectorAll('.sc-match-row');
        if (rows[selectedMatchIdx]) rows[selectedMatchIdx].click();
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = '';
      clearMatches();
      askQuestion(q);
    });

    // Subtle footer hint
    const foot = document.createElement('div');
    foot.className = 'sc-foot';
    const footSpan = document.createElement('span');
    footSpan.textContent = T.footHint;
    const modeTag = document.createElement('span');
    modeTag.className = 'sc-foot-badge';
    modeTag.textContent = T.modeHybridBadge;
    foot.append(footSpan, modeTag);

    root.append(head, stage, form, foot);

    function syncRender() {
      const hasMsgs = state.messages.length > 0;
      welcomeWrap.hidden = hasMsgs;
      thread.hidden = !hasMsgs;
      resetBtn.hidden = !hasMsgs;
      statusText.textContent =
        bridge.configured && !bridge.failed ? T.statusBadge : T.statusLocal;

      if (!hasMsgs) {
        thread.textContent = '';
        return;
      }

      thread.textContent = '';
      state.messages.forEach((msg, index) => {
        const isLast = index === state.messages.length - 1;
        if (msg.role === 'user') {
          const row = document.createElement('div');
          row.className = 'sc-msg sc-msg-user';
          const b = document.createElement('div');
          b.className = 'sc-bubble';
          b.textContent = msg.text;
          row.appendChild(b);
          thread.appendChild(row);
        } else {
          const row = document.createElement('div');
          row.className = 'sc-msg sc-msg-ai';
          const av = document.createElement('img');
          av.src = '/assets/favicon.svg?v=3';
          av.alt = 'Otomo AI';
          av.width = 28;
          av.height = 28;

          const body = document.createElement('div');
          body.className = 'sc-ai-body';

          const b = document.createElement('div');
          b.className = 'sc-bubble' + (msg.streaming ? ' is-streaming' : '');
          if (!msg.text && msg.streaming) {
            b.textContent = T.thinking;
          } else {
            renderRichText(b, msg.text);
          }
          body.appendChild(b);

          // Native Otomo AI clickable slot/reply choices ([[choices]])
          if (!msg.streaming && msg.choices && msg.choices.length > 0) {
            const cRow = document.createElement('div');
            cRow.className = 'sc-followups';
            msg.choices.forEach((choice) => {
              const cb = document.createElement('button');
              cb.type = 'button';
              cb.className = 'sc-action-btn';
              cb.textContent = choice.label;
              cb.disabled = state.streaming;
              cb.addEventListener('click', () => askQuestion(choice.send));
              cRow.appendChild(cb);
            });
            body.appendChild(cRow);
          }

          if (!msg.streaming && msg.actions && msg.actions.length > 0) {
            const actRow = document.createElement('div');
            actRow.className = 'sc-actions';
            msg.actions.forEach((act) => {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'sc-action-btn' + (act.contactTopic ? ' is-accent' : '');
              btn.append(
                Object.assign(document.createElement('span'), { textContent: act.label }),
                makeSvg(act.external ? 'external' : 'arrow')
              );
              btn.addEventListener('click', () => navigateAction(act, isModal));
              actRow.appendChild(btn);
            });
            body.appendChild(actRow);
          }

          if (isLast && !msg.streaming && msg.followups && msg.followups.length > 0) {
            const fRow = document.createElement('div');
            fRow.className = 'sc-followups';
            msg.followups.forEach((fq) => {
              const fb = document.createElement('button');
              fb.type = 'button';
              fb.className = 'sc-followup-chip';
              fb.textContent = fq;
              fb.addEventListener('click', () => askQuestion(fq));
              fRow.appendChild(fb);
            });
            body.appendChild(fRow);
          }

          row.append(av, body);
          thread.appendChild(row);
        }
      });

      stage.scrollTop = stage.scrollHeight;
    }

    state.listeners.add(syncRender);
    syncRender();

    return { root, input, clearMatches };
  }

  // 1. Mount Hero Console if slot exists
  const heroSlot = document.querySelector('[data-smart-console="hero"]');
  if (heroSlot) {
    heroSlot.textContent = '';
    const heroView = createConsoleView('hero');
    heroSlot.appendChild(heroView.root);
  }

  // 2. Mount Command Palette Modal
  const modalBackdrop = document.createElement('div');
  modalBackdrop.className = 'sc-modal-backdrop';
  modalBackdrop.hidden = true;
  modalBackdrop.setAttribute('role', 'dialog');
  modalBackdrop.setAttribute('aria-modal', 'true');
  modalBackdrop.setAttribute('aria-label', T.consoleTitle);

  const modalView = createConsoleView('modal');
  modalBackdrop.appendChild(modalView.root);
  document.body.appendChild(modalBackdrop);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  function openModal(initialPrompt) {
    if (!state.modalOpen) {
      state.lastFocused = document.activeElement;
      state.modalOpen = true;
      modalBackdrop.hidden = false;
      requestAnimationFrame(() => modalBackdrop.classList.add('is-open'));
      document.documentElement.classList.add('sc-lock');
    }
    if (initialPrompt) {
      modalView.clearMatches();
      modalView.input.value = '';
      askQuestion(initialPrompt);
    }
    window.setTimeout(() => modalView.input.focus(), 60);
  }

  function closeModal() {
    if (!state.modalOpen) return;
    state.modalOpen = false;
    modalBackdrop.classList.remove('is-open');
    document.documentElement.classList.remove('sc-lock');
    window.setTimeout(() => {
      if (!state.modalOpen) modalBackdrop.hidden = true;
    }, 180);
    if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
      state.lastFocused.focus();
    }
  }

  // 3. Mount Floating Bottom-Center Smart Dock (replaces bottom-right bubble!)
  const dock = document.createElement('div');
  dock.className = 'sc-dock';
  dock.setAttribute('role', 'region');
  dock.setAttribute('aria-label', T.consoleTitle);

  const dockBtn = document.createElement('button');
  dockBtn.type = 'button';
  dockBtn.className = 'sc-dock-btn';

  const dockLogoWrap = document.createElement('span');
  dockLogoWrap.className = 'sc-dock-logo';
  const dockImg = document.createElement('img');
  dockImg.src = '/assets/favicon.svg?v=3';
  dockImg.alt = '';
  dockImg.width = 24;
  dockImg.height = 24;
  const dockDot = document.createElement('i');
  dockDot.setAttribute('aria-hidden', 'true');
  dockLogoWrap.append(dockImg, dockDot);

  const dockText = document.createElement('span');
  dockText.className = 'sc-dock-text';
  dockText.textContent = T.dockDefault;

  const dockRight = document.createElement('span');
  dockRight.className = 'sc-dock-right';
  const dockKbd = document.createElement('kbd');
  dockKbd.textContent = SHORTCUT;
  const dockArrow = document.createElement('span');
  dockArrow.className = 'sc-dock-go';
  dockArrow.appendChild(makeSvg('spark'));
  dockRight.append(dockKbd, dockArrow);

  dockBtn.append(dockLogoWrap, dockText, dockRight);
  dockBtn.addEventListener('click', () => openModal());
  dock.appendChild(dockBtn);
  document.body.appendChild(dock);

  function updateDockVisibility() {
    if (state.modalOpen) {
      dock.classList.remove('is-visible');
      return;
    }
    if (!heroSlot) {
      dock.classList.add('is-visible');
      return;
    }
    const rect = heroSlot.getBoundingClientRect();
    const heroVisible = rect.bottom > 110 && rect.top < window.innerHeight;
    dock.classList.toggle('is-visible', !heroVisible);
  }

  let scrollTick = false;
  window.addEventListener('scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      scrollTick = false;
      updateDockVisibility();
    });
  }, { passive: true });
  window.addEventListener('resize', updateDockVisibility, { passive: true });
  updateDockVisibility();

  // Section-aware context observer for the floating bottom dock
  if (IS_HOME && 'IntersectionObserver' in window) {
    const tracked = ['ai', 'process', 'services', 'web-design', 'products', 'reviews', 'faq', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      let topMost = null;
      for (const entry of entries) {
        if (entry.isIntersecting) {
          if (!topMost || entry.intersectionRatio > topMost.intersectionRatio) {
            topMost = entry;
          }
        }
      }
      if (topMost && topMost.target.id) {
        state.activeSection = topMost.target.id;
        const prompt = T.sectionPrompts[state.activeSection] || T.dockDefault;
        if (dockText.textContent !== prompt) {
          dockText.textContent = prompt;
        }
      }
    }, { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] });

    tracked.forEach((sec) => observer.observe(sec));
  }

  // 4. Wire Nav Bar Trigger & Any [data-smart-prompt] / [data-smart-open] Buttons
  document.querySelectorAll('[data-smart-open]').forEach((btn) => {
    const kbd = btn.querySelector('kbd');
    if (kbd) kbd.textContent = SHORTCUT;
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  document.querySelectorAll('[data-smart-prompt]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const prompt = btn.getAttribute('data-smart-prompt') || '';
      openModal(prompt);
    });
  });

  // 5. Global Keyboard Shortcuts (Cmd+K / Ctrl+K, Escape)
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.modalOpen) closeModal();
      else openModal();
      return;
    }
    if (e.key === 'Escape' && state.modalOpen) {
      e.preventDefault();
      closeModal();
    }
  });

  // Warm up headless Otomo AI bridge after page settles so the first question streams immediately.
  if (bridge.configured) {
    const warmup = () => mountBridge();
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(warmup, { timeout: 1500 });
    } else {
      window.setTimeout(warmup, 600);
    }
  }

  window.OtomoSmartConsole = {
    open: openModal,
    close: closeModal,
    ask: (q) => openModal(q),
    reset: resetConversation,
    isLive: () => bridge.connected && bridge.enabled && !bridge.failed,
  };
})();
