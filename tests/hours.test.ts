import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business } from '../content/business.ts';
import { DAYS, groupOpeningHours, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const fixtureHours = parseOpeningHours('Mo-Sa 09:30–17:30; Su 11:00–16:00');
const fixtureClosures = [
  { month: 12, day: 25, label: 'Christmas Day' },
  { month: 12, day: 26, label: 'Boxing Day' },
  { month: 1, day: 1, label: "New Year's Day" },
];
const at = (iso: string, zone = 'Europe/London') =>
  openingLabel(fixtureHours, zone, new Date(iso), fixtureClosures);

test('weekday open and close boundaries (inclusive open, exclusive close)', () => {
  // Wednesday 18 Nov 2026 in GMT (UTC+0)
  assert.equal(at('2026-11-18T09:29:00Z'), 'Opens 09:30 today');
  assert.equal(at('2026-11-18T09:30:00Z'), 'Open now · until 17:30');
  assert.equal(at('2026-11-18T17:29:00Z'), 'Open now · until 17:30');
  assert.equal(at('2026-11-18T17:30:00Z'), 'Closed · opens Thu 09:30');
});

test('Sunday open and close boundaries and wrap to Monday', () => {
  // Sunday 22 Nov 2026 in GMT (UTC+0): 11:00–16:00
  assert.equal(at('2026-11-22T10:59:00Z'), 'Opens 11:00 today');
  assert.equal(at('2026-11-22T11:00:00Z'), 'Open now · until 16:00');
  assert.equal(at('2026-11-22T15:59:00Z'), 'Open now · until 16:00');
  assert.equal(at('2026-11-22T16:00:00Z'), 'Closed · opens Mon 09:30');
});

test('dated closures (25 Dec, 26 Dec, 1 Jan) show holiday message and are skipped when finding next open day', () => {
  assert.equal(at('2026-12-25T12:00:00Z'), 'Closed for Christmas Day');
  assert.equal(at('2026-12-26T12:00:00Z'), 'Closed for Boxing Day');
  assert.equal(at('2027-01-01T12:00:00Z'), "Closed for New Year's Day");
  // After closing on Christmas Eve (Thu 24 Dec 2026), skips Fri 25 & Sat 26 -> Sun 27 Dec at 11:00
  assert.equal(at('2026-12-24T17:30:00Z'), 'Closed · opens Sun 11:00');
});

test('Europe/London DST transitions preserve local 09:30 and 17:30 opening times', () => {
  // Spring forward: Sun 29 Mar 2026 (01:00 GMT -> 02:00 BST, UTC+1)
  // On Sun 29 Mar 2026 (BST): 11:00 local = 10:00 UTC, 16:00 local = 15:00 UTC
  assert.equal(at('2026-03-29T09:59:00Z'), 'Opens 11:00 today');
  assert.equal(at('2026-03-29T10:00:00Z'), 'Open now · until 16:00');
  // Day before (Sat 28 Mar 2026, GMT) vs day after (Mon 30 Mar 2026, BST) at 09:30 & 17:30 local
  assert.equal(at('2026-03-28T09:30:00Z'), 'Open now · until 17:30');
  assert.equal(at('2026-03-28T17:30:00Z'), 'Closed · opens Sun 11:00');
  assert.equal(at('2026-03-30T08:29:00Z'), 'Opens 09:30 today');
  assert.equal(at('2026-03-30T08:30:00Z'), 'Open now · until 17:30');
  assert.equal(at('2026-03-30T16:29:00Z'), 'Open now · until 17:30');
  assert.equal(at('2026-03-30T16:30:00Z'), 'Closed · opens Tue 09:30');

  // Fall back: Sun 25 Oct 2026 (02:00 BST -> 01:00 GMT, UTC+0)
  // Day before (Sat 24 Oct 2026, BST) vs day after (Mon 26 Oct 2026, GMT) at 09:30 & 17:30 local
  assert.equal(at('2026-10-24T08:30:00Z'), 'Open now · until 17:30');
  assert.equal(at('2026-10-24T16:30:00Z'), 'Closed · opens Sun 11:00');
  assert.equal(at('2026-10-25T10:59:00Z'), 'Opens 11:00 today');
  assert.equal(at('2026-10-25T11:00:00Z'), 'Open now · until 16:00');
  assert.equal(at('2026-10-26T09:29:00Z'), 'Opens 09:30 today');
  assert.equal(at('2026-10-26T09:30:00Z'), 'Open now · until 17:30');
  assert.equal(at('2026-10-26T17:29:00Z'), 'Open now · until 17:30');
  assert.equal(at('2026-10-26T17:30:00Z'), 'Closed · opens Tue 09:30');
});

test('missing/invalid zones stay neutral and invalid/overnight schedules name the weekday', () => {
  assert.equal(at('2026-11-18T12:00:00Z', ''), 'Shop hours');
  assert.equal(at('2026-11-18T12:00:00Z', 'Mars/Base'), 'Shop hours');
  if (business.hours.length) assert.doesNotThrow(() => validateHours(business.hours));
  const sample: OpeningHours[] = DAYS.map(day => ({ day, opens: '09:30', closes: '17:30' }));
  for (const opens of ['24:00', '9:30', '18:00']) {
    assert.throws(
      () => validateHours(sample.map(x => (x.day === 'Tuesday' ? { ...x, opens } : x))),
      /Tuesday/,
    );
  }
  assert.throws(() => validateHours(sample.slice(1)), /Monday/);
  assert.throws(
    () => validateHours(sample.map(x => (x.day === 'Tuesday' ? { ...x, closes: undefined } : x))),
    /Tuesday/,
  );
});

test('rewritten schedules keep blank days closed and omit an entirely blank schedule', () => {
  const hours = parseOpeningHours('Mo 10:00–16:00; We-Th 12:00–18:00');
  assert.deepEqual(groupOpeningHours(hours), [
    { days: 'Monday', times: '10:00 – 16:00' },
    { days: 'Tuesday', times: 'Closed' },
    { days: 'Wed – Thu', times: '12:00 – 18:00' },
    { days: 'Fri – Sun', times: 'Closed' },
  ]);
  assert.deepEqual(parseOpeningHours(''), []);
  assert.equal(openingLabel([], 'Europe/London'), 'Shop hours');
});
