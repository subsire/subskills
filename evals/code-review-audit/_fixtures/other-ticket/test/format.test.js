import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatTotal } from '../src/format.js';

test('formats the total in euros', () => {
  assert.equal(formatTotal({ items: [{ priceCents: 1999, quantity: 1 }] }), '€19.99');
});
