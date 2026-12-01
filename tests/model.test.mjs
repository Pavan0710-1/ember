import assert from 'node:assert/strict';
import test from 'node:test';
import { cartRows, dateKey, nextDate, slots, timeLabel, total, validCart } from '../src/lib/model.js';

test('availability follows Melbourne dates, business hours and booking window', () => {
  const now = new Date('2026-12-02T07:15:00Z');
  assert.equal(dateKey(new Date('2026-12-01T14:00:00Z')), '2026-12-02');
  assert.equal(nextDate('2026-12-31', 1), '2027-01-01');
  assert.equal(timeLabel('17:30'), '5:30 pm');
  assert.ok(!slots('2026-12-02', now).includes('18:00'));
  assert.equal(slots('2026-12-02', now).at(-1), '20:30');
  assert.equal(slots('2026-12-04', now).at(-1), '21:00');
  assert.equal(slots('2026-12-06', now).at(-1), '20:00');
  for (const day of ['2026-12-01', '2026-12-07', '2026-12-08', '2026-12-32', '2027-03-01', 'bad']) {
    assert.deepEqual(slots(day, now), []);
  }
});

test('cart discards altered entries and calculates from the published price list', () => {
  const safe = validCart({ sourdough: 2, 'voucher-50': 1, 'voucher-525': 2, steak: 3, ribeye: -1, octopus: '2', tart: 999 });
  assert.deepEqual(safe, { sourdough: 2, 'voucher-50': 1 });
  assert.equal(total(cartRows(safe)), 74);
  assert.deepEqual(validCart(JSON.parse('{"__proto__":{"polluted":true}}')), {});
});
