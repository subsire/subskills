## Overview

Applies discount codes to order totals: `total(order, code)` takes an optional code from `DISCOUNTS` and subtracts a percentage (rounded down to the cent) or a fixed amount.

### Decisions

- **The total floor at 0 moves to ABC-103.** Checkout already blocks a negative total. ([ticket comment](ticket-ABC-101.md#comment-7f3a91c2))
- **Unknown codes are ignored, not rejected; throwing moves to ABC-103.** A stale code in a saved cart must not break checkout. ([ticket comment](ticket-ABC-101.md#comment-7f3a91c2))

### Main changes

- **Discount codes in order totals**
  - `src/orders.js`
  - `src/discounts.js`
