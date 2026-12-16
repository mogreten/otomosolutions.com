const menu = document.getElementById('menu');
const burger = document.querySelector('.burger');
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => {
  setMenu(!menu.classList.contains('open'));
  if (menu.classList.contains('open')) menu.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!burger.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    burger.focus();
  }
});

const choices = document.querySelector('.choices');
const examples = choices.querySelectorAll('button');
choices.hidden = false;
examples.forEach(button => {
  button.addEventListener('click', () => {
    examples.forEach(example => {
      const active = example === button;
      example.setAttribute('aria-pressed', active);
      document.getElementById(example.getAttribute('aria-controls')).hidden = !active;
    });
  });
});

const form = document.getElementById('contact-form');
document.querySelectorAll('[data-topic]').forEach(link => {
  link.addEventListener('click', () => { form.elements.interest.value = link.dataset.topic; });
});
const params = new URLSearchParams(location.search);
if (params.get('sent') === '1') document.getElementById('sent').hidden = false;
else if (params.get('error') === '1') document.getElementById('error').hidden = false;
document.getElementById('year').textContent = new Date().getFullYear();
