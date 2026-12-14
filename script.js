// Mobile menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Animated counters
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count, suffix = el.dataset.suffix || '';
    const start = performance.now();
    (function tick(now) {
      const p = Math.min((now - start) / 1100, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(tick);
    })(start);
    counterIO.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

// Product filters
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('active'); btn.setAttribute('aria-selected', 'true');
    const f = btn.dataset.filter;
    document.querySelectorAll('.card[data-cat]').forEach(card => {
      card.classList.toggle('hidden-card', !(f === 'all' || card.dataset.cat === f || card.dataset.cat === 'all'));
    });
  });
});

// Marketplace tabs
const dyn = window.OTOMO_DYNAMIC || {};
const mockData = {
  monday: { url: 'monday.com / marketplace / otomo', pill: 'm', cls: 'p-m', title: dyn.mondayTitle || 'Otomo for monday.com', sub: dyn.mondaySub || 'Board automation, supercharged' },
  uipath: { url: 'marketplace.uipath.com / otomo', pill: 'Ui', cls: 'p-u', title: dyn.uipathTitle || 'Otomo for UiPath', sub: dyn.uipathSub || 'Custom activities for Studio' }
};
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
    tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
    const key = tab.dataset.tab, d = mockData[key];
    document.getElementById('panel-monday').classList.toggle('hidden', key !== 'monday');
    document.getElementById('panel-uipath').classList.toggle('hidden', key !== 'uipath');
    document.getElementById('mock-url').textContent = d.url;
    const pill = document.getElementById('mock-pill');
    pill.textContent = d.pill; pill.className = 'pill ' + d.cls;
    document.getElementById('mock-title').textContent = d.title;
    document.getElementById('mock-sub').textContent = d.sub;
  });
});

// Contact form submits to send-mail.php (PHP mail on cPanel) — show result after redirect
(function () {
  const note = document.getElementById('form-note');
  if (!note) return;
  const params = new URLSearchParams(location.search);
  if (params.has('sent')) {
    note.textContent = dyn.sent || '✓ Thank you! Your message was sent to support@otomosolutions.com — we reply within one business day.';
    note.classList.add('success');
    document.getElementById('contact-form')?.reset();
  } else if (params.has('error')) {
    note.textContent = dyn.error || 'Something went wrong sending your message. Please email support@otomosolutions.com directly.';
  }
})();

// Footer language switcher — saved choice overrides browser language
(function () {
  const current = window.OTOMO_LANG || 'en';
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    const active = btn.dataset.lang === current;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
    btn.addEventListener('click', () => {
      if (btn.dataset.lang === current) return;
      try { localStorage.setItem('otomo-lang', btn.dataset.lang); } catch (e) { /* private mode */ }
      location.reload();
    });
  });
})();

document.getElementById('year').textContent = new Date().getFullYear();
