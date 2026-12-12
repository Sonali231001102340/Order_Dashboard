import { toKey, daysAgo } from '../utils/date';

export const STATUSES = ['Completed', 'Processing', 'Pending', 'Cancelled'];
export const STATUS_COLORS = {
  Completed: '#2E8B57',
  Processing: '#2F7FB5',
  Pending: '#D99A0B',
  Cancelled: '#C8402F',
};
export const CATEGORIES = ['Electronics', 'Fashion', 'Home', 'Books', 'Grocery'];

const PRODUCTS = {
  Electronics: [['Wireless Earbuds', 1999], ['Smart Watch', 3499], ['Bluetooth Speaker', 1499]],
  Fashion: [['Denim Jacket', 1799], ['Running Shoes', 2599], ['Cotton Kurta', 899]],
  Home: [['Table Lamp', 1099], ['Coffee Maker', 2899], ['Cushion Set', 749]],
  Books: [['React Handbook', 599], ['Mystery Novel', 349], ['Sketchbook', 249]],
  Grocery: [['Dry Fruit Box', 999], ['Organic Honey', 399], ['Filter Coffee', 299]],
};
const CUSTOMERS = ['Aarav Sharma', 'Diya Patel', 'Vivaan Reddy', 'Ananya Iyer', 'Kabir Khan',
  'Isha Nair', 'Rohan Das', 'Meera Joshi', 'Arjun Singh', 'Sara Thomas', 'Neel Bose',
  'Priya Menon', 'Dev Malhotra', 'Tara Gupta', 'Yash Kulkarni', 'Nisha Rao'];

// Small seeded random generator so the sample data is the same every time
function random(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export function createSeedOrders(count = 160) {
  const next = random(2026);
  const pick = (list) => list[Math.floor(next() * list.length)];

  return Array.from({ length: count }, (_, i) => {
    const category = pick(CATEGORIES);
    const [product, price] = pick(PRODUCTS[category]);
    const age = Math.floor(next() * 120);
    const roll = next();
    let status;
    if (age > 10) status = roll < 0.86 ? 'Completed' : 'Cancelled';
    else status = roll < 0.35 ? 'Completed' : roll < 0.65 ? 'Processing' : roll < 0.9 ? 'Pending' : 'Cancelled';
    return {
      id: `ORD-${1001 + i}`,
      customer: pick(CUSTOMERS),
      product,
      category,
      quantity: 1 + Math.floor(next() * 3),
      price,
      status,
      date: toKey(daysAgo(age)),
    };
  });
}
