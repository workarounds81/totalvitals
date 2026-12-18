// Builds the Stripe Checkout request from a cart. Prices always come from the
// catalog on the server, never from the browser, so they can't be tampered with.
export const BUNDLE_MIN = 3;      // items needed for the "custom set" discount
export const BUNDLE_OFF = 0.2;    // 20% off
export const MAX_QTY = 20;

export function buildLineItems(items, products) {
  if (!Array.isArray(items) || items.length === 0) throw new Error('Your cart is empty.');
  const byId = new Map(products.map((p) => [p.id, p]));
  const clean = [];
  for (const it of items) {
    const p = byId.get(it && it.id);
    const qty = Number(it && it.quantity);
    if (!p) throw new Error('A product in your cart is no longer available.');
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) throw new Error('Invalid quantity.');
    clean.push({ p, qty });
  }
  const totalQty = clean.reduce((a, c) => a + c.qty, 0);
  const bundle = totalQty >= BUNDLE_MIN;
  return clean.map(({ p, qty }) => ({
    name: bundle ? `${p.name} (Custom Set −20%)` : p.name,
    unit_amount: bundle ? Math.round(p.price * (1 - BUNDLE_OFF)) : p.price,
    quantity: qty,
    id: p.id,
  }));
}

// Stripe's API takes form-encoded bodies with bracket notation.
export function toStripeForm(lineItems, { origin }) {
  const f = new URLSearchParams();
  f.set('mode', 'payment');
  f.set('success_url', `${origin}/success/?session_id={CHECKOUT_SESSION_ID}`);
  f.set('cancel_url', `${origin}/shop/`);
  f.set('billing_address_collection', 'auto');
  f.set('shipping_address_collection[allowed_countries][0]', 'US');
  f.set('phone_number_collection[enabled]', 'true');
  f.set('allow_promotion_codes', 'true');
  lineItems.forEach((li, i) => {
    f.set(`line_items[${i}][quantity]`, String(li.quantity));
    f.set(`line_items[${i}][price_data][currency]`, 'usd');
    f.set(`line_items[${i}][price_data][unit_amount]`, String(li.unit_amount));
    f.set(`line_items[${i}][price_data][product_data][name]`, li.name);
    f.set(`line_items[${i}][price_data][product_data][metadata][product_id]`, li.id);
  });
  return f;
}
