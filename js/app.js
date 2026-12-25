// The page: language, theme, guides, the step by step check, the error finder and the support message.
(() => {
  const { BASE, categories, guides, errors, diagnosis, ui } = globalThis.WASL_CONTENT;
  const { searchGuides, findErrors, hasSecret, supportMessage, describeDevice } = globalThis.WASL_LOGIC;
  const $ = (id) => document.getElementById(id);

  // A browser may refuse storage, and the page works without it.
  const saved = {
    get: (key) => { try { return localStorage.getItem(`wasl-${key}`); } catch { return null; } },
    set: (key, value) => { try { localStorage.setItem(`wasl-${key}`, value); } catch { /* not kept */ } },
  };

  let language = saved.get('language') === 'en' ? 1 : 0;
  let category = 'all';
  let trail = ['start'];
  const listeners = [];
  const text = (pair) => pair[language];

  function make(tag, properties = {}, ...children) {
    const element = Object.assign(document.createElement(tag), properties);
    element.append(...children);
    return element;
  }

  async function copyText(value, button) {
    let done = true;
    try { await navigator.clipboard.writeText(value); } catch { done = false; }
    const before = button.textContent;
    button.textContent = text(done ? ui.copied : ui.copyFailed);
    setTimeout(() => { button.textContent = before; }, 2000);
  }

  // Guides

  function guideCard(guide) {
    const link = make('a', { href: BASE + guide.source, target: '_blank', rel: 'noopener', textContent: text(ui.source) });
    const copy = make('button', { type: 'button', textContent: text(ui.copyLink) });
    copy.onclick = () => copyText(`${location.href.split('#')[0]}#${guide.id}`, copy);
    const stuck = make('button', { type: 'button', textContent: text(ui.stillStuck) });
    stuck.onclick = () => openSupport({ topic: guide.title[1] });
    return make('details', { id: guide.id },
      make('summary', {}, make('span', { textContent: text(guide.title) })),
      make('ol', {}, ...text(guide.steps).map((step) => make('li', { textContent: step }))),
      make('div', { className: 'bar' }, link, copy, stuck));
  }

  function renderGuides() {
    const found = searchGuides(guides, $('search').value, category);
    $('list').replaceChildren(...found.map(guideCard));
    $('count').textContent = found.length ? text(ui.count) + found.length : text(ui.none);
  }

  function renderCategories() {
    $('categories').replaceChildren(...Object.entries(categories).map(([id, name]) => {
      const button = make('button', { type: 'button', textContent: text(name) });
      button.setAttribute('aria-pressed', String(id === category));
      button.onclick = () => {
        category = id;
        renderCategories();
        renderGuides();
        $('categories').querySelector('[aria-pressed="true"]').focus();
      };
      return button;
    }));
  }

  function openGuide(id) {
    if (!guides.some((guide) => guide.id === id)) return;
    document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());
    category = 'all';
    $('search').value = '';
    renderCategories();
    renderGuides();
    const card = $(id);
    card.open = true;
    card.scrollIntoView({ block: 'start' });
    card.querySelector('summary').focus({ preventScroll: true });
  }

  // The step by step check

  function renderDiagnosis() {
    const step = diagnosis[trail.at(-1)];
    const choices = step.options.map((option) => {
      const button = make('button', { type: 'button', textContent: text(option.label) });
      button.onclick = () => {
        if (option.next) { trail.push(option.next); renderDiagnosis(); $('diagnose-body').querySelector('button').focus(); }
        else if (option.errors) { $('diagnose').close(); $('errors').showModal(); }
        else openGuide(option.guide);
      };
      return button;
    });
    const back = make('button', { type: 'button', textContent: text(ui.back), hidden: trail.length === 1 });
    back.onclick = () => { trail.pop(); renderDiagnosis(); };
    $('diagnose-body').replaceChildren(make('h3', { textContent: text(step.ask) }), make('div', { className: 'choices' }, ...choices), back);
  }

  // The error finder

  function errorCard(error) {
    const card = make('div', { className: 'result' },
      make('code', { textContent: error.code, dir: 'ltr' }),
      make('p', { textContent: text(error.cause) }),
      make('p', {}, make('strong', { textContent: `${text(ui.fix)}: ` }), text(error.fix)));
    if (error.guide) {
      const open = make('button', { type: 'button', textContent: text(ui.openGuide) });
      open.onclick = () => openGuide(error.guide);
      card.append(open);
    }
    return card;
  }

  function renderErrors() {
    const message = $('error-text').value;
    const { exact, matches } = findErrors(errors, message);
    const parts = matches.map(errorCard);
    if (matches.length && !exact) parts.unshift(make('h3', { textContent: text(ui.errorGuess) }));
    if (!matches.length && message.trim()) {
      const ask = make('button', { type: 'button', textContent: text(ui.supportTitle) });
      ask.onclick = () => openSupport({ error: message.trim() });
      parts.push(make('div', { className: 'result' }, make('p', { textContent: text(ui.errorNone) }), ask));
    }
    $('error-result').replaceChildren(...parts);
  }

  // The support message

  const form = $('support-form');

  function renderSupport() {
    const message = supportMessage(Object.fromEntries(new FormData(form)));
    const secret = hasSecret(message);
    $('preview').textContent = message;
    $('secret').hidden = !secret;
    $('copy').disabled = secret;
    $('email').hidden = secret;
    const subject = form.elements.topic.value.trim() || 'Support request';
    $('email').href = `mailto:hello@tensorpass.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  }

  function openSupport(fields = {}) {
    document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());
    if (!form.elements.device.value) form.elements.device.value = describeDevice(navigator.userAgent);
    for (const [name, value] of Object.entries(fields)) form.elements[name].value = value;
    renderSupport();
    $('support').showModal();
  }

  // Language and theme

  function render() {
    document.documentElement.lang = language ? 'en' : 'ar';
    document.documentElement.dir = language ? 'ltr' : 'rtl';
    document.title = text(ui.title);
    document.querySelectorAll('[data-text]').forEach((element) => { element.textContent = text(ui[element.dataset.text]); });
    for (const [id, words] of [['search', ui.search], ['ai-question', ui.aiPlaceholder], ['error-text', ui.errorSample]]) $(id).placeholder = text(words);
    $('search').setAttribute('aria-label', text(ui.search));
    $('ai-question').setAttribute('aria-label', text(ui.aiPlaceholder));
    $('theme').setAttribute('aria-label', text(ui.theme));
    $('theme').title = text(ui.theme);
    const open = $('list').querySelector('details[open]')?.id;
    renderCategories();
    renderGuides();
    if (open && $(open)) $(open).open = true;
    renderDiagnosis();
    renderErrors();
    listeners.forEach((listener) => listener());
  }

  const dark = saved.get('theme') ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = dark;
  $('theme').onclick = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    saved.set('theme', next);
  };
  $('language').onclick = () => { language = 1 - language; saved.set('language', language ? 'en' : 'ar'); render(); };
  $('search').oninput = renderGuides;
  $('error-text').oninput = renderErrors;
  form.oninput = renderSupport;
  form.onsubmit = (event) => event.preventDefault();
  $('copy').onclick = () => copyText($('preview').textContent, $('copy'));
  document.querySelectorAll('[data-open]').forEach((button) => {
    button.onclick = () => {
      if (button.dataset.open === 'support') { openSupport(); return; }
      if (button.dataset.open === 'diagnose') { trail = ['start']; renderDiagnosis(); }
      $(button.dataset.open).showModal();
    };
  });
  document.querySelectorAll('[data-close]').forEach((button) => { button.onclick = () => button.closest('dialog').close(); });
  addEventListener('hashchange', () => openGuide(location.hash.slice(1)));

  render();
  openGuide(location.hash.slice(1));

  globalThis.WASL_PAGE = { text, make, errorCard, language: () => language, onLanguage: (listener) => listeners.push(listener) };
})();
