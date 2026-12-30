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
  if (event.key === 'Escape' && header.classList.contains('open')) { setMenu(false); toggle.focus(); }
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

const dialog = document.querySelector('dialog');
const form = dialog.querySelector('form');
const note = document.querySelector('#book-note');
const [service, day, slot] = form.elements;
const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Istanbul' }).format(new Date());
document.querySelectorAll('[data-book]').forEach(button => {
  button.onclick = () => {
    day.min = today();
    if (button.dataset.book) service.value = button.dataset.book;
    note.textContent = 'Bu sayfa Otomo Solutions tarafından hazırlanmış etkileşimli bir tasarım örneğidir.';
    dialog.showModal();
  };
});
dialog.querySelector('.close').onclick = () => dialog.close();
form.onsubmit = event => {
  event.preventDefault();
  const date = day.value.split('-').reverse().join('.');
  note.textContent = `Demo önizleme: ${service.value} (${date}, ${slot.value}) için gerçek bir sitede doğrudan WhatsApp randevu mesajı açılır.`;
};
