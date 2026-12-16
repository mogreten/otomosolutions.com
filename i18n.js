// English lives in the HTML. Fetch other languages only when requested.
(() => {
  const switcher = document.querySelector('.lang-switch');
  const buttons = switcher.querySelectorAll('[data-lang]');
  const nodes = document.querySelectorAll('[data-i18n]');
  const description = document.querySelector('meta[name="description"]');
  const languages = new Map([['en', {
    pageTitle: document.title,
    description: description.content,
    ...Object.fromEntries(Array.from(nodes, node => [node.dataset.i18n, node.textContent]))
  }]]);

  function render(lang) {
    const copy = languages.get(lang);
    document.documentElement.lang = lang;
    document.title = copy.pageTitle;
    description.content = copy.description;
    nodes.forEach(node => { node.textContent = copy[node.dataset.i18n]; });
    buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.lang === lang));
  }

  function select(lang, save = false) {
    function finish() {
      render(lang);
      if (save) {
        try { localStorage.setItem('otomo-lang', lang); } catch { /* private browsing */ }
      }
    }
    if (languages.has(lang)) return finish();

    buttons.forEach(button => { button.disabled = true; });
    const script = document.createElement('script');
    window.applyOtomoLanguage = copy => languages.set(lang, copy);
    script.src = `i18n-${lang}.js?v=2`;
    script.onload = script.onerror = () => {
      delete window.applyOtomoLanguage;
      buttons.forEach(button => { button.disabled = false; });
      if (languages.has(lang)) finish();
    };
    document.head.append(script);
  }

  let preferred = navigator.language.toLowerCase().split('-')[0];
  try { preferred = localStorage.getItem('otomo-lang') || preferred; } catch { /* private browsing */ }
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.lang, true)));
  switcher.hidden = false;
  render('en');
  if (preferred === 'tr' || preferred === 'de') select(preferred);
})();
