// Email pelo binding `send_email` (Cloudflare Email Service).
// Os dados do hóspede só entram no corpo e no replyTo (já validado), nunca no
// assunto nem no remetente.
import { PRICE_PER_NIGHT, nights } from './shared/rules.js';

const SENDER_NAME = 'Quinta BemBoa';

export const mailConfigured = (env) => Boolean(env.EMAIL && env.OWNER_EMAIL && env.MAIL_FROM);

export function ownerMessage(env, data, availability) {
  const n = nights(data.checkin, data.checkout);
  const calendar = !availability.configured
    ? 'NÃO verificados (ICAL_URLS por configurar). Confirmar nas plataformas.'
    : availability.complete
      ? 'Sem conflitos nos calendários (pode ter até 15 minutos de atraso).'
      : 'Verificação INCOMPLETA (um calendário falhou). Confirmar nas plataformas.';
  return {
    to: env.OWNER_EMAIL,
    from: { email: env.MAIL_FROM, name: `${SENDER_NAME} (site)` },
    replyTo: data.email,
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
    to: data.email,
    from: { email: env.MAIL_FROM, name: SENDER_NAME },
    replyTo: env.PUBLIC_REPLY_TO || env.OWNER_EMAIL,
    subject: pt ? 'Recebemos o seu pedido (não é uma confirmação)' : 'We received your request (not a confirmation)',
    text: [...lines, '', SENDER_NAME].join('\n'),
    headers: { 'Auto-Submitted': 'auto-replied' },
  };
}
