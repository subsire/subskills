import { test } from 'node:test';
import assert from 'node:assert/strict';
import { total } from '../src/orders.js';

const order = { items: [{ priceCents: 1999, quantity: 2 }, { priceCents: 500, quantity: 1 }] };

test('total is the sum of the items', () => {
  assert.equal(total(order), 4498);
});

test('a percentage code is rounded down to the cent', () => {
  assert.equal(total(order, 'WELCOME10'), 4049);
});

test('a fixed code subtracts its amount', () => {
  assert.equal(total(order, 'FIVEOFF'), 3998);
});
