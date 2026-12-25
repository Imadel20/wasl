// The assistant: answers from the guides through AI Connect, on the visitor's own AI account.
(() => {
  const { guides, errors, ui, status: words } = globalThis.WASL_CONTENT;
  const { text, make, errorCard, language, onLanguage } = globalThis.WASL_PAGE;
  const { siteKey, sdkPath } = globalThis.WASL_CONFIG;
  const $ = (id) => document.getElementById(id);
  const KEPT_MESSAGES = 6;
  const ACCOUNTS = { tensorpass: 'TensorPass', openrouter: 'OpenRouter' };

  let sdk = null;
  let client = null;
  let history = [];
  let running = null;

  function instructions() {
    const notes = guides.map((guide) => `# ${text(guide.title)}\n${text(guide.steps).join('\n')}`);
    const codes = errors.map((error) => `${error.code}: ${text(error.cause)} ${text(error.fix)}`);
    return [
      `You are the help assistant of Wasl, an independent guide for TensorPass users. Answer in ${language() ? 'English' : 'Arabic'}.`,
      'Use only the notes below. Keep answers short, as numbered steps when there are several. Write plain text, without Markdown.',
      'When the notes do not cover the question, say so and point to https://tensorpass.app/help.',
      'Never ask for passwords, verification codes, API keys or recovery words.',
      '', ...notes, '', 'Error codes:', ...codes,
    ].join('\n');
  }

  // The session that answers: the visitor's account, or TensorPass's free answers while there is none.
  function sessionOf(state) {
    return state?.status === 'connected' ? state.session : state?.free?.session ?? null;
  }

  function render() {
    const state = client?.state ?? { status: 'offline' };
    const known = state.free?.session ? words.free : words[state.status] ?? words.error;
    $('ai-status').textContent = text(known) + (state.status === 'connected' ? state.providerName : '');
    const buttons = [];
    if (state.status === 'noWallet') {
      for (const account of client.webAccounts) {
        const button = make('button', { type: 'button', textContent: text(ui.aiSignIn) + (ACCOUNTS[account] ?? account) });
        button.onclick = () => client.signIn(account).catch(showFailure);
        buttons.push(button);
      }
    }
    if (state.status === 'disconnected' || state.status === 'error') {
      const button = make('button', { type: 'button', className: 'primary', textContent: text(ui.aiConnect) });
      button.onclick = () => client.connect().catch(showFailure);
      buttons.push(button);
    }
    const reason = errors.find(({ code }) => code === (state.code ?? state.free?.ended));
    if (reason) buttons.push(errorCard(reason));
    $('ai-connect').replaceChildren(...buttons);
    $('ai-form').hidden = !sessionOf(state);
    $('ai-privacy').textContent = text(state.free?.session ? ui.aiFreePrivacy : ui.aiPrivacy);
  }

  function showFailure() {
    $('ai-status').textContent = text(words.error);
  }

  function addMessage(author, content) {
    const body = make('span', { textContent: content, dir: 'auto' });
    const message = make('div', { className: 'message' }, make('strong', { textContent: text(author) }), body);
    $('ai-log').append(message);
    return { message, body };
  }

  // The answer shows as plain text, so the emphasis marks some models add anyway are taken out.
  const plain = (answer) => answer.replace(/\*\*|__|^#+ /gm, '');

  function setRunning(controller) {
    running = controller;
    $('ai-send').disabled = Boolean(controller);
    $('ai-stop').hidden = !controller;
    $('ai-clear').hidden = Boolean(controller) || !$('ai-log').childElementCount;
  }

  async function ask(question) {
    const controller = new AbortController();
    addMessage(ui.you, question);
    const answer = addMessage(ui.assistant, text(ui.aiThinking));
    setRunning(controller);
    let streamed = '';
    const asked = { role: 'user', content: question };
    try {
      const added = await sdk.runConversation({
        session: sessionOf(client.state),
        messages: [{ role: 'system', content: instructions() }, ...history, asked],
        signal: controller.signal,
        onText: (piece) => {
          if (controller.signal.aborted) return;
          streamed += piece;
          answer.body.textContent = plain(streamed);
        },
      });
      const final = sdk.finalAnswer(added)?.content;
      if (!final) throw new Error('empty answer');
      answer.body.textContent = plain(final);
      history = [...history, asked, { role: 'assistant', content: final }].slice(-KEPT_MESSAGES);
    } catch (error) {
      if (controller.signal.aborted) {
        answer.body.textContent = [plain(streamed), text(ui.aiStopped)].filter(Boolean).join('\n\n');
      } else {
        const reason = errors.find(({ code }) => code === sdk.failureCodeOf(error));
        answer.body.textContent = text(ui.aiFailed);
        if (reason) answer.message.append(errorCard(reason));
      }
    } finally {
      if (running === controller) setRunning(null);
    }
  }

  $('ai-form').onsubmit = (event) => {
    event.preventDefault();
    const question = $('ai-question').value.trim();
    if (!question || running || !sessionOf(client?.state)) return;
    $('ai-question').value = '';
    ask(question);
  };
  $('ai-stop').onclick = () => running?.abort();
  $('ai-clear').onclick = () => { history = []; $('ai-log').replaceChildren(); setRunning(null); };

  async function start() {
    onLanguage(render);
    render();
    if (!siteKey) return;
    try {
      sdk = await import(sdkPath);
      client = new sdk.AiConnect({ siteKey });
      client.subscribe(render);
      render();
    } catch {
      showFailure();
    }
  }
  start();
})();
