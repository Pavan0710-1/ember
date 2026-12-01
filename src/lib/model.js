import { business, menu, ordering, reservation } from './content.js';

const localDate = new Intl.DateTimeFormat('en-CA', { timeZone: business.timezone, year: 'numeric', month: '2-digit', day: '2-digit' });
const localTime = new Intl.DateTimeFormat('en-GB', { timeZone: business.timezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const aud = new Intl.NumberFormat(business.locale, { style: 'currency', currency: business.currency });

export const money = value => aud.format(value);

export function dateKey(now = new Date()) {
  const parts = Object.fromEntries(localDate.formatToParts(now).map(({ type, value }) => [type, value]));
  return [parts.year, parts.month, parts.day].join('-');
}

export function nextDate(key, days) {
  const date = new Date(key + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function dateLabel(key) {
  return new Intl.DateTimeFormat(business.locale, { dateStyle: 'full', timeZone: 'UTC' }).format(new Date(key + 'T12:00:00Z'));
}

export function timeLabel(time) {
  const [hour, minute] = time.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'pm' : 'am'}`;
}

export function slots(key, now = new Date()) {
  const today = dateKey(now);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || key < today || key > nextDate(today, reservation.windowDays)) return [];
  const date = new Date(key + 'T12:00:00Z');
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== key) return [];
  const day = date.getUTCDay();
  if (reservation.closedDays.includes(day)) return [];
  const current = key === today ? localTime.format(now) : '';
  const latest = reservation.lastTimeByDay[day] || '23:59';
  return reservation.times.filter(time => time > current && time <= latest);
}

const products = new Map([
  ...menu.filter(dish => dish.takeaway).map(dish => [dish.id, { ...dish, type: 'food' }]),
  ...ordering.voucherAmounts.map(amount => ['voucher-' + amount, { id: 'voucher-' + amount, name: money(amount) + ' gift voucher', price: amount, type: 'voucher' }]),
]);

export const product = id => products.get(id);

export function validCart(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  return Object.fromEntries(Object.entries(raw).filter(([id, quantity]) =>
    products.has(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= ordering.maxItemQuantity,
  ));
}

export function cartRows(cart) {
  return Object.entries(cart).map(([id, quantity]) => ({ ...product(id), quantity }));
}

export function total(rows) {
  return rows.reduce((sum, { price, quantity }) => sum + price * quantity, 0);
}
