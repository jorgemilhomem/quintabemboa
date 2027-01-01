// Regras de estadia partilhadas pelo Worker e pelo browser.
export const PRICE_PER_NIGHT = 500;
export const MAX_GUESTS = 10;
export const MAX_MONTHS_AHEAD = 18;

const DAY = 86_400_000;

/** 'AAAA-MM-DD' -> timestamp UTC, ou null se a data não existir. */
export function parseDate(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const t = Date.parse(`${s}T00:00:00Z`);
  return Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== s ? null : t;
}

export function nights(checkin, checkout) {
  return Math.round((parseDate(checkout) - parseDate(checkin)) / DAY);
}

/** 3 noites se alguma noite da estadia for em julho ou agosto; senão 2. */
export function minNights(checkin, checkout = checkin) {
  const start = parseDate(checkin);
  const end = Math.max(parseDate(checkout), start + DAY);
  for (let t = start; t < end; t += DAY) {
    const m = new Date(t).getUTCMonth();
    if (m === 6 || m === 7) return 3;
  }
  return 2;
}

/** Intervalos com fim exclusivo: o dia de saída pode ser o de chegada de outro. */
export function overlaps(checkin, checkout, booked) {
  return booked.some((r) => checkin < r.end && checkout > r.start);
}
