const header = document.querySelector('header');
const toggle = header.querySelector('.toggle');
function setMenu(open) {
  header.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
document.addEventListener('click', event => {
  const opening = toggle.contains(event.target) && !header.classList.contains('open');
  setMenu(opening);
  if (opening && !event.detail) header.querySelector('nav a').focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

const gallery = document.querySelector('.gallery');
const shots = gallery.querySelectorAll('figure');
let active = 0;
function show(step) {
  shots[active].hidden = true;
  active = (active + step + shots.length) % shots.length;
  shots[active].hidden = false;
  gallery.querySelector('.controls span').textContent = `0${active + 1} / 0${shots.length}`;
}
gallery.querySelectorAll('button').forEach((button, i) => {
  button.onclick = () => show(i ? 1 : -1);
});
let start;
gallery.ontouchstart = event => { start = event.touches[0]; };
gallery.ontouchend = event => {
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) show(dx < 0 ? 1 : -1);
};

const dialog = document.querySelector('dialog');
const form = dialog.querySelector('form');
const [service, day, slot] = form.elements;
const today = () => new Intl.DateTimeFormat('sv-SE', {timeZone: 'Europe/Istanbul'}).format(new Date());
document.querySelectorAll('[data-book]').forEach(button => {
  button.onclick = () => {
    day.min = today();
    if (button.dataset.book) service.value = button.dataset.book;
    dialog.showModal();
  };
});
dialog.querySelector('.close').onclick = () => dialog.close();
form.onsubmit = event => {
  event.preventDefault();
  const date = day.value.split('-').reverse().join('.');
  const text = `Merhaba Y&F, ${service.value} için ${date} tarihinde ${slot.value} arasında uygun randevunuz var mı?`;
  window.open(`https://wa.me/905305401405?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
};
