// Search, error recognition and the support message. No DOM here, so Node can test all of it.
(() => {
  // Arabic is written with and without hamza, diacritics and the dotted final letters. All forms must match.
  const normalize = (text) => text.toLowerCase().normalize('NFKC')
    .replace(/[\u0640\u064b-\u065f]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}_]+/gu, ' ').trim();

  const tokens = (text) => normalize(text).split(' ').filter(Boolean);
  const bare = (word) => (/^ال.{3,}/.test(word) ? word.slice(2) : word);

  function searchGuides(guides, query, category = 'all') {
    const words = tokens(query).map(bare);
    return guides.filter((guide) => {
      if (category !== 'all' && guide.category !== category) return false;
      const text = normalize([...guide.title, ...guide.steps.flat(), guide.keywords].join(' '));
      return words.every((word) => text.includes(word));
    });
  }

  // An exact code wins. Otherwise the pasted message is compared with the words of each known message.
  function findErrors(errors, message) {
    const text = normalize(message);
    if (!text) return { exact: false, matches: [] };
    const named = errors.filter(({ code }) => text.split(' ').includes(code));
    if (named.length) return { exact: true, matches: named };
    const pasted = new Set(tokens(message).map(bare));
    const scored = errors.map((error) => {
      const scores = [/[a-z]/, /[\u0600-\u06ff]/].map((script) => {
        const words = [...new Set(tokens(error.words).filter((word) => script.test(word)).map(bare))];
        return words.filter((word) => pasted.has(word)).length / words.length;
      });
      return { error, score: Math.max(...scores) };
    }).filter(({ score }) => score >= 0.6).sort((a, b) => b.score - a.score);
    const best = scored[0]?.score;
    return { exact: scored.length > 0 && best === 1 && scored[1]?.score !== 1, matches: scored.filter(({ score }) => score >= best - 0.15).slice(0, 3).map(({ error }) => error) };
  }

  const SECRETS = [
    /\b(?:sk|pk|rk)-[\w-]{12,}/i,
    /\bAIza[\w-]{20,}/,
    /\bgh[pousr]_\w{20,}/,
    /\beyJ[\w-]{10,}\.[\w-]{10,}/,
    /(?:password|passcode|كلمة (?:المرور|السر))\s*[:=：]\s*\S{4,}/i,
    /(?:recovery (?:words|phrase)|كلمات الاسترداد)\s*[:=：]\s*\S+/i,
  ];
  const hasSecret = (text) => SECRETS.some((pattern) => pattern.test(text));

  function supportMessage(fields) {
    const line = (label, value) => `${label}: ${value.trim() || '[not provided]'}`;
    return [
      'Hello TensorPass support,', '',
      line('Topic', fields.topic),
      line('Device and browser', fields.device),
      line('Error message', fields.error), '',
      'Steps to reproduce:', fields.steps.trim() || '[not provided]', '',
      line('Expected', fields.expected),
      line('Actual', fields.actual), '',
      'Thank you.',
    ].join('\n');
  }

  function describeDevice(agent) {
    const system = /iPhone|iPad/.test(agent) ? 'iOS' : /Android/.test(agent) ? 'Android'
      : /Windows/.test(agent) ? 'Windows' : /Mac OS X/.test(agent) ? 'macOS' : /Linux/.test(agent) ? 'Linux' : '';
    const browser = [['Edge', /Edg\w*\/(\d+)/], ['Opera', /OPR\/(\d+)/], ['Samsung Internet', /SamsungBrowser\/(\d+)/],
      ['Firefox', /(?:Firefox|FxiOS)\/(\d+)/], ['Chrome', /(?:Chrome|CriOS)\/(\d+)/], ['Safari', /Version\/(\d+).*Safari/]]
      .map(([name, pattern]) => [name, agent.match(pattern)?.[1]]).find(([, version]) => version);
    return [browser?.join(' '), system].filter(Boolean).join(', ');
  }

  globalThis.WASL_LOGIC = { normalize, searchGuides, findErrors, hasSecret, supportMessage, describeDevice };
})();
