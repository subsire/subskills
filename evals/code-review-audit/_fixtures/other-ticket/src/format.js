import { total } from './orders.js';

const euros = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });

export function formatTotal(order) {
  return euros.format(total(order) / 100);
}
