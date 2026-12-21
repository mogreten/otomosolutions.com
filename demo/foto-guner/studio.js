const $ = selector => document.querySelector(selector);
const header = $('header');
const menu = $('.menu');
const viewer = $('#viewer');
const request = $('#request');
const cinema = $('.cinema');
const projection = $('.projection');
const stage = $('.stage');
const pad = n => String(n).padStart(2, '0');

function setMenu(open) {
  header.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
}
document.addEventListener('click', event => {
  setMenu(menu.contains(event.target) && !header.classList.contains('expanded'));
});
function onScroll() {
  header.classList.toggle('fixed', window.scrollY > 30);
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

// Keep the two sides of the lens in the same viewport and tab into only the visible one.
function enterAlbum(enter) {
  projection.classList.toggle('playing', enter);
  stage.inert = enter;
  cinema.inert = !enter;
  (enter ? $('.return') : $('.release')).focus({preventScroll:true});
}
$('.camera').onclick = $('.release').onclick = () => enterAlbum(true);
$('.return').onclick = () => enterAlbum(false);
$('.brand').addEventListener('click', () => {
  if (stage.inert) enterAlbum(false);
});
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine)');
let tiltFrame;
function tilt(x,y) {
  cancelAnimationFrame(tiltFrame);
  tiltFrame = requestAnimationFrame(() => {
    stage.style.setProperty('--x', x);
    stage.style.setProperty('--y', y);
  });
}
stage.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType === 'touch') return;
  const rect = stage.getBoundingClientRect();
  tilt(2 * (event.clientX - rect.left) / rect.width - 1, 2 * (event.clientY - rect.top) / rect.height - 1);
});
stage.addEventListener('pointerleave', () => tilt(0,0));

// The gallery uses the studio's uncropped Düğün.com photos, not the cinematic edits.
const frames = [
  {id:9, name:'Kıyı boyunca', alt:'Gün batımında sahilde el ele yürüyen çift'},
  {id:5, name:'Pencere ışığı', alt:'Ahşap pencerenin yanında gelin ve damat'},
  {id:2, name:'Gelincik', alt:'Gelinin saçına kırmızı çiçek takan damat'},
  {id:3, name:'İlk adımlar', alt:'Merdivenlerden el ele inen çift'},
  {id:4, name:'Sonbahar', alt:'Sarı yaprakların altında dönüp birbirine bakan çift'},
  {id:7, name:'Ara sokaklar', alt:'Taş sokakta yürüyen damat ve gelin'},
  {id:10, name:'Yaz neşesi', alt:'Mısır tarlasında gülen çift'},
  {id:1, name:'Akşam yürüyüşü', alt:'Deniz kenarında iskeleye doğru yürüyen çift'},
  {id:6, name:'Papatya', alt:'Saçında papatya olan geline bakan damat'},
  {id:8, name:'Son ışık', alt:'Güneş batarken ağaç altında çiftin silüeti'}
];
const slides = [...document.querySelectorAll('.slides img')];
const featured = [8,9,10,3].map(id => frames.find(frame => frame.id === id));
let active = 0;
let selected = 0;

const thumbnails = featured.map((frame, index) => {
  const button = document.createElement('button');
  button.setAttribute('aria-label', frame.name);
  button.setAttribute('aria-pressed', String(index === active));
  const thumb = slides[index].cloneNode();
  thumb.className = '';
  button.append(thumb);
  button.onclick = () => project(index);
  $('.strip').append(button);
  return button;
});
function project(index) {
  if (index === active) return;
  thumbnails[active].setAttribute('aria-pressed', 'false');
  slides[active].classList.remove('current');
  active = index;
  slides[active].classList.add('current');
  thumbnails[active].setAttribute('aria-pressed', 'true');
  $('.number span').textContent = pad(index + 1);
  $('.number i').style.setProperty('--position', `${index * 100}%`);
  $('#announce').textContent = featured[active].alt;
  const shutter = $('.exposure');
  shutter.classList.remove('snap');
  void shutter.offsetWidth;
  shutter.classList.add('snap');
}

function showPhoto(index) {
  selected = index;
  const frame = frames[selected];
  $('#viewer img').src = `frame-${frame.id}.webp`;
  $('#viewer img').alt = frame.alt;
  $('.caption p').textContent = `${pad(index + 1)} / ${frames.length}  ·  ${frame.name}`;
  if (!viewer.open) viewer.showModal();
}
const prints = frames.map((frame, index) => {
  const button = document.createElement('button');
  button.className = 'print';
  button.hidden = index >= 6;
  button.innerHTML = `<img loading="lazy" src="frame-${frame.id}.webp" alt="${frame.alt}">
    <span>${frame.name}<svg><use href="#plus"/></svg></span>`;
  button.onclick = () => showPhoto(index);
  $('#gallery').append(button);
  return button;
});
$('#all').onclick = event => {
  const button = event.currentTarget;
  const expand = button.getAttribute('aria-expanded') !== 'true';
  button.setAttribute('aria-expanded', String(expand));
  button.firstChild.textContent = expand ? 'Seçkiye dön ' : 'Tüm kareler ';
  prints.slice(6).forEach(print => { print.hidden = !expand; });
  if (expand) {
    prints[6].focus({preventScroll:true});
    prints[6].scrollIntoView({block:'center'});
  }
};

function controls(container, move) {
  container.querySelector('.back').onclick = () => move(-1);
  container.querySelector('.next').onclick = () => move(1);
  let start;
  container.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  container.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.clientY))) move(dx < 0 ? 1 : -1);
    start = null;
  });
}
const slideBy = delta => project((active + delta + slides.length) % slides.length);
const browse = delta => showPhoto((selected + delta + frames.length) % frames.length);
controls(cinema, slideBy);
controls(viewer, browse);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('expanded')) {
    setMenu(false);
    menu.focus();
    return;
  }
  if (event.key === 'Escape' && !request.open && !viewer.open && stage.inert && window.scrollY < projection.clientHeight / 2) enterAlbum(false);
  if (request.open || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  const direction = event.key === 'ArrowLeft' ? -1 : 1;
  if (viewer.open) browse(direction);
  else if (!cinema.inert && window.scrollY < cinema.clientHeight / 2) slideBy(direction);
});
for (const dialog of [viewer, request]) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (dialog === viewer || event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  };
}

const form = $('form');
const {date,service,person,note} = form.elements;
const draft = $('.draft');
const ref = $('.reference');
const email = 'fotoguner@hotmail.com.tr';
const today = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Istanbul'});
const services = [...document.querySelectorAll('summary')];
services.forEach(el => service.add(new Option(el.textContent.trim())));
function edit() {
  form.hidden = false;
  draft.hidden = true;
  request.scrollTop = 0;
}
function updateDate() {
  date.min = today.format(new Date());
  date.required = service.selectedIndex !== services.length - 1;
  date.parentElement.firstChild.textContent = `Tercih ettiğiniz tarih${date.required ? '' : ' (isteğe bağlı)'} `;
}
service.onchange = updateDate;
$('.reference button').onclick = () => { ref.hidden = true; };
document.querySelectorAll('[data-book]').forEach(button => {
  button.onclick = () => {
    ref.hidden = !viewer.open;
    if (viewer.open) {
      $('.reference img').src = $('#viewer img').src;
      $('.reference p').textContent = frames[selected].name;
    }
    const summary = button.closest('details')?.querySelector('summary');
    service.selectedIndex = Math.max(0, services.indexOf(summary));
    updateDate();
    edit();
    request.showModal();
  };
});
$('.edit').onclick = () => {
  edit();
  service.focus();
};
form.onsubmit = event => {
  event.preventDefault();
  updateDate();
  if (!form.reportValidity()) return;
  const lines = [
    `Merhaba Foto Güner, ben ${person.value.trim()}.`,
    `${service.value} için ${date.value ? date.value.split('-').reverse().join('.') + ' tarihinde uygunluk ve ' : ''}fiyat bilgisi alabilir miyim?`
  ];
  if (!ref.hidden) lines.push(`Beğendiğim kare: ${frames[selected].name} — ${frames[selected].alt}.`);
  if (note.value.trim()) lines.push(note.value.trim());
  const message = lines.join('\n\n');
  $('.message').textContent = message;
  $('.draft a').href = `mailto:${email}?subject=${encodeURIComponent(service.value + ' · Teklif talebi')}&body=${encodeURIComponent(message)}`;
  $('.draft [role=status]').textContent = 'Tarih, stüdyo onayıyla kesinleşir.';
  form.hidden = true;
  draft.hidden = false;
  request.scrollTop = 0;
  $('.draft a').focus();
};
$('.copy').onclick = async () => {
  const status = $('.draft [role=status]');
  try {
    await navigator.clipboard.writeText($('.message').textContent);
    status.textContent = 'Mesaj kopyalandı.';
  } catch {
    window.getSelection().selectAllChildren($('.message'));
    status.textContent = 'Seçili metni cihazınızdan kopyalayabilirsiniz.';
  }
};
