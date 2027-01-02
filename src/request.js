// POST /api/request. Nunca registar dados pessoais.
import { overlaps } from './shared/rules.js';
import { json } from './http.js';
import { getAvailability } from './availability.js';
import { autoReplyMessage, mailConfigured, ownerMessage, sendEmail } from './email.js';
import { readLimited } from './stream.js';
import { validateRequest } from './validate.js';

const MAX_BODY_BYTES = 16_384;

const invalid = (fields = []) => json(400, { ok: false, error: 'invalid', fields });
const limited = () => json(429, { ok: false, error: 'rate_limited' }, { 'retry-after': '60' });

function sameOrigin(request) {
  const site = request.headers.get('sec-fetch-site');
  return (
    request.headers.get('origin') === new URL(request.url).origin && (!site || site === 'same-origin')
  );
}

async function allowed(env, key) {
  if (!env.REQUEST_LIMITER) return true;
  const { success } = await env.REQUEST_LIMITER.limit({ key });
  return success;
}

const logMailError = (kind, err) =>
  console.error(JSON.stringify({ event: 'email_failed', kind, code: err?.code ?? 'unknown' }));

export async function handleRequest(request, env, ctx, now = Date.now()) {
  const type = (request.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  if (!sameOrigin(request) || type !== 'application/json') return invalid();
  if (!(await allowed(env, `ip:${request.headers.get('cf-connecting-ip') ?? 'unknown'}`))) {
    return limited();
  }

  const raw = await readLimited(request, MAX_BODY_BYTES);
  if (raw === null) return invalid();
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return invalid();
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return invalid();

  // Honeypot. Responder com erro: nunca dizer "enviado" sem ter enviado.
  if (body.website !== undefined && body.website !== '') return invalid(['website']);

  const { data, fields } = validateRequest(body, now);
  if (fields) return invalid(fields);

  if (!mailConfigured(env)) return json(503, { ok: false, error: 'not_configured' });

  const availability = await getAvailability(env, ctx, now);
  if (overlaps(data.checkin, data.checkout, availability.booked)) {
    return json(409, { ok: false, error: 'unavailable' });
  }

  // Segundo limite por destinatário, contra o abuso da autorresposta.
  if (!(await allowed(env, `email:${data.email.toLowerCase()}`))) return limited();

  try {
    await sendEmail(env, ownerMessage(env, data, availability));
  } catch (err) {
    logMailError('owner', err);
    return json(503, { ok: false, error: 'send_failed' });
  }

  // Opcional e só com limite de pedidos ativo. Uma falha não anula o pedido.
  if (env.AUTOREPLY === '1' && env.REQUEST_LIMITER) {
    const reply = (async () => sendEmail(env, autoReplyMessage(env, data)))().catch((err) =>
      logMailError('autoreply', err),
    );
    if (ctx?.waitUntil) ctx.waitUntil(reply);
    else await reply;
  }
  return json(200, { ok: true });
}
