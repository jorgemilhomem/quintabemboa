// Leitura mínima de iCal: só datas ocupadas. Nada de títulos, descrições ou UIDs.
import { parseDate } from './shared/rules.js';
import { addDays, lisbonDate } from './dates.js';

/** 'AAAAMMDD' ou 'AAAAMMDDTHHMMSS[Z]' -> 'AAAA-MM-DD' em Lisboa, ou null. */
function toDate(value) {
  const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/.exec(value ?? '');
  if (!m) return null;
  const [, y, mo, d, h, mi, s, z] = m;
  const date = `${y}-${mo}-${d}`;
  if (parseDate(date) === null) return null;
  if (!z) return date; // DATE, ou hora local (assume-se Lisboa).
  const instant = Date.parse(`${date}T${h}:${mi}:${s}Z`);
  return Number.isNaN(instant) ? null : lisbonDate(instant);
}

function toRange({ DTSTART, DTEND, DURATION, STATUS }) {
  if (STATUS?.toUpperCase() === 'CANCELLED') return null;
  const start = toDate(DTSTART);
  if (!start) return null;
  let end = toDate(DTEND);
  if (!end && DURATION) {
    const m = /^P(?:(\d{1,3})W)?(?:(\d{1,4})D)?/.exec(DURATION);
    if (m) end = addDays(start, Number(m[1] ?? 0) * 7 + Number(m[2] ?? 0));
  }
  if (!end || end <= start) end = addDays(start, 1);
  return { start, end };
}

/**
 * Devolve { ranges, partial }. `partial` indica eventos recorrentes, que não são
 * expandidos (as plataformas não os usam). Lança se o ficheiro não for um
 * calendário completo.
 */
export function parseIcal(text) {
  const lines = text.replace(/(\r\n|\n|\r)[ \t]/g, '').split(/\r\n|\n|\r/);
  const ranges = [];
  const stack = [];
  let event = null;
  let closed = false;
  let partial = false;
  for (const line of lines) {
    // NOME[;PARAM=x;PARAM="a:b"]:VALOR
    const m = /^([A-Za-z0-9-]+)((?:;(?:"[^"]*"|[^":;])*)*):(.*)$/.exec(line);
    if (!m) continue;
    const name = m[1].toUpperCase();
    const value = m[3].trim();
    if (name === 'BEGIN') {
      stack.push(value.toUpperCase());
      if (stack.at(-1) === 'VEVENT') event = {};
    } else if (name === 'END') {
      const component = value.toUpperCase();
      if (component === 'VCALENDAR') closed = true;
      if (component === 'VEVENT' && event) {
        const range = toRange(event);
        if (range) ranges.push(range);
        event = null;
      }
      const i = stack.lastIndexOf(component);
      if (i >= 0) stack.length = i;
    } else if (event && stack.at(-1) === 'VEVENT') {
      // Subcomponentes (VALARM) ficam de fora.
      if (name === 'RRULE' || name === 'RDATE') partial = true;
      if (['DTSTART', 'DTEND', 'DURATION', 'STATUS'].includes(name)) event[name] = value;
    }
  }
  if (!closed || !lines.some((l) => l.trim().toUpperCase() === 'BEGIN:VCALENDAR')) {
    throw new Error('invalid_calendar');
  }
  return { ranges, partial };
}

/** Ordena e funde intervalos sobrepostos ou contíguos (fim exclusivo). */
export function mergeRanges(ranges) {
  const merged = [];
  for (const { start, end } of [...ranges].sort((a, b) => a.start.localeCompare(b.start))) {
    const last = merged.at(-1);
    if (last && start <= last.end) {
      if (end > last.end) last.end = end;
    } else {
      merged.push({ start, end });
    }
  }
  return merged;
}
