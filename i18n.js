// Otomo Solutions — browser-language localisation (loader)
// tr-* -> Turkish, de-* -> German, everything else -> English (source).
// Only the needed language file (i18n-tr.js / i18n-de.js) is downloaded.
(function () {
  let saved = null;
  try { saved = localStorage.getItem('otomo-lang'); } catch (e) { /* private mode */ }
  const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
  let lang = 'en';
  if (['en', 'tr', 'de'].includes(saved)) {
    lang = saved;
  } else {
    for (const l of langs) {
      const p = String(l).toLowerCase().split('-')[0];
      if (p === 'tr') { lang = 'tr'; break; }
      if (p === 'de') { lang = 'de'; break; }
      if (p === 'en') break;
    }
  }
  window.OTOMO_LANG = lang;
  window.OTOMO_DYNAMIC = {};
  if (lang === 'en') return;
  document.documentElement.lang = lang;

  window.__applyI18n = function (data) {
    if (!data) return;
    Object.assign(window.OTOMO_DYNAMIC, data.dynamic || {});
    const dict = data.dict || {};
    document.title = dict[document.title] || document.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && data.meta) meta.content = data.meta;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || ['SCRIPT', 'STYLE'].includes(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const key = node.nodeValue.trim();
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        node.nodeValue = node.nodeValue.replace(key, dict[key]);
      }
    });
    const ph = data.placeholders || {};
    document.querySelectorAll('[placeholder]').forEach(el => {
      if (ph[el.placeholder]) el.placeholder = ph[el.placeholder];
    });
  };

  const s = document.createElement('script');
  s.src = 'i18n-' + lang + '.js?v=1';
  s.async = false;
  document.head.appendChild(s);
})();
