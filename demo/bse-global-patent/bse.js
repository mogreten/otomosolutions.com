const header = document.querySelector('header');
const menu = header.querySelector('.hamburger');
const dropdown = header.querySelector('.dropdown');
const trigger = dropdown.querySelector('button');
const links = document.querySelector('#links');
const more = document.querySelector('#more');
const expand = document.querySelector('#expand');
const dialog = document.querySelector('dialog');
const form = dialog.querySelector('form');
const { service, area } = form.elements;

const services = new Map([
  ['Marka Tescili', 'Markanızın benzerlerini araştırıyor, ürün ve hizmet sınıflarını belirliyor ve başvurunuzun takibini yapıyoruz.'],
  ['Patent & Faydalı Model', 'Buluşunuz için ön araştırma, koruma türü seçimi ve başvuru dosyası hazırlığında destek veriyoruz.'],
  ['Tasarım Tescili', 'Ürününüzün görünümünü yansıtan görselleri ve başvuru kapsamını birlikte değerlendiriyoruz.'],
  ['Telif Hakları', 'Eserlerinizin korunması ve kullanım haklarının yönetimi konusunda yol gösteriyoruz.'],
  ['Barkod Tescili', 'Ürünleriniz için barkod başvurusu ve numaralandırma sürecinde destek veriyoruz.'],
  ['ISO Kalite Belgelendirme', 'İşletmenize uygun kalite standartlarını ve belgelendirme için gereken hazırlıkları belirliyoruz.'],
  ['Coğrafi İşaretler', 'Ürününüzün yöreye özgü özelliklerini belgelemekten tescil başvurusuna kadar size eşlik ediyoruz.'],
  ['Alan Adı Tescili', 'Markanız için alan adı seçimi, kayıt ve yenileme süreçlerini planlıyoruz.'],
  ['Gümrük Marka Kaydı', 'Taklit ürünlerle mücadelede gümrük koruma başvurusunun hazırlanmasına ve takibine destek oluyoruz.'],
  ['Logo Tasarımı', 'Marka kimliğinizi yansıtan, ayırt edici bir logo için tasarım sürecini birlikte planlıyoruz.']
]);

function showDropdown(open) {
  links.hidden = !open;
  trigger.setAttribute('aria-expanded', String(open));
}

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  showDropdown(false);
}

menu.onclick = () => {
  if (menu.getAttribute('aria-expanded') === 'true') closeMenu();
  else menu.setAttribute('aria-expanded', 'true');
};
trigger.onclick = () => showDropdown(links.hidden);
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) closeMenu();
  else if (!dropdown.contains(event.target)) showDropdown(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!links.hidden) {
    showDropdown(false);
    trigger.focus();
  } else if (menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu();
});

function updateNav() {
  const sections = document.querySelectorAll('main section, footer');
  const current = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    ? 'iletisim'
    : [...sections].reverse().find(section => section.getBoundingClientRect().top <= header.offsetHeight + 50)?.id;
  header.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const active = current === 'hizmetler' ? trigger : header.querySelector(`nav > a[href="#${current}"]`);
  active?.setAttribute('aria-current', 'location');
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

function showMore(open) {
  more.hidden = !open;
  expand.setAttribute('aria-expanded', String(open));
  expand.querySelector('span').textContent = open ? 'Daha az göster' : 'Tüm hizmetler';
}
expand.onclick = () => showMore(more.hidden);
links.querySelector('a').onclick = () => showMore(true);

function describe() {
  document.querySelector('#description').textContent = services.get(service.value) ||
    'Hangi başvurunun size uygun olduğunu birlikte değerlendirelim.';
}
function request(name = '') {
  if (links.contains(document.activeElement)) {
    (menu.offsetWidth ? menu : trigger).focus();
  }
  closeMenu();
  service.value = name;
  describe();
  dialog.showModal();
}
const primary = document.querySelectorAll('.service');
for (const name of services.keys()) {
  service.add(new Option(name, name));
  const item = document.createElement('button');
  item.textContent = name;
  links.insertBefore(item, links.lastElementChild);
  item.onclick = () => request(name);
  if (![...primary].some(button => button.querySelector('strong').textContent === name)) {
    const extra = item.cloneNode(true);
    extra.append(links.querySelector('svg').cloneNode(true));
    extra.onclick = item.onclick;
    more.append(extra);
  }
}
primary.forEach(button => {
  button.onclick = () => request(button.querySelector('strong').textContent);
});
document.querySelectorAll('[data-request]').forEach(button => {
  button.onclick = () => request();
});
service.onchange = describe;
document.querySelector('#close').onclick = () => dialog.close();
form.onsubmit = event => {
  event.preventDefault();
  const subject = `${service.value || 'Fikri mülkiyet danışmanlığı'} – Teklif talebi`;
  const text = `Merhaba BSE Global,\n\n${service.value || 'Fikri mülkiyet danışmanlığı'} konusunda bilgi ve teklif almak istiyorum.\nKoruma bölgesi: ${area.value}\n\nTeşekkürler.`;
  if (event.submitter.value === 'email') {
    window.location.href = `mailto:info@bse-global.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  } else {
    window.open(`https://wa.me/905435636222?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }
};
