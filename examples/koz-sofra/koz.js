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
document.addEventListener('click', event => { if (!toggle.contains(event.target)) setNav(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) { setNav(false); toggle.focus(); }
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

const menu = document.querySelector('dialog');
const items = [...menu.querySelectorAll('input')];
const demoBtn = document.querySelector('#order-demo');
const orderNote = document.querySelector('#order-note');

function updateOrder() {
  const count = items.filter(item => item.checked).length;
  demoBtn.querySelector('span').textContent = count ? `(${count})` : '';
}
document.querySelectorAll('[data-menu]').forEach(button => {
  button.addEventListener('click', () => {
    const product = items.find(item => item.value === button.dataset.menu);
    if (product) product.checked = true;
    updateOrder();
    orderNote.textContent = 'Gerçek bir sitede seçilen ürünler tek dokunuşla WhatsApp veya rezervasyon mesajına aktarılır.';
    menu.showModal();
  });
});
menu.addEventListener('change', updateOrder);
demoBtn.addEventListener('click', () => {
  const picked = items.filter(item => item.checked).map(item => item.value);
  orderNote.textContent = picked.length
    ? `Demo önizleme: Seçilenler (${picked.join(', ')}) hazır mesaj olarak açılır.`
    : 'Demo önizleme: Menüden birkaç ürün seçerek akışı test edebilirsiniz.';
});
menu.querySelector('.close').addEventListener('click', () => menu.close());
menu.addEventListener('click', event => {
  if (event.target !== menu) return;
  const { left, right, top, bottom } = menu.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) menu.close();
});
