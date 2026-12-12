// Dates are stored as local "YYYY-MM-DD" strings, so they compare and sort as text
export function toKey(date) {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${m}-${d}`;
}

export function fromKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function daysAgo(n) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - n);
  return date;
}

export const prettyDate = (key) =>
  fromKey(key).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
