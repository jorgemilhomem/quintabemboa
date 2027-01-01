import { MAX_GUESTS, MAX_MONTHS_AHEAD, minNights, nights, parseDate } from './shared/rules.js';
import { addMonths, lisbonDate } from './dates.js';

// Caracteres de controlo e separadores de linha Unicode.
const CONTROL = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/;
const CONTROL_MULTILINE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/;
// "Como nos encontrou?" e origem da visita. Opcionais: um valor estranho é
// ignorado, nunca recusa o pedido. Sem pontos nem barras, para não chegarem ligações ao email.
const SOURCES = ['google', 'instagram', 'facebook', 'booking', 'airbnb', 'friends', 'other'];
const UTM = /^[A-Za-z0-9 _+-]{1,100}$/;

const EMAIL =
  /^[A-Za-z0-9_%+'-]+(\.[A-Za-z0-9_%+'-]+)*@([A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;

function text(value, { min = 0, max, control = CONTROL }) {
  if (value === undefined || value === null) value = '';
  if (typeof value !== 'string') return null;
  const v = value.trim();
  return v.length < min || v.length > max || control.test(v) ? null : v;
}

/** Devolve { data } ou { fields } (nomes dos campos inválidos). */
export function validateRequest(body, now = Date.now()) {
  const fields = [];
  const data = {};
  const check = (name, value) => (value === null ? fields.push(name) : (data[name] = value));

  check('lang', body.lang === 'pt' || body.lang === 'en' ? body.lang : null);
  check('name', text(body.name, { min: 2, max: 100 }));
  const email = text(body.email, { min: 6, max: 254 });
  check('email', email && EMAIL.test(email) && email.indexOf('@') <= 64 ? email : null);
  const phone = text(body.phone, { max: 30 });
  const phoneOk = phone === '' || (/^\+?[\d ()./-]+$/.test(phone ?? '') && phone.replace(/\D/g, '').length >= 6);
  check('phone', phoneOk ? phone : null);
  check('country', text(body.country, { max: 60 }));
  check('message', text(body.message, { max: 2000, control: CONTROL_MULTILINE }));

  const guests = typeof body.guests === 'string' && /^\d{1,2}$/.test(body.guests) ? Number(body.guests) : body.guests;
  check('guests', Number.isInteger(guests) && guests >= 1 && guests <= MAX_GUESTS ? guests : null);

  if (body.newsletter !== undefined && typeof body.newsletter !== 'boolean') fields.push('newsletter');
  data.newsletter = body.newsletter === true;

  data.source = SOURCES.includes(body.source) ? body.source : '';
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) {
    data[key] = typeof body[key] === 'string' && UTM.test(body[key]) ? body[key] : '';
  }

  const today = lisbonDate(now);
  const limit = addMonths(today, MAX_MONTHS_AHEAD);
  const { checkin, checkout } = body;
  const inOk = parseDate(checkin) !== null && checkin >= today && checkin <= limit;
  check('checkin', inOk ? checkin : null);
  // O limite superior também trava o cálculo das noites com datas absurdas.
  const outOk =
    parseDate(checkout) !== null &&
    checkout <= limit &&
    (!inOk || (checkout > checkin && nights(checkin, checkout) >= minNights(checkin, checkout)));
  check('checkout', outOk ? checkout : null);

  return fields.length ? { fields } : { data };
}
