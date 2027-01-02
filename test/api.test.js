import test, { afterEach, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';
import { getAvailability, resetAvailabilityCache } from '../src/availability.js';
import { handleRequest } from '../src/request.js';
import { validateRequest } from '../src/validate.js';

const NOW = Date.parse('2027-01-01T12:00:00Z');
const ORIGIN = 'https://quintabemboa.com';
const FEED = 'https://feeds.example/secret-token.ics';
const RESEND_URL = 'https://api.resend.com/emails';
const KEY = 're_chave_de_teste';
const realFetch = globalThis.fetch;
const realLog = { warn: console.warn, error: console.error };
let logs;
let feedMap;
let resend;

// Por omissão: o Resend aceita tudo; os calendários vêm de feedMap.
async function route(url, init) {
  if (url === RESEND_URL) {
    const body = JSON.parse(init.body);
    resend.calls.push({ url, init, body });
    return resend.respond(body);
  }
  const body = feedMap[url];
  if (body === undefined) throw new TypeError(`network ${url}`);
  return new Response(body);
}

beforeEach(() => {
  resetAvailabilityCache();
  logs = [];
  console.warn = console.error = (...args) => logs.push(args.join(' '));
  feedMap = {};
  resend = { calls: [], respond: () => new Response('{"id":"e1"}', { status: 200 }) };
  globalThis.fetch = route;
});
afterEach(() => {
  globalThis.fetch = realFetch;
  Object.assign(console, realLog);
});

const ics = (start, end) =>
  `BEGIN:VCALENDAR\r\nBEGIN:VEVENT\r\nSUMMARY:Hóspede Secreto\r\nDTSTART:${start}\r\nDTEND:${end}\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`;
const feeds = (map) => {
  feedMap = map;
};

const valid = {
  lang: 'pt', name: 'Maria Teste', email: 'maria@example.com', phone: '+351 900 000 000',
  country: 'Portugal', guests: 4, checkin: '2027-03-10', checkout: '2027-03-13',
  message: 'Olá\nchegamos tarde.', newsletter: false, website: '',
};
const post = (body, headers = {}) =>
  new Request(`${ORIGIN}/api/request`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: ORIGIN, ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
function makeEnv(extra = {}) {
  return {
    RESEND_API_KEY: KEY,
    REQUEST_LIMITER: { limit: async () => ({ success: true }) },
    OWNER_EMAIL: 'dono@example.com',
    MAIL_FROM: 'reservas@quintabemboa.com',
    ...extra,
  };
}
async function call(env, body = valid, headers) {
  const res = await handleRequest(post(body, headers), env, undefined, NOW);
  return [res.status, await res.json()];
}

test('disponibilidade sem secret', async () => {
  const res = await worker.fetch(new Request(`${ORIGIN}/api/availability`), {});
  assert.deepEqual(await res.json(), { configured: false, complete: false, booked: [] });
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.match(res.headers.get('content-security-policy'), /default-src 'none'/);
  assert.equal(res.headers.get('access-control-allow-origin'), null);
});

test('disponibilidade: junta, corta o passado e não revela nada além de datas', async () => {
  const other = 'https://feeds.example/b.ics';
  feeds({ [FEED]: ics('20261220', '20270103'), [other]: ics('20270103', '20270105') });
  const result = await getAvailability({ ICAL_URLS: `${FEED}, ${other}` }, undefined, NOW);
  assert.deepEqual(result, { configured: true, complete: true, booked: [{ start: '2027-01-01', end: '2027-01-05' }] });
  assert.doesNotMatch(JSON.stringify(result), /secret|Secreto/);
});

test('disponibilidade: falha ou http deixa complete:false sem registar URLs', async () => {
  feeds({ [FEED]: ics('20270201', '20270203') });
  const env = { ICAL_URLS: `${FEED} https://feeds.example/down-token.ics http://feeds.example/inseguro.ics` };
  const result = await getAvailability(env, undefined, NOW);
  assert.equal(result.complete, false);
  assert.equal(result.booked.length, 1);
  assert.equal(logs.length, 2);
  assert.doesNotMatch(logs.join(), /token|inseguro/);
});

test('disponibilidade: cache 15 min e última leitura boa se falhar depois', async () => {
  let calls = 0;
  globalThis.fetch = async () => (calls++, new Response(ics('20270201', '20270203')));
  const env = { ICAL_URLS: FEED };
  await getAvailability(env, undefined, NOW);
  await getAvailability(env, undefined, NOW + 14 * 60_000);
  assert.equal(calls, 1);
  globalThis.fetch = async () => new Response('erro', { status: 500 });
  const stale = await getAvailability(env, undefined, NOW + 16 * 60_000);
  assert.equal(stale.complete, false);
  assert.deepEqual(stale.booked, [{ start: '2027-02-01', end: '2027-02-03' }]);
});

test('disponibilidade: ficheiro demasiado grande é recusado', async () => {
  feeds({ [FEED]: 'x'.repeat(2_000_001) });
  assert.equal((await getAvailability({ ICAL_URLS: FEED }, undefined, NOW)).complete, false);
});

test('validação', () => {
  const fields = (patch, now = NOW) => validateRequest({ ...valid, ...patch }, now).fields ?? [];
  assert.deepEqual(fields({}), []);
  assert.deepEqual(fields({ guests: '10', phone: '', country: undefined, message: undefined, newsletter: undefined }), []);
  assert.deepEqual(fields({ lang: 'fr' }), ['lang']);
  assert.deepEqual(fields({ name: 'A\r\nBcc: x@example.com' }), ['name']);
  assert.deepEqual(fields({ email: 'a@example.com\r\nBcc: b@example.com' }), ['email']);
  assert.deepEqual(fields({ email: 'a@example.com,b@example.com' }), ['email']);
  assert.deepEqual(fields({ phone: 'liguem-me' }), ['phone']);
  assert.deepEqual(fields({ guests: 11 }), ['guests']);
  assert.deepEqual(fields({ guests: 1.5 }), ['guests']);
  assert.deepEqual(fields({ message: 'x'.repeat(2001) }), ['message']);
  assert.deepEqual(fields({ newsletter: 'yes' }), ['newsletter']);
  assert.deepEqual(fields({ checkin: '2026-12-31' }), ['checkin']);
  assert.deepEqual(fields({ checkin: '2027-02-30' }), ['checkin']);
  assert.deepEqual(fields({ checkin: '2028-07-02', checkout: '2028-07-06' }), ['checkin', 'checkout']);
  assert.deepEqual(fields({ checkout: '2027-03-11' }), ['checkout']);
  assert.deepEqual(fields({ checkout: '9999-01-01' }), ['checkout']);
  assert.deepEqual(fields({ checkin: '2027-07-10', checkout: '2027-07-12' }), ['checkout']);
  assert.deepEqual(fields({ checkin: '2027-07-10', checkout: '2027-07-13' }), []);
  // 23:30 UTC de 30/06 já é 01/07 em Lisboa.
  const late = Date.parse('2027-06-30T23:30:00Z');
  assert.deepEqual(fields({ checkin: '2027-06-30', checkout: '2027-07-05' }, late), ['checkin']);
});

test('pedido: origem, tipo, tamanho, JSON e honeypot', async () => {
  const env = makeEnv();
  const bad = [400, { ok: false, error: 'invalid', fields: [] }];
  assert.deepEqual(await call(env, valid, { origin: 'https://evil.example' }), bad);
  assert.deepEqual(await call(env, valid, { 'sec-fetch-site': 'cross-site' }), bad);
  assert.deepEqual(await call(env, valid, { 'content-type': 'text/plain' }), bad);
  assert.deepEqual(await call(env, 'x'.repeat(20_000)), bad);
  assert.deepEqual(await call(env, '{oops'), bad);
  assert.deepEqual(await call(env, 'null'), bad);
  assert.deepEqual(await call(env, { ...valid, website: 'http://spam' }), [400, { ok: false, error: 'invalid', fields: ['website'] }]);
  assert.equal(resend.calls.length, 0);
});

test('pedido: 429', async () => {
  const env = makeEnv({ REQUEST_LIMITER: { limit: async () => ({ success: false }) } });
  assert.deepEqual(await call(env), [429, { ok: false, error: 'rate_limited' }]);
});

test('pedido: nada configurado (sem chave, sem dono, sem remetente)', async () => {
  const notConfigured = [503, { ok: false, error: 'not_configured' }];
  assert.deepEqual(await call({}), notConfigured);
  assert.deepEqual(await call(makeEnv({ RESEND_API_KEY: '' })), notConfigured);
  assert.deepEqual(await call(makeEnv({ OWNER_EMAIL: '' })), notConfigured);
  assert.deepEqual(await call(makeEnv({ MAIL_FROM: '' })), notConfigured);
  assert.equal(resend.calls.length, 0);
});

test('envio: POST a api.resend.com com chave, JSON e remetente do dono', async () => {
  const env = makeEnv();
  assert.deepEqual(await call(env), [200, { ok: true }]);
  assert.equal(resend.calls.length, 1);
  const [{ url, init, body }] = resend.calls;
  assert.equal(url, RESEND_URL);
  assert.equal(init.method, 'POST');
  assert.equal(init.headers.authorization, `Bearer ${KEY}`);
  assert.equal(init.headers['content-type'], 'application/json');
  assert.match(init.headers['user-agent'], /quintabemboa/);
  assert.ok(init.signal instanceof AbortSignal);
  assert.equal(body.from, '"Quinta BemBoa (site)" <reservas@quintabemboa.com>');
  assert.deepEqual(body.to, ['dono@example.com']);
  assert.equal(body.reply_to, 'maria@example.com');
  assert.equal(body.headers, undefined);
  assert.doesNotMatch(body.subject, /Maria/);
  assert.match(body.text, /3 x 500 € = 1500 €/);
  assert.match(body.text, /NÃO verificados/);
});

test('pedido: autorresposta sem texto do utilizador, com Auto-Submitted, e diz que não confirma', async () => {
  const env = makeEnv({ AUTOREPLY: '1' });
  await call(env, { ...valid, lang: 'en' });
  assert.equal(resend.calls.length, 2);
  const reply = resend.calls[1].body;
  assert.deepEqual(reply.to, ['maria@example.com']);
  assert.equal(reply.reply_to, 'dono@example.com');
  assert.equal(reply.from, '"Quinta BemBoa" <reservas@quintabemboa.com>');
  assert.deepEqual(reply.headers, { 'Auto-Submitted': 'auto-replied' });
  assert.match(reply.text, /does not confirm a booking/);
  assert.doesNotMatch(reply.text, /Maria|chegamos/);
});

test('pedido: Resend não-2xx dá 503 send_failed; registos só com o código', async () => {
  resend.respond = () =>
    new Response(JSON.stringify({ message: 'maria@example.com rejeitado' }), { status: 403 });
  assert.deepEqual(await call(makeEnv()), [503, { ok: false, error: 'send_failed' }]);
  assert.match(logs.join(), /resend_403/);
  assert.doesNotMatch(logs.join(), /@example|Maria|chegamos|re_chave|Bearer/);
});

test('pedido: erro de rede no envio dá send_failed com código genérico', async () => {
  resend.respond = () => {
    throw new TypeError('ligação a maria@example.com');
  };
  assert.deepEqual(await call(makeEnv()), [503, { ok: false, error: 'send_failed' }]);
  assert.match(logs.join(), /resend_network/);
  assert.doesNotMatch(logs.join(), /@example|re_chave/);
});

test('pedido: falha da autorresposta não anula o pedido', async () => {
  resend.respond = (body) =>
    body.to[0] === 'maria@example.com' ? new Response('{}', { status: 422 }) : new Response('{}', { status: 200 });
  assert.deepEqual(await call(makeEnv({ AUTOREPLY: '1' })), [200, { ok: true }]);
  assert.match(logs.join(), /resend_422/);
  assert.doesNotMatch(logs.join(), /@example/);
});

test('pedido: datas ocupadas dão 409; dia de saída livre', async () => {
  feeds({ [FEED]: ics('20270312', '20270315') });
  const env = makeEnv({ ICAL_URLS: FEED });
  assert.deepEqual(await call(env), [409, { ok: false, error: 'unavailable' }]);
  assert.equal(resend.calls.length, 0);
  assert.deepEqual(await call(env, { ...valid, checkin: '2027-03-09', checkout: '2027-03-12' }), [200, { ok: true }]);
});

test('rotas: 404, 405 e assets', async () => {
  const env = { ASSETS: { fetch: async () => new Response('asset') } };
  assert.equal((await worker.fetch(new Request(`${ORIGIN}/api/nada`), env)).status, 404);
  assert.equal((await worker.fetch(new Request(`${ORIGIN}/api/constructor`), env)).status, 404);
  assert.equal((await worker.fetch(new Request(`${ORIGIN}/api/request`), env)).status, 405);
  assert.equal(await (await worker.fetch(new Request(`${ORIGIN}/reserva`), env)).text(), 'asset');
});

test('origem da visita: aceite e incluída no email ao dono', async () => {
  const env = makeEnv();
  const [status] = await call(env, {
    ...valid, source: 'google', utm_source: 'google', utm_medium: 'organic', utm_campaign: 'gbp',
  });
  assert.equal(status, 200);
  assert.match(resend.calls[0].body.text, /Como nos encontrou: google/);
  assert.match(resend.calls[0].body.text, /Origem \(utm\): google \/ organic \/ gbp/);
});

test('origem da visita: opcional e valores estranhos são ignorados sem recusar o pedido', async () => {
  const env = makeEnv();
  const [status] = await call(env, {
    ...valid, source: 'x'.repeat(500), utm_source: 'http://mau.example', utm_medium: 'a\r\nBcc: x', utm_campaign: 7,
  });
  assert.equal(status, 200);
  assert.match(resend.calls[0].body.text, /Como nos encontrou: -\n/);
  assert.match(resend.calls[0].body.text, /Origem \(utm\): - \/ - \/ -/);
  assert.doesNotMatch(resend.calls[0].body.text, /mau\.example|Bcc/);
});
