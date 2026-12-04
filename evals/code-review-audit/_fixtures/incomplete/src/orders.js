// Amounts are in cents.
import { DISCOUNTS } from './discounts.js';

export function subtotal(order) {
  return order.items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
}

export function total(order, code) {
  const amount = subtotal(order);
  const discount = DISCOUNTS[code];
  console.log('discount', code, discount);
  if (!discount) return amount;

  const reduction =
    discount.type === 'percent' ? Math.floor((amount * discount.value) / 100) : discount.value;
  return amount - reduction;
}
