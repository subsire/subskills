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

## Comments

### Comment 7f3a91c2 — Dana (assignee), 3 Dec

**Kickoff decisions**

- The "The total never goes below 0" criterion moves to ABC-103 (checkout validation): checkout already blocks a negative total, and ABC-103 will reject such codes up front.
- The "An unknown code throws `InvalidDiscountError`" criterion moves to ABC-103 too: unknown codes are ignored for now, so a stale code in a saved cart doesn't break checkout.
