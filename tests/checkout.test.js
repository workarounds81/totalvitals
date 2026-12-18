import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildLineItems, toStripeForm } from '../src/lib/checkout.js';

const products = JSON.parse(readFileSync(new URL('../src/data/products.json', import.meta.url)));
const [a, b] = products;

test('uses server prices, no discount under 3 items', () => {
  const li = buildLineItems([{ id: a.id, quantity: 2, price: 1 }], products);
  assert.equal(li[0].unit_amount, a.price);
  assert.equal(li[0].quantity, 2);
});

test('applies 20% custom-set discount at 3+ items', () => {
  const li = buildLineItems([{ id: a.id, quantity: 2 }, { id: b.id, quantity: 1 }], products);
  assert.equal(li[0].unit_amount, Math.round(a.price * 0.8));
  assert.match(li[1].name, /Custom Set/);
});

test('rejects unknown products, bad quantities and empty carts', () => {
  assert.throws(() => buildLineItems([{ id: 'nope', quantity: 1 }], products));
  assert.throws(() => buildLineItems([{ id: a.id, quantity: 0 }], products));
  assert.throws(() => buildLineItems([{ id: a.id, quantity: 1.5 }], products));
  assert.throws(() => buildLineItems([], products));
});

test('encodes Stripe form fields', () => {
  const f = toStripeForm(buildLineItems([{ id: a.id, quantity: 1 }], products), { origin: 'https://totalvitals.com' });
  assert.equal(f.get('mode'), 'payment');
  assert.equal(f.get('line_items[0][price_data][unit_amount]'), String(a.price));
  assert.equal(f.get('success_url'), 'https://totalvitals.com/success/?session_id={CHECKOUT_SESSION_ID}');
});
