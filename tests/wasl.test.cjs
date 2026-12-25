const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

require('../js/content.js');
require('../js/logic.js');
const { categories, guides, errors, diagnosis, ui, status } = globalThis.WASL_CONTENT;
const { searchGuides, findErrors, hasSecret, supportMessage, describeDevice } = globalThis.WASL_LOGIC;
const ids = new Set(guides.map((guide) => guide.id));
const first = (query) => searchGuides(guides, query).map((guide) => guide.id);
const filled = (pair) => pair.length === 2 && pair.every((words) => words.length > 0);

test('every text exists in both languages', () => {
  for (const guide of guides) {
    assert.ok(filled(guide.title), guide.id);
    assert.equal(guide.steps[0].length, guide.steps[1].length, `${guide.id} has the same steps in both languages`);
    assert.ok(categories[guide.category], guide.id);
  }
  for (const error of errors) assert.ok(filled(error.cause) && filled(error.fix), error.code);
  for (const [key, pair] of Object.entries({ ...ui, ...status })) assert.ok(filled(pair), key);
});

test('every text the page names exists', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  for (const [, key] of html.matchAll(/data-text="(\w+)"/g)) assert.ok(ui[key], key);
});

test('ids are unique and every link inside the content leads somewhere', () => {
  assert.equal(ids.size, guides.length);
  assert.equal(new Set(errors.map(({ code }) => code)).size, errors.length);
  for (const error of errors) assert.ok(error.guide === null || ids.has(error.guide), error.code);
  for (const step of Object.values(diagnosis)) {
    for (const option of step.options) assert.ok(diagnosis[option.next] || ids.has(option.guide) || option.errors, option.label[1]);
  }
});

test('search accepts the ways Arabic is really typed', () => {
  for (const query of ['ايفون', 'أيفون', 'الآيفون']) assert.ok(first(query).includes('install-iphone'), query);
  for (const query of ['اندرويد', 'أندرويد', 'android']) assert.ok(first(query).includes('install-android'), query);
  for (const query of ['كلمة السر', 'كلمه السر', 'password']) assert.ok(first(query).includes('forgot-password'), query);
  assert.deepEqual(first('zzzz'), []);
  assert.equal(first('').length, guides.length);
  assert.ok(searchGuides(guides, '', 'account').every((guide) => guide.category === 'account'));
});

test('the error finder reads a code or a message in either language', () => {
  const code = (message) => findErrors(errors, message).matches[0]?.code;
  assert.equal(code('Error: wallet_locked (403)'), 'wallet_locked');
  assert.equal(code('AI Wallet was updated. Reload this page to keep using it.'), 'wallet_updated');
  assert.equal(code('لم يبقَ رصيد في حساب ChatGPT الخاص بك. أضف رصيدًا لدى ChatGPT'), 'account_no_credit');
  assert.equal(code('the weather is nice today'), undefined);
  assert.equal(code(''), undefined);
});

test('secrets are caught and ordinary messages are not', () => {
  assert.ok(hasSecret('key sk-abc123def456ghi789'));
  assert.ok(hasSecret('password: hunter22'));
  assert.ok(hasSecret('كلمة المرور: 12345678'));
  assert.ok(!hasSecret('I forgot my password and the wallet is locked'));
  assert.ok(!hasSecret('نسيت كلمة المرور'));
});

test('the support message keeps what was typed and marks what is missing', () => {
  const message = supportMessage({ topic: 'Wallet missing', device: '', error: '', steps: '1. Open', expected: '', actual: 'Nothing' });
  assert.match(message, /Topic: Wallet missing/);
  assert.match(message, /Device and browser: \[not provided\]/);
});

test('the browser is named from its user agent', () => {
  assert.equal(describeDevice('Mozilla/5.0 (Windows NT 10.0) Chrome/143.0 Safari/537.36 Edg/143.0'), 'Edge 143, Windows');
  assert.equal(describeDevice('Mozilla/5.0 (Windows NT 10.0; rv:145.0) Gecko Firefox/145.0'), 'Firefox 145, Windows');
});

test('the error finder covers every code of the installed SDK', async (context) => {
  let sdk;
  try { sdk = await import('@tensorpass/aiconnect'); } catch { context.skip('run npm install first'); return; }
  assert.deepEqual(errors.map(({ code }) => code).sort(), [...sdk.WALLET_FAILURE_CODES].sort());
});
