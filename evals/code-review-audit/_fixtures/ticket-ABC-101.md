# ABC-101 — Apply discount codes to order totals

Customers can enter a discount code at checkout. The order total must reflect it.

## Acceptance criteria

- `total(order, code)` in `src/orders.js` accepts an optional discount code. Codes are defined in `DISCOUNTS` in `src/discounts.js`.
- A percentage code subtracts that percentage of the subtotal. The discount is rounded down to the cent.
- A fixed code subtracts its amount in cents.
- The total never goes below 0.
- An unknown code throws `InvalidDiscountError`.
- No code (`undefined`) means no discount.

## Out of scope

- Showing the discount on the receipt (ABC-102).
