// Amounts are in cents.
import { DISCOUNTS } from './discounts.js';

export class InvalidDiscountError extends Error {
  constructor(code) {
    super(`Unknown discount code: ${code}`);
    this.name = 'InvalidDiscountError';
  }
}

export function subtotal(order) {
  return order.items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
}

export function total(order, code) {
  const amount = subtotal(order);
  if (code === undefined) return amount;

  if (!Object.hasOwn(DISCOUNTS, code)) throw new InvalidDiscountError(code);
  const discount = DISCOUNTS[code];

  const reduction =
    discount.type === 'percent' ? Math.floor((amount * discount.value) / 100) : discount.value;
  return Math.max(0, amount - reduction);
}
