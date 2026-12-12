import { fromKey, toKey } from './date';
import { STATUSES } from '../data/seed';

export const money = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
export const total = (order) => order.price * order.quantity;

export function filterOrders(orders, f) {
  return orders.filter(
    (o) =>
      (!f.from || o.date >= f.from) &&
      (!f.to || o.date <= f.to) &&
      (f.category === 'All' || o.category === f.category) &&
      (f.status === 'All' || o.status === f.status)
  );
}

export function summarize(orders) {
  const live = orders.filter((o) => o.status !== 'Cancelled');
  return {
    revenue: live.reduce((sum, o) => sum + total(o), 0),
    sales: live.reduce((sum, o) => sum + o.quantity, 0),
    orders: orders.length,
    customers: new Set(orders.map((o) => o.customer)).size,
  };
}

// One point per day for short ranges, per week for long ones (empty periods show as zero)
export function buildTrend(orders, from, to) {
  if (!orders.length) return [];
  const dates = orders.map((o) => o.date).sort();
  const start = fromKey(from || dates[0]);
  const end = fromKey(to || dates[dates.length - 1]);
  if (start > end) return [];
  const days = Math.round((end - start) / 86400000) + 1;
  const step = days <= 45 ? 1 : 7;

  const points = [];
  for (const d = new Date(start); d <= end; d.setDate(d.getDate() + step)) {
    points.push({
      key: toKey(d),
      label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      revenue: 0,
      sales: 0,
    });
  }
  for (const o of orders) {
    if (o.status === 'Cancelled') continue;
    const offset = Math.round((fromKey(o.date) - start) / 86400000);
    const point = offset >= 0 && offset < days ? points[Math.floor(offset / step)] : null;
    if (point) {
      point.revenue += total(o);
      point.sales += o.quantity;
    }
  }
  return points;
}

export const statusBreakdown = (orders) =>
  STATUSES.map((name) => ({ name, value: orders.filter((o) => o.status === name).length }))
    .filter((s) => s.value > 0);
