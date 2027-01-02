// Email do pedido de reserva pela API HTTP do Resend (https://resend.com/docs/api-reference/emails/send-email).
// Os dados do hóspede só entram no corpo e no reply_to (já validado), nunca no
// assunto nem no remetente. Nunca registar o corpo da resposta, endereços nem a chave.
import { PRICE_PER_NIGHT, nights } from './shared/rules.js';

const SENDER_NAME = 'Quinta BemBoa';
const RESEND_URL = 'https://api.resend.com/emails';

export const mailConfigured = (env) => Boolean(env.RESEND_API_KEY && env.OWNER_EMAIL && env.MAIL_FROM);

// Envia uma mensagem (corpo JSON do Resend). Lança Error com code `resend_<status>` se não for 2xx.
export async function sendEmail(env, message) {
  let res;
  try {
    res = await fetch(RESEND_URL, {
      method: 'POST',
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json', 'user-agent': 'quintabemboa-worker/1.0' },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw Object.assign(new Error('resend_network'), { code: 'resend_network' });
  }
  // A resposta não é lida nem registada: pode ecoar endereços.
  await res.body?.cancel();
  if (!res.ok) throw Object.assign(new Error('resend_http'), { code: `resend_${res.status}` });
}

export function ownerMessage(env, data, availability) {
  const n = nights(data.checkin, data.checkout);
  const calendar = !availability.configured
    ? 'NÃO verificados (ICAL_URLS por configurar). Confirmar nas plataformas.'
    : availability.complete
      ? 'Sem conflitos nos calendários (pode ter até 15 minutos de atraso).'
      : 'Verificação INCOMPLETA (um calendário falhou). Confirmar nas plataformas.';
  return {
    from: `"${SENDER_NAME} (site)" <${env.MAIL_FROM}>`,
    to: [env.OWNER_EMAIL],
    reply_to: data.email,
    subject: `Pedido de reserva: ${data.checkin} a ${data.checkout}, ${data.guests} pessoa(s)`,
    text: [
      'Novo pedido de reserva pelo site. Ainda NÃO é uma reserva.',
      '',
      `Chegada: ${data.checkin}`,
      `Saída: ${data.checkout}`,
      `Noites: ${n}`,
      `Pessoas: ${data.guests}`,
      `Valor: ${n} x ${PRICE_PER_NIGHT} € = ${n * PRICE_PER_NIGHT} € (IVA incluído)`,
      `Calendário: ${calendar}`,
      '',
      `Nome: ${data.name}`,
      `Email: ${data.email}`,
      `Telefone: ${data.phone || '-'}`,
      `País: ${data.country || '-'}`,
      `Língua: ${data.lang.toUpperCase()}`,
      `Quer receber novidades: ${data.newsletter ? 'Sim' : 'Não'}`,
      `Como nos encontrou: ${data.source || '-'}`,
      `Origem (utm): ${[data.utm_source, data.utm_medium, data.utm_campaign].map((v) => v || '-').join(' / ')}`,
      '',
      'Mensagem:',
      data.message || '-',
      '',
      'Para responder ao hóspede, use "Responder".',
    ].join('\n'),
  };
}

// Sem nome nem mensagem: o formulário não pode servir para enviar texto a terceiros.
export function autoReplyMessage(env, data) {
  const pt = data.lang === 'pt';
  const time = pt ? env.REPLY_TIME_PT : env.REPLY_TIME_EN;
  const lines = pt
    ? [
        `Recebemos o seu pedido para ${data.checkin} a ${data.checkout}.`,
        'Esta mensagem não confirma a reserva.',
        time ? `Respondemos em ${time}.` : 'Respondemos assim que possível.',
      ]
    : [
        `We received your request for ${data.checkin} to ${data.checkout}.`,
        'This message does not confirm a booking.',
        time ? `We will reply within ${time}.` : 'We will reply as soon as possible.',
      ];
  return {
    from: `"${SENDER_NAME}" <${env.MAIL_FROM}>`,
    to: [data.email],
    reply_to: env.PUBLIC_REPLY_TO || env.OWNER_EMAIL,
    subject: pt ? 'Recebemos o seu pedido (não é uma confirmação)' : 'We received your request (not a confirmation)',
    text: [...lines, '', SENDER_NAME].join('\n'),
    headers: { 'Auto-Submitted': 'auto-replied' },
  };
}
