const menu = document.getElementById('menu');
const burger = document.querySelector('.burger');
if (menu && burger) {
  const nav = burger.closest('.nav');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', () => {
    const opening = !menu.classList.contains('open');
    setMenu(opening);
    if (opening) {
      const first = menu.querySelector('a');
      if (first) first.focus();
    }
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', event => {
    if (nav && !nav.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      burger.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && menu.classList.contains('open')) setMenu(false);
  });
}

const choices = document.querySelector('.choices');
if (choices) {
  const examples = choices.querySelectorAll('button');
  choices.hidden = false;
  examples.forEach(button => {
    button.addEventListener('click', () => {
      examples.forEach(example => {
        const active = example === button;
        example.setAttribute('aria-pressed', String(active));
        const panel = document.getElementById(example.getAttribute('aria-controls'));
        if (panel) panel.hidden = !active;
      });
    });
  });
}

const form = document.getElementById('contact-form');
if (form) {
  const sentEl = document.getElementById('sent');
  const errorEl = document.getElementById('error');
  const submitBtn = form.querySelector('button[type="submit"]');

  document.querySelectorAll('[data-topic]').forEach(link => {
    link.addEventListener('click', () => {
      if (form.elements.interest) form.elements.interest.value = link.dataset.topic;
      if (link.dataset.prefill && form.elements.message) {
        form.elements.message.value = link.dataset.prefill;
      }
    });
  });

  const defaultErrorText = errorEl ? errorEl.textContent : '';
  function showFormError(code) {
    if (!errorEl) return;
    if (code === 'rate' && errorEl.dataset.errorRate) {
      errorEl.textContent = errorEl.dataset.errorRate;
    } else if (code === 'invalid' && errorEl.dataset.errorInvalid) {
      errorEl.textContent = errorEl.dataset.errorInvalid;
    } else {
      errorEl.textContent = defaultErrorText;
    }
    errorEl.hidden = false;
  }

  const params = new URLSearchParams(location.search);
  const topicParam = params.get('topic');
  const prefillParam = params.get('prefill');
  let cleanUrl = false;
  if (topicParam && form.elements.interest) {
    const hasOption = Array.from(form.elements.interest.options).some(opt => opt.value === topicParam);
    if (hasOption) {
      form.elements.interest.value = topicParam;
      cleanUrl = true;
    }
  }
  if (prefillParam && form.elements.message) {
    form.elements.message.value = prefillParam.slice(0, 600);
    cleanUrl = true;
  }
  const errorParam = params.get('error');
  if (params.get('sent') === '1' && sentEl) {
    sentEl.hidden = false;
    cleanUrl = true;
  } else if (errorParam && errorEl) {
    showFormError(errorParam);
    cleanUrl = true;
  }
  if (cleanUrl) {
    history.replaceState(null, '', location.pathname + location.hash);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sentEl) sentEl.hidden = true;
    if (errorEl) errorEl.hidden = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
    }
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      const data = await response.json().catch(() => ({ ok: false }));
      if (response.ok && data.ok) {
        form.reset();
        if (sentEl) sentEl.hidden = false;
      } else {
        const code = data.code || (response.status === 429 ? 'rate' : response.status === 400 ? 'invalid' : 'mail');
        showFormError(code);
      }
    } catch {
      showFormError('mail');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
      }
    }
  });
}

const yearEl = document.getElementById('year') || document.getElementById('doc-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
