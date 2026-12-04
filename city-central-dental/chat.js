/* After-Hours Desk demo chat UI. Runs entirely in the browser.
   No network calls, no storage: callback requests live only in a JS variable and vanish on reload. */
(function () {
  const AHD = window.AHD;
  const panel = document.getElementById('chatPanel');
  const launcher = document.getElementById('chatLauncher');
  const body = document.getElementById('chatBody');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatText');
  const closeBtn = document.getElementById('chatClose');
  const chips = document.getElementById('quickChips');
  const tpl = document.getElementById('callbackTemplate');

  const demoCallbacks = []; // in-memory only
  window.__AHD_DEMO_CALLBACKS__ = demoCallbacks; // exposed for demo testing only

  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function addUser(text) {
    const d = document.createElement('div');
    d.className = 'msg user';
    d.textContent = text;
    body.appendChild(d);
    scrollDown();
  }

  function addBot(res) {
    const d = document.createElement('div');
    d.className = 'msg bot' + (res.type === 'urgent' ? ' urgent' : res.type === 'clinical' ? ' clinical' : '');
    d.textContent = res.text;
    const links = [].concat(res.actions || [], res.links || []);
    if (links.length) {
      const wrap = document.createElement('div');
      wrap.className = 'inline-links';
      links.forEach((l) => {
        const a = document.createElement('a');
        a.href = l.url; a.textContent = l.label;
        if (!l.url.startsWith('tel:')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        wrap.appendChild(a);
      });
      d.appendChild(wrap);
    }
    if (res.offerCallback) {
      const wrap = document.createElement('div');
      wrap.className = 'inline-links';
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'cb-link'; b.textContent = 'Request a callback (demo)';
      b.addEventListener('click', showCallbackForm);
      wrap.appendChild(b);
      d.appendChild(wrap);
    }
    if (res.sources && res.sources.length) {
      const s = document.createElement('span');
      s.className = 'sources';
      s.appendChild(document.createTextNode('Source: '));
      res.sources.forEach((src, i) => {
        const a = document.createElement('a');
        a.href = src.url; a.textContent = src.label; a.target = '_blank'; a.rel = 'noopener noreferrer';
        s.appendChild(a);
        if (i < res.sources.length - 1) s.appendChild(document.createTextNode(', '));
      });
      d.appendChild(s);
    }
    body.appendChild(d);
    scrollDown();
    return d;
  }

  function showCallbackForm() {
    if (body.querySelector('.callback-form')) { body.querySelector('.callback-form input').focus(); return; }
    const node = tpl.content.firstElementChild.cloneNode(true);
    node.classList.add('is-open');
    body.appendChild(node);
    const err = node.querySelector('.cb-error');
    node.querySelector('[data-cancel]').addEventListener('click', () => node.remove());
    node.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = node.name.value.trim();
      const email = node.email.value.trim();
      const reason = node.reason.value.trim();
      const phone = node.phone ? node.phone.value.trim() : '';
      if (!name || !email || !reason) { err.textContent = 'Please fill in your name, email and the reason.'; err.hidden = false; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Please enter a valid email address.'; err.hidden = false; return; }
      if (phone && phone.replace(/\D/g, '').length < 8) { err.textContent = 'If you add a phone number, it needs at least 8 digits (or leave it blank).'; err.hidden = false; return; }
      demoCallbacks.push({ name, email, reason, phone, at: new Date().toISOString() });
      node.remove();
      const r = document.createElement('div');
      r.className = 'cb-receipt';
      const t = document.createElement('strong');
      t.textContent = 'Demo callback request received (not sent anywhere)';
      r.appendChild(t);
      r.appendChild(document.createElement('br'));
      r.appendChild(document.createTextNode(`Name: ${name}\nEmail: ${email}\nReason: ${reason}` + (phone ? `\nPhone: ${phone}` : '')));
      r.style.whiteSpace = 'pre-wrap';
      const n = document.createElement('p');
      n.className = 'fine';
      n.style.margin = '8px 0 0';
      n.textContent = 'In a live version this would be emailed to the clinic, and they could reply to you by email. In this demo it stays in this browser tab only and disappears when the page is reloaded.';
      r.appendChild(n);
      body.appendChild(r);
      scrollDown();
    });
    node.querySelector('input').focus();
    scrollDown();
  }

  function handle(text) {
    const q = (text || '').trim();
    if (!q) return;
    addUser(q);
    const res = AHD.answer(q);
    addBot(res);
    if (res.openCallback) showCallbackForm();
  }

  function openChat() {
    panel.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    if (!body.dataset.greeted) {
      body.dataset.greeted = '1';
      addBot({
        type: 'greeting',
        text: 'Hi! I’m the After-Hours Desk demo for ' + AHD.CLINIC.name + ' (unofficial, not affiliated).\n\nI answer only from their public website: ' + (AHD.CLINIC.topics || 'opening hours, location, contact details, offers, health funds, services and booking') + '. I can’t give clinical advice.\n\nDemo only: any callback details you enter are not sent or stored.',
        sources: [],
      });
    }
    input.focus();
  }
  function closeChat() { panel.hidden = true; launcher.setAttribute('aria-expanded', 'false'); }

  launcher.addEventListener('click', () => (panel.hidden ? openChat() : closeChat()));
  closeBtn.addEventListener('click', closeChat);
  document.querySelectorAll('[data-open-chat]').forEach((b) => b.addEventListener('click', openChat));
  form.addEventListener('submit', (e) => { e.preventDefault(); handle(input.value); input.value = ''; });
  chips.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-q]');
    if (b) handle(b.dataset.q);
  });
})();
