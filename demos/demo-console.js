/* Otomo Smart Web — Shared Interactive Sector Demo Console + Booking Drawer Engine */
(function () {
  'use strict';

  const cfg = window.DEMO_CONFIG;
  if (!cfg) return;

  const IS_MAC = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  const SHORTCUT = IS_MAC ? '⌘K' : 'Ctrl K';
  const OTOMO_ORIGIN = (cfg.otomoOrigin || 'https://ai.otomosolutions.com').replace(/\/+$/, '');
  const OTOMO_KEY = String(cfg.otomoKey || '').trim();
  const BRIDGE_SOURCE = 'otomo-bridge';
  const CHOICES_MARK = '[[choices]]';

  function splitOtomoChoices(content) {
    const raw = String(content || '');
    const index = raw.indexOf(CHOICES_MARK);
    if (index < 0) return { text: raw.trim(), choices: [] };
    const text = raw.slice(0, index).trim();
    const choices = raw
      .slice(index + CHOICES_MARK.length)
      .split('\n')
      .map((line) => {
        const parts = line.split('\t');
        const label = (parts[0] || '').trim();
        const send = (parts[1] || '').trim();
        return label && send ? { label, send } : null;
      })
      .filter(Boolean);
    return { text, choices };
  }

  function stripPartialChoicesMark(text) {
    const raw = String(text || '');
    const idx = raw.indexOf('[[');
    if (idx >= 0 && CHOICES_MARK.startsWith(raw.slice(idx, idx + CHOICES_MARK.length))) {
      return raw.slice(0, idx).trimEnd();
    }
    const full = raw.indexOf(CHOICES_MARK);
    return full >= 0 ? raw.slice(0, full).trimEnd() : raw;
  }

  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/ı/g, 'i')
      .replace(/İ/g, 'i')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9.\s]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function svgIcon(d) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = d;
    return s;
  }

  function renderRich(el, text) {
    el.textContent = '';
    const lines = String(text || '').split('\n');
    let ul = null;
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { ul = null; continue; }
      let target;
      if (line.startsWith('• ') || line.startsWith('- ')) {
        if (!ul) {
          ul = document.createElement('ul');
          ul.className = 'dc-list';
          el.appendChild(ul);
        }
        target = document.createElement('li');
        ul.appendChild(target);
      } else {
        ul = null;
        target = document.createElement('p');
        el.appendChild(target);
      }
      const clean = line.startsWith('• ') || line.startsWith('- ') ? line.slice(2) : line;
      const parts = clean.split(/(\*\*[^*]+\*\*)/g);
      for (const seg of parts) {
        if (!seg) continue;
        if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
          const st = document.createElement('strong');
          st.textContent = seg.slice(2, -2);
          target.appendChild(st);
        } else {
          target.appendChild(document.createTextNode(seg));
        }
      }
    }
  }

  // 1. Mount Otomo Smart Web Top Ribbon
  const bar = document.createElement('div');
  bar.className = 'otomo-demo-bar';
  const left = document.createElement('div');
  left.className = 'otomo-demo-left';
  const back = document.createElement('a');
  back.className = 'otomo-demo-back';
  back.href = cfg.ribbonBackHref || '/demos/';
  back.textContent = cfg.ribbonBackLabel || '← 8 Sektör Demosu';
  const pill = document.createElement('span');
  pill.className = 'otomo-demo-pill';
  const pDot = document.createElement('i');
  pill.append(pDot, document.createTextNode(cfg.ribbonBadge || `Otomo Smart Web Canlı Demo · ${cfg.sector}`));
  left.append(back, pill);

  const right = document.createElement('div');
  right.className = 'otomo-demo-right';
  const cta = document.createElement('a');
  cta.className = 'otomo-demo-cta';
  const prefillMsg = cfg.ribbonPrefill || `${cfg.brand} (${cfg.sector}) demosundaki gibi bir Smart Web yaptırmak istiyoruz.`;
  cta.href = cfg.ribbonCtaHref || `/tr/?topic=Web&prefill=${encodeURIComponent(prefillMsg)}#contact`;
  cta.textContent = cfg.ribbonCta || 'Benim sitem de böyle olsun →';
  right.appendChild(cta);
  bar.append(left, right);
  document.body.prepend(bar);

  // 2. Interactive Booking / Reservation / Consultation Drawer
  const drawerBack = document.createElement('div');
  drawerBack.className = 'dc-drawer-backdrop';
  drawerBack.hidden = true;
  const drawer = document.createElement('div');
  drawer.className = 'dc-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');

  const dHead = document.createElement('div');
  dHead.className = 'dc-drawer-head';
  const dTitles = document.createElement('div');
  const dH3 = document.createElement('h3');
  dH3.textContent = cfg.bookingTitle || 'Hızlı Talep / Randevu';
  const dSub = document.createElement('p');
  dSub.textContent = cfg.bookingSubtitle || `${cfg.brand} ekibine doğrudan iletilir.`;
  dTitles.append(dH3, dSub);
  const dClose = document.createElement('button');
  dClose.type = 'button';
  dClose.className = 'dc-drawer-close';
  dClose.setAttribute('aria-label', 'Kapat');
  dClose.textContent = '×';
  dHead.append(dTitles, dClose);

  const dForm = document.createElement('form');
  const svcLabel = document.createElement('label');
  svcLabel.appendChild(document.createTextNode(cfg.bookingServiceLabel || 'Konu / Hizmet'));
  const svcSelect = document.createElement('select');
  (cfg.bookingOptions || ['Genel Bilgi', 'Randevu Talebi']).forEach((opt) => {
    const o = document.createElement('option');
    o.value = opt;
    o.textContent = opt;
    svcSelect.appendChild(o);
  });
  svcLabel.appendChild(svcSelect);

  const nameLabel = document.createElement('label');
  nameLabel.appendChild(document.createTextNode('Adınız Soyadınız'));
  const nameInput = document.createElement('input');
  nameInput.required = true;
  nameInput.placeholder = 'Örn. Zeynep Yılmaz';
  nameLabel.appendChild(nameInput);

  const phoneLabel = document.createElement('label');
  phoneLabel.appendChild(document.createTextNode('Telefon veya WhatsApp'));
  const phoneInput = document.createElement('input');
  phoneInput.required = true;
  phoneInput.placeholder = '+90 5XX XXX XX XX';
  phoneLabel.appendChild(phoneInput);

  const noteLabel = document.createElement('label');
  noteLabel.appendChild(document.createTextNode(cfg.bookingNoteLabel || 'Tercih ettiğiniz gün / notunuz'));
  const noteInput = document.createElement('textarea');
  noteInput.rows = 3;
  noteInput.placeholder = cfg.bookingNotePlaceholder || 'Örn. Cumartesi öğleden sonra müsaitim.';
  noteLabel.appendChild(noteInput);

  const submitBtn = document.createElement('button');
  submitBtn.type = 'submit';
  submitBtn.className = 'dc-submit-btn';
  submitBtn.textContent = cfg.bookingSubmit || 'Talebi Gönder';
  dForm.append(svcLabel, nameLabel, phoneLabel, noteLabel, submitBtn);

  const dOk = document.createElement('div');
  dOk.className = 'dc-drawer-ok';
  dOk.hidden = true;

  const dOtomo = document.createElement('div');
  dOtomo.className = 'dc-drawer-otomo';
  dOtomo.innerHTML = 'Bu form bir <strong>Otomo Smart Web</strong> demo akışıdır. Gerçek sitenizde gelen her talep anında WhatsApp, e-posta ve takviminize düşer. ';
  const dLink = document.createElement('a');
  dLink.href = cta.href;
  dLink.textContent = 'Kendi siteniz için teklif alın →';
  dOtomo.appendChild(dLink);

  drawer.append(dHead, dForm, dOk, dOtomo);
  drawerBack.appendChild(drawer);
  document.body.appendChild(drawerBack);

  function openBooking(preselect, note) {
    if (state.modalOpen) closeModal();
    dOk.hidden = true;
    dForm.hidden = false;
    if (preselect) {
      for (const opt of svcSelect.options) {
        if (normalize(opt.value).includes(normalize(preselect))) {
          svcSelect.value = opt.value;
          break;
        }
      }
    }
    if (note) noteInput.value = note;
    drawerBack.hidden = false;
    document.documentElement.classList.add('dc-lock');
    window.setTimeout(() => nameInput.focus(), 50);
  }

  function closeBooking() {
    drawerBack.hidden = true;
    if (!state.modalOpen) document.documentElement.classList.remove('dc-lock');
  }

  dClose.addEventListener('click', closeBooking);
  drawerBack.addEventListener('click', (e) => { if (e.target === drawerBack) closeBooking(); });
  dForm.addEventListener('submit', (e) => {
    e.preventDefault();
    dForm.hidden = true;
    dOk.hidden = false;
    dOk.textContent = '';
    const st = document.createElement('strong');
    st.textContent = 'Talebiniz hazırlandı!';
    const p = document.createElement('p');
    p.textContent = `Teşekkürler ${nameInput.value.trim()}. “${svcSelect.value}” talebiniz ${cfg.brand} için özetlendi — en kısa sürede ${phoneInput.value.trim()} üzerinden dönüş yapılacaktır.`;
    dOk.append(st, p);
    if (cfg.whatsapp || cfg.email) {
      const shareText = `Merhaba ${cfg.brand},\n\nHizmet: ${svcSelect.value}\nAd Soyad: ${nameInput.value.trim()}\nTelefon: ${phoneInput.value.trim()}${noteInput.value.trim() ? `\nDetay: ${noteInput.value.trim()}` : ''}`;
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.flexWrap = 'wrap';
      row.style.gap = '8px';
      row.style.marginTop = '12px';
      if (cfg.whatsapp) {
        const wa = document.createElement('a');
        wa.href = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(shareText)}`;
        wa.target = '_blank';
        wa.rel = 'noopener noreferrer';
        wa.textContent = 'WhatsApp ile Doğrudan Gönder →';
        wa.style.cssText = 'display:inline-flex;align-items:center;padding:9px 13px;border-radius:8px;background:#08b074;color:#fff;font-weight:600;font-size:12.5px;text-decoration:none';
        row.appendChild(wa);
      }
      if (cfg.email) {
        const em = document.createElement('a');
        em.href = `mailto:${cfg.email}?subject=${encodeURIComponent(`${svcSelect.value} — Talep`)}&body=${encodeURIComponent(shareText)}`;
        em.textContent = 'E-posta ile Gönder';
        em.style.cssText = 'display:inline-flex;align-items:center;padding:9px 13px;border-radius:8px;border:1px solid #0f172a;color:#0f172a;font-weight:600;font-size:12.5px;text-decoration:none';
        row.appendChild(em);
      }
      dOk.appendChild(row);
    }
  });

  // 3. Search & Smart Conversational KB Engine
  function searchDemo(query) {
    const q = normalize(query);
    if (q.length < 2) return [];
    const tokens = q.split(' ').filter(Boolean);
    const out = [];
    for (const item of cfg.index || []) {
      const hay = normalize(`${item.title} ${item.desc || ''} ${item.keywords || ''}`);
      let score = 0;
      if (hay.includes(q)) score += 10;
      for (const tok of tokens) {
        if (tok.length >= 2 && hay.includes(tok)) score += 3;
      }
      if (score > 0) out.push({ item, score });
    }
    out.sort((a, b) => b.score - a.score);
    return out.slice(0, 3).map((x) => x.item);
  }

  function resolveAnswer(query) {
    const q = normalize(query);
    let best = null;
    let bestScore = 0;
    for (const entry of cfg.kb || []) {
      let score = 0;
      for (const pat of entry.patterns || []) {
        const p = normalize(pat);
        if (p && q.includes(p)) score += p.includes(' ') ? 8 : 4;
      }
      if (score > bestScore) { bestScore = score; best = entry; }
    }
    if (best && bestScore >= 4) return best;
    return {
      reply: cfg.fallbackReply
        ? cfg.fallbackReply.replace('{query}', query)
        : `**“${query}”** hakkında sorduğunuz için teşekkürler. ${cfg.brand} uzman ekibimizin size en net bilgiyi paylaşabilmesi için hızlıca talep bırakabilir veya sitedeki ilgili bölümleri inceleyebilirsiniz.`,
      actions: [
        { label: cfg.bookingCta || 'Hızlı talep / randevu bırak', booking: true, note: query },
        ...(cfg.fallbackSection ? [{ label: cfg.fallbackSection.label, href: cfg.fallbackSection.href }] : []),
      ],
    };
  }

  function inferContextualActions(query, replyText) {
    const hay = normalize(`${query} ${replyText}`);
    let best = null;
    let bestScore = 0;
    for (const entry of cfg.kb || []) {
      let score = 0;
      for (const pat of entry.patterns || []) {
        const p = normalize(pat);
        if (p && hay.includes(p)) score += p.includes(' ') ? 8 : 4;
      }
      if (score > bestScore) { bestScore = score; best = entry; }
    }
    if (best && bestScore >= 4 && best.actions && best.actions.length > 0) {
      return best.actions.slice(0, 2);
    }
    return [
      { label: cfg.bookingCta || 'Hızlı talep / randevu bırak', booking: true, note: query },
      ...(cfg.fallbackSection ? [{ label: cfg.fallbackSection.label, href: cfg.fallbackSection.href }] : []),
    ];
  }

  // Headless Live Otomo AI Bridge (same secure postMessage protocol as otomosolutions.com)
  const bridge = {
    configured: OTOMO_KEY.indexOf('otm_') === 0,
    frame: null,
    connected: false,
    enabled: false,
    failed: false,
    conversationId: undefined,
    reqSeq: 0,
    active: null,
    pendingSend: null,
    connectTimer: null,
  };

  function postToBridge(payload) {
    if (!bridge.frame || !bridge.frame.contentWindow) return false;
    bridge.frame.contentWindow.postMessage(
      Object.assign({ source: BRIDGE_SOURCE }, payload),
      OTOMO_ORIGIN
    );
    return true;
  }

  function mountBridge() {
    if (!bridge.configured || bridge.frame) return;
    const frame = document.createElement('iframe');
    frame.src = `${OTOMO_ORIGIN}/embed?key=${encodeURIComponent(OTOMO_KEY)}&mode=bridge`;
    frame.title = `${cfg.brand} Otomo AI Bridge`;
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.position = 'fixed';
    frame.style.width = '0';
    frame.style.height = '0';
    frame.style.border = '0';
    frame.style.opacity = '0';
    frame.style.pointerEvents = 'none';
    frame.style.visibility = 'hidden';

    frame.addEventListener('load', () => {
      if (!bridge.connected) {
        window.setTimeout(() => {
          if (!bridge.connected) postToBridge({ type: 'init' });
        }, 160);
      }
    });

    bridge.frame = frame;
    document.body.appendChild(frame);
  }

  const state = {
    messages: [],
    streaming: false,
    liveConnected: false,
    modalOpen: false,
    timer: null,
    listeners: new Set(),
  };

  function emit() { state.listeners.forEach((fn) => fn()); }

  function stopLocalTimer() {
    if (state.timer) { window.clearTimeout(state.timer); state.timer = null; }
  }

  function abortBridgeRequest() {
    if (bridge.connectTimer) {
      window.clearTimeout(bridge.connectTimer);
      bridge.connectTimer = null;
    }
    if (bridge.active) {
      window.clearTimeout(bridge.active.timeoutId);
      const id = bridge.active.id;
      bridge.active = null;
      if (bridge.connected) postToBridge({ type: 'abort', requestId: id });
    }
    bridge.pendingSend = null;
  }

  function resetChat() {
    stopLocalTimer();
    abortBridgeRequest();
    bridge.conversationId = undefined;
    if (bridge.connected) postToBridge({ type: 'reset_session' });
    state.messages = [];
    state.streaming = false;
    emit();
  }

  function streamLocalFallback(q, aiMsg) {
    stopLocalTimer();
    const ans = resolveAnswer(q);
    aiMsg.text = '';
    aiMsg.actions = [];
    aiMsg.choices = [];
    aiMsg.streaming = true;
    state.streaming = true;
    emit();

    const words = ans.reply.split(/(\s+)/);
    let idx = 0;
    function tick() {
      idx = Math.min(words.length, idx + 4);
      aiMsg.text = words.slice(0, idx).join('');
      if (idx >= words.length) {
        aiMsg.streaming = false;
        aiMsg.actions = ans.actions || [];
        state.streaming = false;
        state.timer = null;
        emit();
        return;
      }
      emit();
      state.timer = window.setTimeout(tick, 22);
    }
    state.timer = window.setTimeout(tick, 90);
  }

  function dispatchBridgeSend(req) {
    bridge.pendingSend = null;
    if (bridge.connectTimer) {
      window.clearTimeout(bridge.connectTimer);
      bridge.connectTimer = null;
    }
    const timeoutId = window.setTimeout(() => {
      if (!bridge.active || bridge.active.id !== req.id) return;
      const hadDelta = bridge.active.hadDelta;
      abortBridgeRequest();
      if (!hadDelta) {
        bridge.failed = true;
        state.liveConnected = false;
        streamLocalFallback(req.query, req.msg);
      } else {
        req.msg.streaming = false;
        state.streaming = false;
        emit();
      }
    }, 30000);

    bridge.active = {
      id: req.id,
      query: req.query,
      msg: req.msg,
      timeoutId,
      hadDelta: false,
      rawStreamed: '',
    };

    postToBridge({
      type: 'send',
      requestId: req.id,
      content: req.query,
      ...(bridge.conversationId ? { conversationId: bridge.conversationId } : {}),
    });
  }

  window.addEventListener('message', (event) => {
    if (
      !bridge.frame ||
      event.origin !== OTOMO_ORIGIN ||
      event.source !== bridge.frame.contentWindow ||
      !event.data ||
      event.data.source !== BRIDGE_SOURCE
    ) {
      return;
    }
    const data = event.data;
    if (data.type === 'ready') {
      bridge.enabled = Boolean(data.enabled);
      postToBridge({ type: 'init' });
      return;
    }
    if (data.type === 'connected') {
      bridge.connected = true;
      bridge.enabled = Boolean(data.enabled);
      state.liveConnected = bridge.enabled && !bridge.failed;
      emit();
      if (bridge.pendingSend) {
        const queued = bridge.pendingSend;
        if (bridge.enabled) {
          dispatchBridgeSend(queued);
        } else {
          bridge.pendingSend = null;
          bridge.failed = true;
          state.liveConnected = false;
          streamLocalFallback(queued.query, queued.msg);
        }
      }
      return;
    }

    const active = bridge.active;
    if (!active || data.requestId !== active.id) return;

    if (data.type === 'delta' && typeof data.text === 'string') {
      active.hadDelta = true;
      active.rawStreamed += data.text;
      active.msg.text = stripPartialChoicesMark(active.rawStreamed);
      emit();
      return;
    }
    if (data.type === 'reset') {
      active.rawStreamed = '';
      active.msg.text = '';
      emit();
      return;
    }
    if (data.type === 'done') {
      window.clearTimeout(active.timeoutId);
      bridge.active = null;
      if (data.conversationId) bridge.conversationId = data.conversationId;
      const parsed = splitOtomoChoices(data.content || active.rawStreamed);
      active.msg.text = parsed.text;
      active.msg.choices = parsed.choices;
      active.msg.actions = inferContextualActions(active.query, parsed.text);
      active.msg.streaming = false;
      state.streaming = false;
      emit();
      return;
    }
    if (data.type === 'error') {
      window.clearTimeout(active.timeoutId);
      bridge.active = null;
      if (data.code === 'rate_limited') {
        active.msg.text = 'Kısa sürede çok fazla mesaj gönderildi. Birkaç saniye bekleyebilir veya doğrudan talep bırakabilirsiniz.';
        active.msg.actions = [{ label: cfg.bookingCta || 'Hızlı talep bırak', booking: true, note: active.query }];
        active.msg.streaming = false;
        state.streaming = false;
        emit();
        return;
      }
      if (data.code === 'forbidden' || data.code === 'disabled') {
        bridge.failed = true;
        state.liveConnected = false;
      }
      if (!active.hadDelta) {
        streamLocalFallback(active.query, active.msg);
      } else {
        active.msg.streaming = false;
        state.streaming = false;
        emit();
      }
    }
  });

  function ask(rawQuery) {
    const q = String(rawQuery || '').trim();
    if (!q) return;
    stopLocalTimer();
    abortBridgeRequest();

    state.messages.push({ role: 'user', text: q });
    const aiMsg = { role: 'assistant', text: '', actions: [], choices: [], streaming: true };
    state.messages.push(aiMsg);
    state.streaming = true;
    emit();

    if (bridge.configured && !bridge.failed) {
      mountBridge();
      const req = { id: `dm-${Date.now()}-${++bridge.reqSeq}`, query: q, msg: aiMsg };
      if (bridge.connected && bridge.enabled) {
        dispatchBridgeSend(req);
        return;
      }
      if (bridge.connected && !bridge.enabled) {
        bridge.failed = true;
        state.liveConnected = false;
        streamLocalFallback(q, aiMsg);
        return;
      }
      bridge.pendingSend = req;
      bridge.connectTimer = window.setTimeout(() => {
        if (!bridge.pendingSend || bridge.pendingSend.id !== req.id) return;
        bridge.pendingSend = null;
        bridge.failed = true;
        state.liveConnected = false;
        streamLocalFallback(q, aiMsg);
      }, 6500);
      return;
    }

    streamLocalFallback(q, aiMsg);
  }

  // Eagerly connect to live Otomo AI in background for instant first reply
  if (bridge.configured) mountBridge();

  function runAction(act, isModal) {
    if (isModal && state.modalOpen) closeModal();
    if (act.booking) {
      openBooking(act.service || '', act.note || '');
      return;
    }
    if (act.href && act.href.startsWith('#')) {
      const target = document.querySelector(act.href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function buildConsole(isModal) {
    const shell = document.createElement('div');
    shell.className = isModal ? 'dc-shell is-modal' : 'dc-shell';

    const head = document.createElement('div');
    head.className = 'dc-head';
    const hb = document.createElement('div');
    hb.className = 'dc-head-brand';
    const dot = document.createElement('span');
    dot.className = 'dc-dot';
    const tx = document.createElement('div');
    const st = document.createElement('strong');
    st.textContent = cfg.consoleTitle || `${cfg.brand} Akıllı Asistan`;
    const sp = document.createElement('span');
    sp.textContent = bridge.configured ? 'Otomo AI · Canlı Arama & Yanıt' : 'Otomo Smart Web · Canlı Arama & AI';
    tx.append(st, sp);
    hb.append(dot, tx);

    const tools = document.createElement('div');
    tools.className = 'dc-tools';
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'dc-icon-btn';
    resetBtn.title = 'Yeni sohbet';
    resetBtn.hidden = true;
    resetBtn.appendChild(svgIcon('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'));
    resetBtn.addEventListener('click', () => {
      resetChat();
      input.focus();
    });
    tools.appendChild(resetBtn);

    if (isModal) {
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'dc-icon-btn';
      closeBtn.title = 'Kapat (Esc)';
      closeBtn.appendChild(svgIcon('<path d="M6 6l12 12M18 6 6 18"/>'));
      closeBtn.addEventListener('click', closeModal);
      tools.appendChild(closeBtn);
    } else {
      const expBtn = document.createElement('button');
      expBtn.type = 'button';
      expBtn.className = 'dc-icon-btn';
      expBtn.textContent = SHORTCUT;
      expBtn.title = `Büyüt (${SHORTCUT})`;
      expBtn.addEventListener('click', () => openModal());
      tools.appendChild(expBtn);
    }
    head.append(hb, tools);

    const stage = document.createElement('div');
    stage.className = 'dc-stage';
    stage.setAttribute('aria-live', 'polite');

    const form = document.createElement('form');
    form.className = 'dc-form';
    const matches = document.createElement('div');
    matches.className = 'dc-matches';
    matches.hidden = true;

    const wrap = document.createElement('div');
    wrap.className = 'dc-input-wrap';
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'dc-input';
    input.autocomplete = 'off';
    input.placeholder = cfg.placeholder || 'Sitede ara veya doğrudan soru sor…';
    const sendBtn = document.createElement('button');
    sendBtn.type = 'submit';
    sendBtn.className = 'dc-send';
    sendBtn.textContent = 'Sor →';
    wrap.append(input, sendBtn);
    form.append(matches, wrap);

    function clearMatches() { matches.hidden = true; matches.textContent = ''; }

    input.addEventListener('input', () => {
      const v = input.value.trim();
      if (v.length < 2) { clearMatches(); return; }
      const hits = searchDemo(v);
      matches.textContent = '';
      if (hits.length > 0) {
        const lbl = document.createElement('div');
        lbl.className = 'dc-m-label';
        lbl.textContent = 'Sayfada hızlı geçiş';
        matches.appendChild(lbl);
        hits.forEach((h) => {
          const row = document.createElement('button');
          row.type = 'button';
          row.className = 'dc-m-row';
          const main = document.createElement('span');
          main.textContent = h.title;
          if (h.desc) {
            const sm = document.createElement('small');
            sm.textContent = h.desc;
            main.appendChild(sm);
          }
          row.append(main, document.createTextNode('→'));
          row.addEventListener('click', () => {
            input.value = '';
            clearMatches();
            runAction({ href: h.href, booking: h.booking, service: h.service }, isModal);
          });
          matches.appendChild(row);
        });
      }
      const askRow = document.createElement('button');
      askRow.type = 'button';
      askRow.className = 'dc-m-row dc-m-ask';
      const askSp = document.createElement('span');
      askSp.textContent = `Asistana sor: “${v}”`;
      const kbd = document.createElement('kbd');
      kbd.textContent = 'Enter ↵';
      askRow.append(askSp, kbd);
      askRow.addEventListener('click', () => {
        const q = input.value.trim();
        input.value = '';
        clearMatches();
        ask(q);
      });
      matches.appendChild(askRow);
      matches.hidden = false;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = '';
      clearMatches();
      ask(q);
    });

    const foot = document.createElement('div');
    foot.className = 'dc-foot';
    foot.innerHTML = `<span>Site içi arama + yapay zekâ asistanı · Kısayol: ${SHORTCUT}</span><span>Otomo Smart Web</span>`;

    shell.append(head, stage, form, foot);

    function sync() {
      resetBtn.hidden = state.messages.length === 0;
      sp.textContent = state.liveConnected
        ? 'Otomo AI · Canlı'
        : bridge.configured && !bridge.failed
          ? 'Otomo AI · Bağlanıyor…'
          : 'Otomo Smart Web · Canlı Arama & AI';
      stage.textContent = '';
      if (state.messages.length === 0) {
        const w = document.createElement('div');
        w.className = 'dc-welcome';
        renderRich(w, cfg.welcome);
        stage.appendChild(w);
        const cg = document.createElement('div');
        cg.className = 'dc-chips';
        (cfg.chips || []).forEach((chip) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'dc-chip';
          b.textContent = chip.label;
          b.addEventListener('click', () => {
            input.value = '';
            clearMatches();
            ask(chip.prompt || chip.label);
          });
          cg.appendChild(b);
        });
        stage.appendChild(cg);
        return;
      }

      state.messages.forEach((m) => {
        const row = document.createElement('div');
        row.className = 'dc-msg ' + (m.role === 'user' ? 'is-user' : 'is-ai');
        const bub = document.createElement('div');
        bub.className = 'dc-bubble' + (m.streaming ? ' is-streaming' : '');
        if (m.role === 'user') bub.textContent = m.text;
        else if (!m.text && m.streaming) bub.textContent = 'Yanıt hazırlanıyor…';
        else renderRich(bub, m.text);
        row.appendChild(bub);
        if (!m.streaming && m.choices && m.choices.length > 0) {
          const chRow = document.createElement('div');
          chRow.className = 'dc-chips';
          chRow.style.marginTop = '8px';
          m.choices.forEach((ch) => {
            const cb = document.createElement('button');
            cb.type = 'button';
            cb.className = 'dc-chip';
            cb.textContent = ch.label;
            cb.addEventListener('click', () => ask(ch.send));
            chRow.appendChild(cb);
          });
          row.appendChild(chRow);
        }
        if (!m.streaming && m.actions && m.actions.length > 0) {
          const ar = document.createElement('div');
          ar.className = 'dc-actions';
          m.actions.forEach((act, idx) => {
            const ab = document.createElement('button');
            ab.type = 'button';
            ab.className = 'dc-act-btn' + (idx === 0 && act.booking ? ' is-primary' : '');
            ab.textContent = act.label + ' →';
            ab.addEventListener('click', () => runAction(act, isModal));
            ar.appendChild(ab);
          });
          row.appendChild(ar);
        }
        stage.appendChild(row);
      });
      stage.scrollTop = stage.scrollHeight;
    }

    state.listeners.add(sync);
    sync();
    return { shell, input };
  }

  // Mount Full Hero Console OR Compact Inline Spotlight Bar
  const heroSlot = document.querySelector('[data-demo-console]');
  const barSlot = document.querySelector('[data-demo-bar]');
  const primaryAnchor = heroSlot || barSlot;
  if (heroSlot) {
    heroSlot.textContent = '';
    heroSlot.appendChild(buildConsole(false).shell);
  }
  if (barSlot) {
    barSlot.textContent = '';
    const wrap = document.createElement('div');
    wrap.className = 'dc-bar-wrap';
    const bForm = document.createElement('form');
    bForm.className = 'dc-bar-form';
    const bDot = document.createElement('span');
    bDot.className = 'dc-dot';
    const bInput = document.createElement('input');
    bInput.type = 'text';
    bInput.className = 'dc-bar-input';
    bInput.autocomplete = 'off';
    bInput.placeholder = cfg.placeholder || 'Sitede ara veya asistana sor…';
    const bBtn = document.createElement('button');
    bBtn.type = 'submit';
    bBtn.className = 'dc-bar-btn';
    bBtn.textContent = cfg.barButton || 'Sor →';
    bForm.append(bDot, bInput, bBtn);
    bForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = bInput.value.trim();
      bInput.value = '';
      openModal(q || undefined);
    });
    wrap.appendChild(bForm);

    if (cfg.chips && cfg.chips.length > 0) {
      const bChips = document.createElement('div');
      bChips.className = 'dc-bar-chips';
      cfg.chips.forEach((chip) => {
        const cb = document.createElement('button');
        cb.type = 'button';
        cb.className = 'dc-bar-chip';
        cb.textContent = chip.label;
        cb.addEventListener('click', () => openModal(chip.prompt || chip.label));
        bChips.appendChild(cb);
      });
      wrap.appendChild(bChips);
    }
    barSlot.appendChild(wrap);
  }

  // Mount Modal Console
  const backdrop = document.createElement('div');
  backdrop.className = 'dc-backdrop';
  backdrop.hidden = true;
  const modalBuilt = buildConsole(true);
  modalBuilt.shell.setAttribute('role', 'dialog');
  modalBuilt.shell.setAttribute('aria-modal', 'true');
  modalBuilt.shell.setAttribute('aria-label', cfg.consoleTitle || `${cfg.brand} Asistanı`);
  backdrop.appendChild(modalBuilt.shell);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeModal(); });
  document.body.appendChild(backdrop);

  function openModal(initialPrompt) {
    state.modalOpen = true;
    backdrop.hidden = false;
    document.documentElement.classList.add('dc-lock');
    updateDock();
    if (initialPrompt) ask(initialPrompt);
    window.setTimeout(() => modalBuilt.input.focus(), 50);
  }

  function closeModal() {
    state.modalOpen = false;
    backdrop.hidden = true;
    if (drawerBack.hidden) document.documentElement.classList.remove('dc-lock');
    updateDock();
  }

  // Mount Floating Bottom-Center Smart Dock
  const dock = document.createElement('div');
  dock.className = 'dc-dock';
  const dockBtn = document.createElement('button');
  dockBtn.type = 'button';
  dockBtn.className = 'dc-dock-btn';
  const dDot = document.createElement('span');
  dDot.className = 'dc-dot';
  const dTxt = document.createElement('span');
  dTxt.className = 'dc-dock-text';
  dTxt.textContent = cfg.dockText || cfg.placeholder || `${cfg.brand} hakkında ara veya sor…`;
  const dKbd = document.createElement('kbd');
  dKbd.className = 'dc-dock-kbd';
  dKbd.textContent = SHORTCUT;
  const dGo = document.createElement('span');
  dGo.className = 'dc-dock-go';
  dGo.appendChild(svgIcon('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/>'));
  dockBtn.append(dDot, dTxt, dKbd, dGo);
  dockBtn.addEventListener('click', () => openModal());
  dock.appendChild(dockBtn);
  document.body.appendChild(dock);

  function updateDock() {
    if (state.modalOpen) { dock.classList.remove('is-visible'); return; }
    if (!primaryAnchor) { dock.classList.add('is-visible'); return; }
    const rect = primaryAnchor.getBoundingClientRect();
    const visible = rect.bottom > 90 && rect.top < window.innerHeight;
    dock.classList.toggle('is-visible', !visible);
  }
  window.addEventListener('scroll', updateDock, { passive: true });
  window.addEventListener('resize', updateDock, { passive: true });
  updateDock();

  // Wire page CTA buttons
  document.querySelectorAll('[data-open-booking]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openBooking(el.getAttribute('data-open-booking') || '');
    });
  });
  document.querySelectorAll('[data-open-console]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(el.getAttribute('data-open-console') || '');
    });
  });

  window.DEMO_OPEN_BOOKING = openBooking;
  window.DEMO_OPEN_CONSOLE = openModal;

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.modalOpen) closeModal();
      else openModal();
    } else if (e.key === 'Escape') {
      if (!drawerBack.hidden) closeBooking();
      else if (state.modalOpen) closeModal();
    }
  });
})();
