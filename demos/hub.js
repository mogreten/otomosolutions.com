/* Otomo Smart Web Demo Gallery Hub — Interactive Deck, Category Filters & Reveal */
(function () {
  'use strict';

  // 1. Category filtering with live counter
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.card'));
  const countEl = document.getElementById('visible-count');

  function applyFilter(cat) {
    let shown = 0;
    cards.forEach((card) => {
      const match = cat === 'all' || card.dataset.cat === cat;
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (countEl) countEl.textContent = String(shown);
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  // 2. Hero interactive showcase deck
  const deckStage = document.getElementById('deck-stage');
  const deckImg = document.getElementById('deck-img');
  const deckSector = document.getElementById('deck-sector');
  const deckTitle = document.getElementById('deck-title');
  const deckDesc = document.getElementById('deck-desc');
  const deckOpen = document.getElementById('deck-open');
  const deckSwatches = document.getElementById('deck-swatches');
  const thumbs = Array.from(document.querySelectorAll('.deck-thumb'));

  let activeIdx = 0;
  let timer = null;

  function showSlide(idx, userTriggered) {
    const thumb = thumbs[idx];
    if (!thumb || !deckImg) return;
    activeIdx = idx;

    thumbs.forEach((t, i) => {
      const on = i === idx;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    if (deckStage) deckStage.classList.add('is-swapping');
    window.setTimeout(() => {
      deckImg.src = thumb.dataset.img || '';
      deckImg.alt = thumb.dataset.title || '';
      deckImg.style.objectPosition = thumb.dataset.pos || '50% 50%';
      if (deckSector) deckSector.textContent = thumb.dataset.sector || '';
      if (deckTitle) deckTitle.textContent = thumb.dataset.title || '';
      if (deckDesc) deckDesc.textContent = thumb.dataset.desc || '';
      if (deckOpen) deckOpen.href = thumb.dataset.href || '/demos/';
      if (deckSwatches) {
        deckSwatches.textContent = '';
        (thumb.dataset.colors || '').split(',').forEach((hex) => {
          const c = hex.trim();
          if (!c) return;
          const dot = document.createElement('i');
          dot.style.background = c;
          deckSwatches.appendChild(dot);
        });
      }
      if (deckStage) deckStage.classList.remove('is-swapping');
    }, userTriggered ? 90 : 120);
  }

  function startAutoRotate() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      showSlide((activeIdx + 1) % thumbs.length, false);
    }, 5200);
  }

  thumbs.forEach((t, idx) => {
    t.addEventListener('click', () => {
      showSlide(idx, true);
      startAutoRotate();
    });
  });

  if (deckStage) {
    deckStage.addEventListener('mouseenter', () => window.clearInterval(timer));
    deckStage.addEventListener('mouseleave', startAutoRotate);
  }

  if (thumbs.length) startAutoRotate();

  // 3. Subtle scroll-reveal
  const revealEls = Array.from(document.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }
})();
