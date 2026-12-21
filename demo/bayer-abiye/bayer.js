// Bayer Abiye's gallery: https://www.gelinlik.org/firma/bayer-abiye-mersin-umit-bayer
const draped = {
  name: 'Drapeli', cut: 'Yırtmaçlı',
  text: 'İnce askılar, omuzlardan dökülen kollar ve belde toplanan drapeleri tamamlayan taş işlemeleri.'
};
const models = [
  { ...draped, id: 'kirmizi', color: 'Kırmızı', tone: '#b40618' },
  { id: 'ekru', name: 'Dantel Kol', color: 'Ekru', cut: 'Uzun kollu', text: 'Omuzları açıkta bırakan dökümlü yaka, uzun dantel kollar ve etekte ince bir dantel detayı.' },
  { id: 'pudra', name: 'Gül Detayı', color: 'Pudra', cut: 'A kesim', text: 'Gül motifleriyle çevrelenen yaka ve belden açılan kat kat, hafif etek.' },
  { id: 'mavi', name: 'İşlemeli', color: 'Buz mavisi', cut: 'Balık', text: 'Omuzları saran fırfırlar ve boydan boya işlemeler, dizden açılan balık etekle buluşuyor.' },
  { ...draped, id: 'murdum', color: 'Mürdüm', tone: '#48152f' },
  { ...draped, id: 'mint', color: 'Mint', tone: '#95d6c6' },
  { ...draped, id: 'kahve', color: 'Kahverengi', tone: '#543426' },
  { ...draped, id: 'siyah', color: 'Siyah', tone: '#191718' },
  { ...draped, id: 'lacivert', color: 'Lacivert', tone: '#162d61' },
  { ...draped, id: 'bebe-mavi', color: 'Bebe mavisi', tone: '#a9cbfa' }
];
const variantsOf = model => models.filter(item => item.name === model.name);

const $ = selector => document.querySelector(selector);
const header = $('header');
const menu = $('.menu');
function setMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
document.addEventListener('click', event => {
  setMenu(menu.contains(event.target) && !header.classList.contains('open'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
function updateBar() {
  header.classList.toggle('solid', window.scrollY > 36);
}
window.addEventListener('scroll', updateBar, { passive: true });
updateBar();

const covers = document.querySelectorAll('.photos img');
let current = 0;
function step(delta) {
  covers[current].classList.remove('active');
  covers[current].setAttribute('aria-hidden', 'true');
  current = (current + delta + covers.length) % covers.length;
  $('.campaign').dataset.look = models[current].id;
  covers[current].removeAttribute('aria-hidden');
  covers[current].classList.add('active');
  $('.counter span').textContent = String(current + 1).padStart(2, '0');
  $('.counter i').style.setProperty('--position', `${current * 100}%`);
  $('.featured em').textContent = models[current].name;
}
$('.sliders button:first-child').onclick = () => step(-1);
$('.sliders button:nth-child(2)').onclick = () => step(1);
$('.featured').onclick = () => showModel(models[current]);
let origin;
$('.campaign').ontouchstart = event => { origin = event.touches[0]; };
$('.campaign').ontouchend = event => {
  const end = event.changedTouches[0];
  const dx = end.clientX - origin.clientX;
  if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - origin.clientY))) step(dx < 0 ? 1 : -1);
};

const storageKey = 'bayer-abiye:favorites';
const saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem(storageKey) || '[]');
  models.forEach(model => { if (ids.includes(model.id)) saved.add(model); });
} catch { /* Private browsing may disable persistence. */ }

const detail = $('#detail');
const favorites = $('#favorites');
const booking = $('#booking');
const color = $('#color');
const cut = $('#cut');
const wa = text => `https://wa.me/905495233351?text=${encodeURIComponent(text)}`;
const attributes = model => `${model.color} · ${model.cut}`;
function syncCount() {
  $('#saved span').hidden = !saved.size;
  $('#saved span').textContent = saved.size;
  $('#saved').setAttribute('aria-label', `Favorilerim (${saved.size})`);
}
function bindHeart(button, model) {
  button.dataset.model = model.id;
  button.setAttribute('aria-pressed', String(saved.has(model)));
  button.setAttribute('aria-label', `${model.name} ${model.color} ${saved.has(model) ? 'favorilerden çıkar' : 'favorilere ekle'}`);
  button.onclick = () => {
    if (saved.has(model)) saved.delete(model);
    else saved.add(model);
    try { localStorage.setItem(storageKey, JSON.stringify([...saved].map(item => item.id))); } catch {}
    syncCount();
    document.querySelectorAll(`.save[data-model="${model.id}"]`).forEach(el => bindHeart(el, model));
    if (favorites.open) renderSaved();
  };
}
const closeups = { kirmizi: 'drape', ekru: 'lace', pudra: 'roses', mavi: 'beads' };
function card(model, grouped = false) {
  const item = $('#card').content.firstElementChild.cloneNode(true);
  const macro = grouped && closeups[model.id];
  const image = item.querySelector('img');
  image.src = `${macro ? 'edit' : 'card'}-${model.id}.webp`;
  if (macro && matchMedia('(hover:hover)').matches) {
    const zoom = image.cloneNode();
    zoom.className = 'macro';
    zoom.src = `${macro}.webp`;
    image.after(zoom);
  }
  item.querySelector('.product-name').textContent = model.name;
  item.querySelector('.attributes').textContent = attributes(model);
  if (grouped && variantsOf(model).length > 1) {
    item.querySelector('.variants').textContent = `${variantsOf(model).length} renk seçeneği`;
  }
  item.querySelector('.open').onclick = () => showModel(model);
  bindHeart(item.querySelector('.save'), model);
  return item;
}
function filter() {
  const selection = models.filter(model =>
    (color.value ? color.value === model.color : variantsOf(model)[0] === model) &&
    (!cut.value || cut.value === model.cut));
  $('.collection .grid').replaceChildren(...selection.map(model => card(model, true)));
  $('#no-result').hidden = selection.length > 0;
}
for (const select of [color, cut]) {
  new Set(models.map(model => model[select.id])).forEach(value => select.add(new Option(value, value)));
  select.onchange = filter;
}
$('#no-result button').onclick = () => {
  color.value = cut.value = '';
  filter();
  color.focus();
};
function renderSaved() {
  $('#favorites .grid').replaceChildren(...[...saved].map(model => card(model)));
  $('#empty').hidden = saved.size > 0;
  $('#favorites [data-book]').hidden = !saved.size;
}
$('#saved').onclick = () => {
  renderSaved();
  favorites.showModal();
};
$('#favorites a').onclick = () => favorites.close();
function selectVariant(model) {
  $('.portrait').src = `${model.id}.webp`;
  $('.portrait').alt = `${model.name}, ${attributes(model)}`;
  $('#model-name').textContent = model.name;
  $('#detail .attributes').textContent = attributes(model);
  $('.description').textContent = model.text;
  $('#inquire').href = wa(`Merhaba Bayer Abiye, ${model.name} (${attributes(model)}) modelinizin güncel stok, beden ve fiyat bilgilerini paylaşabilir misiniz?`);
  document.querySelectorAll('.swatches button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.value === model.id));
  });
  bindHeart($('#detail .save'), model);
  $('#detail [data-book]').onclick = () => book(model);
}
function colorButtons(variants, choose) {
  return variants.map(item => {
    const button = document.createElement('button');
    button.value = item.id;
    button.title = item.color;
    button.setAttribute('aria-label', item.color);
    button.style.setProperty('--tone', item.tone);
    button.onclick = () => choose(item);
    return button;
  });
}
function showModel(model) {
  const variants = variantsOf(model);
  const swatches = $('.swatches');
  swatches.hidden = variants.length < 2;
  swatches.replaceChildren(...colorButtons(variants, selectVariant));
  selectVariant(model);
  detail.showModal();
  detail.scrollTop = 0;
}

const tones = variantsOf(models[0]);
function dressStudio(model) {
  const next = tones[(tones.indexOf(model) + 1) % tones.length];
  $('.palette').style.setProperty('--shade', model.tone);
  $('.tone-name').textContent = model.color;
  document.querySelectorAll('.tones button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.value === model.id));
  });
  const portrait = $('.main-fit img');
  portrait.onload = () => portrait.classList.add('enter');
  portrait.classList.remove('enter');
  portrait.src = `tone-${model.id}.webp`;
  $('.main-fit').setAttribute('aria-label', `${model.color} drapeli abiyeyi incele`);
  $('.explore').onclick = $('.main-fit').onclick = () => showModel(model);
  $('.next-fit img').src = `tone-${next.id}.webp`;
  $('.next-fit').setAttribute('aria-label', `Sonraki renk: ${next.color}`);
  $('.next-fit').onclick = () => dressStudio(next);
}
$('.tones').replaceChildren(...colorButtons(tones, dressStudio));
dressStudio(tones[0]);

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
});
filter();
syncCount();

// Use store time even when the visitor is outside Türkiye.
const form = booking.querySelector('form');
const { day, time } = form.elements;
const clock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
function updateTimes() {
  const [today, now] = clock.format(new Date()).split(' ');
  day.min = today;
  const chosen = time.value;
  const sunday = day.valueAsDate?.getUTCDay() === 0;
  const slots = [];
  if (day.value && day.value >= today) {
    for (let t = sunday ? 540 : 570; t < (sunday ? 1110 : 1170); t += 30) {
      const stamp = `${String(Math.floor(t / 60)).padStart(2, '0')}:${t % 60 ? '30' : '00'}`;
      if (day.value > today || stamp > now) slots.push(stamp);
    }
  }
  time.disabled = !slots.length;
  time.replaceChildren(new Option(slots.length ? 'Saat seçin' : 'Başka bir gün seçin', ''), ...slots.map(t => new Option(t,t)));
  time.value = slots.includes(chosen) ? chosen : '';
  const error = day.value && !slots.length ? 'Bu gün için prova saati kalmadı. Lütfen ileri bir tarih seçin.' : '';
  day.setCustomValidity(error);
  $('form [role=status]').textContent = error;
}
day.oninput = updateTimes;
function book(model) {
  const list = new Set(saved);
  if (model) list.add(model);
  $('fieldset').hidden = !list.size;
  $('.choices').replaceChildren(...[...list].map(item => {
    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.name = 'models';
    box.value = `${item.name} (${attributes(item)})`;
    box.checked = true;
    label.append(box, `${item.name} · ${item.color}`);
    return label;
  }));
  updateTimes();
  booking.showModal();
}
document.querySelectorAll('[data-book]:not(#detail *)').forEach(button => {
  button.onclick = () => book();
});
form.onsubmit = event => {
  event.preventDefault();
  updateTimes();
  if (!form.reportValidity() || !time.value) return;
  const choices = new FormData(form).getAll('models');
  const date = day.value.split('-').reverse().join('.');
  const wish = choices.length ? `\nDenemek istediğim modeller: ${choices.join(', ')}. Uygunluklarını da öğrenebilir miyim?` : '';
  window.open(wa(`Merhaba Bayer Abiye, ${date} tarihinde saat ${time.value} için Mersin mağazanızda prova randevusu alabilir miyim?${wish}`), '_blank', 'noopener');
};
