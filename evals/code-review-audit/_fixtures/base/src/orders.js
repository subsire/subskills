// Amounts are in cents.

export function subtotal(order) {
  return order.items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
}

export function total(order) {
  return subtotal(order);
}
