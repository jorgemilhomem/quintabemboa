import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeRanges, parseIcal } from '../src/ical.js';

const cal = (...events) =>
  ['BEGIN:VCALENDAR', 'VERSION:2.0', ...events, 'END:VCALENDAR', ''].join('\r\n');
const event = (...lines) => ['BEGIN:VEVENT', ...lines, 'END:VEVENT'].join('\r\n');
const parse = (...events) => parseIcal(cal(...events)).ranges;

test('DATE com fim exclusivo, sem título nem UID na saída', () => {
  assert.deepEqual(
    parse(event('DTSTART;VALUE=DATE:20270710', 'DTEND;VALUE=DATE:20270713', 'SUMMARY:Reserved', 'UID:abc')),
    [{ start: '2027-07-10', end: '2027-07-13' }],
  );
});

test('dobragem de linhas e só LF', () => {
  const text = 'BEGIN:VCALENDAR\nBEGIN:VEVENT\nDTSTART;VALUE=DA\n TE:2027\n\t0301\nDTEND:20270303\nEND:VEVENT\nEND:VCALENDAR';
  assert.deepEqual(parseIcal(text).ranges, [{ start: '2027-03-01', end: '2027-03-03' }]);
});

test('DATE-TIME: UTC passa para Lisboa; TZID e local mantêm o dia', () => {
  assert.deepEqual(parse(event('DTSTART:20270630T233000Z', 'DTEND:20270703T100000Z')), [
    { start: '2027-07-01', end: '2027-07-03' },
  ]);
  assert.deepEqual(parse(event('DTSTART;TZID="Europe/Lisbon":20270401T160000', 'DTEND:20270403T110000')), [
    { start: '2027-04-01', end: '2027-04-03' },
  ]);
});

test('sem DTEND, fim igual ao início e DURATION', () => {
  assert.deepEqual(parse(event('DTSTART;VALUE=DATE:20270101')), [{ start: '2027-01-01', end: '2027-01-02' }]);
  assert.deepEqual(parse(event('DTSTART:20270105', 'DTEND:20270105')), [{ start: '2027-01-05', end: '2027-01-06' }]);
  assert.deepEqual(parse(event('DTSTART:20270110', 'DURATION:P1W')), [{ start: '2027-01-10', end: '2027-01-17' }]);
});

test('cancelados, lixo e VALARM ignorados', () => {
  assert.deepEqual(
    parse(
      event('DTSTART:20270201', 'DTEND:20270203', 'STATUS:CANCELLED'),
      event('DTSTART:20270230', 'DTEND:20270302'),
      event('DTSTART:amanhã'),
      'lixo sem dois pontos',
      event('DTSTART:20270401', 'BEGIN:VALARM', 'DURATION:P30D', 'END:VALARM'),
    ),
    [{ start: '2027-04-01', end: '2027-04-02' }],
  );
});

test('recorrência marca leitura parcial', () => {
  assert.equal(parseIcal(cal(event('DTSTART:20270101', 'RRULE:FREQ=WEEKLY'))).partial, true);
});

test('HTML ou ficheiro truncado é erro', () => {
  assert.throws(() => parseIcal('<html>login</html>'));
  assert.throws(() => parseIcal('BEGIN:VCALENDAR\r\nBEGIN:VEVENT\r\nDTSTART:20270101'));
});

test('funde sobrepostos e contíguos', () => {
  const r = (start, end) => ({ start, end });
  assert.deepEqual(
    mergeRanges([
      r('2027-03-10', '2027-03-12'),
      r('2027-03-01', '2027-03-05'),
      r('2027-03-05', '2027-03-07'),
      r('2027-03-02', '2027-03-03'),
    ]),
    [r('2027-03-01', '2027-03-07'), r('2027-03-10', '2027-03-12')],
  );
});
