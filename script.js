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
const mockData = {
  monday: { url: 'monday.com / marketplace / otomo', pill: 'm', cls: 'p-m', title: 'Otomo for monday.com', sub: 'Board automation, supercharged' },
  uipath: { url: 'marketplace.uipath.com / otomo', pill: 'Ui', cls: 'p-u', title: 'Otomo for UiPath', sub: 'Custom activities for Studio' }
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

// Contact form — mailto fallback (wire to Formspree/Netlify/your endpoint when ready)
document.getElementById('contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target, note = document.getElementById('form-note');
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const data = new FormData(form);
  const subject = encodeURIComponent(`New project enquiry — ${data.get('interest')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nInterested in: ${data.get('interest')}\n\n${data.get('message')}`);
  window.location.href = `mailto:support@otomosolutions.com?subject=${subject}&body=${body}`;
  note.textContent = 'Opening your email app… if nothing happens, write to support@otomosolutions.com';
  note.classList.add('success');
});

document.getElementById('year').textContent = new Date().getFullYear();
