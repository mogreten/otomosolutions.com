const header = document.querySelector('header');
const toggle = document.querySelector('.hamburger');
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));

function setNav(open) {
  header.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', event => {
  const open = !header.classList.contains('open');
  setNav(open);
  if (open && event.detail === 0) links[0].focus();
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setNav(false);
    toggle.focus();
  }
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setNav(false);
});

function updateNav() {
  header.classList.toggle('scrolled', window.scrollY > 24);
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd ? links.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .35);
  links.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
updateNav();

const slides = document.querySelectorAll('.slide');
const photos = document.querySelectorAll('.backdrop img');
const meter = document.querySelector('.meter');
let current = 0;

function move(step) {
  current = (current + step + slides.length) % slides.length;
  slides.forEach((slide, index) => {
    slide.hidden = index !== current;
    photos[index].classList.toggle('active', index === current);
  });
  meter.querySelector('span').textContent = String(current + 1).padStart(2, '0');
  meter.style.setProperty('--position', `${current * 100}%`);
}

document.querySelector('.prev').addEventListener('click', () => move(-1));
document.querySelector('.next').addEventListener('click', () => move(1));
const hero = document.querySelector('.hero');
let start;
hero.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
hero.addEventListener('touchend', event => {
  if (!start) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > Math.max(50, 2 * Math.abs(dy))) move(dx < 0 ? 1 : -1);
  start = null;
});

const menu = document.querySelector('dialog');
const items = [...menu.querySelectorAll('input')];
const whatsapp = menu.querySelector('.order a');

function updateOrder() {
  const selection = items.filter(item => item.checked).map(item =>
    `${item.value} (${item.closest('fieldset').querySelector('legend').textContent})`
  );
  const message = selection.length
    ? `Merhaba Etpoint, şu ürünleri sipariş etmek istiyorum:\n• ${selection.join('\n• ')}\nGüncel fiyat ve stok bilgisi alabilir miyim?`
    : 'Merhaba Etpoint, bugünkü menü ve fiyatlar hakkında bilgi alabilir miyim?';
  whatsapp.href = `https://wa.me/905456730409?text=${encodeURIComponent(message)}`;
  whatsapp.querySelector('span').textContent = selection.length ? `(${selection.length})` : '';
}

document.querySelectorAll('[data-menu]').forEach(button => {
  button.addEventListener('click', () => {
    const product = items.find(item => item.value === button.dataset.menu);
    if (product) product.checked = true;
    updateOrder();
    menu.showModal();
    menu.querySelector('.choices').scrollTop = 0;
    if (product) product.focus();
  });
});
menu.addEventListener('change', updateOrder);
menu.querySelector('.close').addEventListener('click', () => menu.close());
menu.addEventListener('click', event => {
  if (event.target !== menu) return;
  const { left, right, top, bottom } = menu.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) menu.close();
});
