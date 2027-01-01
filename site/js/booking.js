import { PRICE_PER_NIGHT, MAX_MONTHS_AHEAD, parseDate, nights, minNights, overlaps } from './rules.js';

const T = JSON.parse(document.getElementById('i18n').textContent);
const form = document.getElementById('request');
const monthsEl = document.getElementById('months');
const summaryEl = document.getElementById('summary');
const noteEl = document.getElementById('avail-note');
const statusEl = document.getElementById('status');
const submit = form.querySelector('[type="submit"]');
const inputIn = form.elements.checkin;
const inputOut = form.elements.checkout;
const arrows = [...document.querySelectorAll('.cal-arrow')];

/* ---------- datas (sempre 'AAAA-MM-DD' em UTC) ---------- */
const DAY = 86_400_000;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const addDays = (s, n) => iso(parseDate(s) + n * DAY);
const addMonths = (s, n) => {
  const d = new Date(parseDate(s));
  const first = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0)).getUTCDate();
  return iso(first + (Math.min(d.getUTCDate(), last) - 1) * DAY);
};
const monthStart = (s) => `${s.slice(0, 7)}-01`;

// "Hoje" é o de Lisboa, como no Worker.
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date());
const maxDate = addMonths(today, MAX_MONTHS_AHEAD);

const fmtLong = new Intl.DateTimeFormat(T.locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const fmtLabel = new Intl.DateTimeFormat(T.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const fmtMonth = new Intl.DateTimeFormat(T.locale, { month: 'long', year: 'numeric', timeZone: 'UTC' });
const fmtWeekday = new Intl.DateTimeFormat(T.locale, { weekday: 'narrow', timeZone: 'UTC' });
const long = (s) => fmtLong.format(parseDate(s));
const money = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, n >= 10000 || T.money.group ? T.money.group || ' ' : '');
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

/* ---------- estado ---------- */
let booked = [];
let checkin = '';
let checkout = '';
let view = monthStart(today);
let focusDate = today;

const isBooked = (d) => booked.some((r) => d >= r.start && d < r.end);
/** Primeiro início ocupado depois da chegada: é a última saída possível. */
const limitAfter = (d) => booked.map((r) => r.start).filter((s) => s > d).sort()[0];
const choosingOut = () => checkin && !checkout;

function canPick(d) {
  if (d < today || d > maxDate) return false;
  if (choosingOut() && d > checkin) {
    const limit = limitAfter(checkin);
    if (!limit || d <= limit) return true; // depois do limite, um dia livre começa nova chegada
  }
  return !isBooked(d);
}

function problem() {
  if (!checkin || !checkout) return T.errDates;
  if (parseDate(checkin) === null || parseDate(checkout) === null) return T.errDates;
  if (checkin < today || checkin > maxDate || checkout > maxDate) return T.errPast;
  if (checkout <= checkin) return T.errOrder;
  if (overlaps(checkin, checkout, booked)) return T.errBooked;
  const min = minNights(checkin, checkout);
  if (nights(checkin, checkout) < min) return fill(T.minWarn, { min });
  return '';
}

/* ---------- calendário ---------- */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  node.append(...children);
  return node;
}

function monthGrid(start) {
  const first = new Date(parseDate(start));
  const y = first.getUTCFullYear();
  const m = first.getUTCMonth();
  const count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const offset = (first.getUTCDay() - T.firstDay + 7) % 7;
  const week = el('div', { className: 'week' });
  week.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 7; i++) {
    // 2023-01-01 foi um domingo.
    week.append(el('div', {}, fmtWeekday.format(Date.UTC(2023, 0, 1 + ((i + T.firstDay) % 7)))));
  }
  const days = el('div', { className: 'days' });
  for (let i = 0; i < offset; i++) days.append(el('span'));
  for (let n = 1; n <= count; n++) {
    const d = iso(Date.UTC(y, m, n));
    const b = el('button', { type: 'button' }, String(n));
    b.dataset.date = d;
    const pickable = canPick(d);
    const taken = isBooked(d);
    const labels = [fmtLabel.format(parseDate(d))];
    if (d === checkin) { b.classList.add('sel'); labels.push(T.arrival); }
    if (d === checkout) { b.classList.add('sel'); labels.push(T.departure); }
    if (checkout && d > checkin && d < checkout) { b.classList.add('range'); labels.push(T.selected); }
    if (taken) { b.classList.add('booked'); labels.push(T.booked); }
    if (d < today || d > maxDate) b.classList.add('off');
    if (!pickable) {
      b.setAttribute('aria-disabled', 'true');
      if (!taken) labels.push(T.unavailable);
    } else if (taken) {
      b.classList.add('turnover');
    }
    b.setAttribute('aria-pressed', String(d === checkin || d === checkout));
    b.setAttribute('aria-label', labels.join(', '));
    b.tabIndex = d === focusDate ? 0 : -1;
    days.append(b);
  }
  const title = fmtMonth.format(parseDate(start));
  return el('div', { className: 'month' }, el('h2', {}, title.charAt(0).toUpperCase() + title.slice(1)), week, days);
}

function render() {
  const hadFocus = monthsEl.contains(document.activeElement);
  const second = addMonths(view, 1);
  if (monthStart(focusDate) !== view && monthStart(focusDate) !== second) {
    focusDate = view < today ? today : view;
  }
  monthsEl.replaceChildren(monthGrid(view), monthGrid(second));
  arrows[0].disabled = view <= monthStart(today);
  arrows[1].disabled = second >= monthStart(maxDate);
  if (hadFocus) monthsEl.querySelector('[tabindex="0"]')?.focus();
  renderSummary();
}

function renderSummary() {
  summaryEl.replaceChildren();
  if (!checkin) { summaryEl.textContent = T.pickIn; return; }
  if (!checkout) { summaryEl.textContent = fill(T.pickOut, { in: long(checkin) }); return; }
  summaryEl.append(el('div', {}, fill(T.stay, { in: long(checkin), out: long(checkout) })));
  const n = nights(checkin, checkout);
  const issue = problem();
  if (n > 0) {
    const min = minNights(checkin, checkout);
    const count = `${n} ${n === 1 ? T.night : T.nights}`;
    summaryEl.append(el('div', {}, fill(T.estimate, { count, min, total: money(n * PRICE_PER_NIGHT) })));
  }
  if (issue) summaryEl.append(el('strong', {}, issue));
}

function syncInputs() {
  inputIn.value = checkin;
  inputOut.value = checkout;
  inputOut.min = checkin ? addDays(checkin, 1) : addDays(today, 1);
}

function pick(d) {
  if (!canPick(d)) return;
  const limit = checkin && limitAfter(checkin);
  if (!choosingOut() || d <= checkin || (limit && d > limit)) {
    if (isBooked(d)) return;
    checkin = d;
    checkout = '';
  } else {
    checkout = d;
  }
  focusDate = d;
  syncInputs();
  clearStatus();
  render();
}

monthsEl.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-date]');
  if (b) pick(b.dataset.date);
});

monthsEl.addEventListener('keydown', (e) => {
  const current = e.target.dataset?.date;
  if (!current) return;
  const weekIndex = (new Date(parseDate(current)).getUTCDay() - T.firstDay + 7) % 7;
  const moves = {
    ArrowLeft: () => addDays(current, -1), ArrowRight: () => addDays(current, 1),
    ArrowUp: () => addDays(current, -7), ArrowDown: () => addDays(current, 7),
    Home: () => addDays(current, -weekIndex), End: () => addDays(current, 6 - weekIndex),
    PageUp: () => addMonths(current, -1), PageDown: () => addMonths(current, 1),
  };
  if (!moves[e.key]) return;
  e.preventDefault();
  let next = moves[e.key]();
  if (next < today) next = today;
  if (next > maxDate) next = maxDate;
  focusDate = next;
  const shown = monthStart(next);
  if (shown < view) view = shown;
  else if (shown > addMonths(view, 1)) view = addMonths(shown, -1);
  render();
  monthsEl.querySelector(`[data-date="${next}"]`)?.focus();
});

arrows.forEach((a) => a.addEventListener('click', () => {
  view = addMonths(view, Number(a.dataset.dir));
  render();
  if (a.disabled) arrows.find((x) => !x.disabled)?.focus();
}));

/* Campos nativos de data: alternativa ao calendário, sempre sincronizados. */
inputIn.min = today;
inputIn.max = maxDate;
inputOut.max = maxDate;
function fromInputs(e) {
  checkin = inputIn.value;
  checkout = inputOut.value;
  if (e.target === inputIn && checkout && checkout <= checkin) { checkout = ''; inputOut.value = ''; }
  inputOut.min = checkin ? addDays(checkin, 1) : addDays(today, 1);
  const d = parseDate(checkin) !== null && checkin >= today && checkin <= maxDate ? checkin : null;
  if (d) {
    focusDate = d;
    if (monthStart(d) !== view && monthStart(d) !== addMonths(view, 1)) view = monthStart(d);
  }
  clearStatus();
  render();
}
inputIn.addEventListener('change', fromInputs);
inputOut.addEventListener('change', fromInputs);

/* ---------- disponibilidade ---------- */
async function loadAvailability() {
  try {
    const res = await fetch('/api/availability', { headers: { accept: 'application/json' }, cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    if (!Array.isArray(data.booked)) throw new Error('shape');
    booked = data.booked.filter((r) => parseDate(r.start) !== null && parseDate(r.end) !== null);
    noteEl.textContent = !data.configured ? T.noAvail : data.complete === false ? T.partial : '';
  } catch {
    noteEl.textContent = T.noAvail;
  }
  noteEl.hidden = !noteEl.textContent;
  render();
}

/* ---------- envio ---------- */
function clearStatus() {
  statusEl.hidden = true;
  statusEl.replaceChildren();
}

function showStatus(kind, text, extra) {
  statusEl.className = `status ${kind}`;
  statusEl.replaceChildren(el('p', {}, text));
  if (extra) statusEl.append(...extra);
  statusEl.hidden = false;
  statusEl.focus();
}

function fallback(data) {
  const lines = [T.bodyIntro, ''];
  for (const [key, label] of Object.entries(T.labels)) {
    if (data[key]) lines.push(`${label}: ${data[key]}`);
  }
  const body = lines.join('\n');
  const subject = fill(T.subject, { in: data.checkin, out: data.checkout });
  const link = (href, text) => el('a', { className: 'btn btn-sm', href, rel: 'noopener' }, text);
  return [
    el('p', {}, T.fallback),
    el('p', { className: 'row' },
      link(`https://wa.me/351969696203?text=${encodeURIComponent(body)}`, T.wa),
      link(`mailto:quintabemboa1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, T.mail)),
  ];
}

function markInvalid(names) {
  let first;
  for (const name of names) {
    const field = form.elements[name];
    if (!field?.setAttribute) continue;
    field.setAttribute('aria-invalid', 'true');
    first ??= field;
  }
  return first;
}

form.addEventListener('input', (e) => e.target.removeAttribute('aria-invalid'));

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (submit.disabled) return; // já há um envio a decorrer (a barra móvel também submete)
  clearStatus();
  const issue = problem();
  if (issue) {
    showStatus('error', issue);
    return;
  }
  const v = (n) => form.elements[n].value.trim();
  const data = {
    lang: form.dataset.lang,
    name: v('name'), email: v('email'), phone: v('phone'), country: v('country'),
    guests: Number(v('guests')), checkin, checkout, message: v('message'),
    newsletter: form.elements.newsletter.checked, website: form.elements.website.value,
    source: v('source'), ...campaign,
  };
  submit.disabled = true;
  const label = submit.textContent;
  submit.textContent = T.sending;
  try {
    const res = await fetch('/api/request', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(20000),
    });
    const out = await res.json().catch(() => ({}));
    if (res.ok && out.ok === true) {
      form.reset();
      form.querySelectorAll('[aria-invalid]').forEach((x) => x.removeAttribute('aria-invalid'));
      checkin = checkout = '';
      syncInputs();
      render();
      showStatus('ok', T.ok);
    } else if (res.status === 400) {
      const first = markInvalid(out.fields ?? []);
      showStatus('error', `${T.notSent} ${T.errFields}`);
      first?.focus();
    } else if (res.status === 409) {
      await loadAvailability();
      checkin = checkout = '';
      syncInputs();
      render();
      showStatus('error', `${T.notSent} ${T.unavailable}`);
    } else if (res.status === 429) {
      showStatus('error', T.rateLimited, fallback(data));
    } else if (res.status === 503) {
      showStatus('error', T.notSent, fallback(data));
    } else {
      showStatus('error', T.unknown, fallback(data));
    }
  } catch {
    showStatus('error', T.unknown, fallback(data));
  } finally {
    submit.disabled = false;
    submit.textContent = label;
  }
});

/* Parâmetros do endereço: datas (?entrada=&saida=) e origem da visita. */
const params = new URLSearchParams(location.search);
const campaign = Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign']
  .map((k) => [k, (params.get(k) ?? '').slice(0, 100)])
  .filter(([, v]) => v));
const usable = (d) => parseDate(d) !== null && d >= today && d <= maxDate;
const from = params.get('entrada');
const to = params.get('saida');
if (usable(from)) {
  checkin = from;
  if (usable(to) && to > from) checkout = to;
  focusDate = from;
  view = monthStart(from);
}

syncInputs();
render();
submit.disabled = false;
loadAvailability();
