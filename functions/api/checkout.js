// Cloudflare Pages Function: POST /api/checkout
// Needs the secret STRIPE_SECRET_KEY set in Cloudflare (Settings → Variables and Secrets).
// Optional: SHIPPING_RATE_ID (a Stripe shipping rate, e.g. "shr_...") to charge shipping.
import products from '../../src/data/products.json';
import { buildLineItems, toStripeForm } from '../../src/lib/checkout.js';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export async function onRequestPost({ request, env }) {
  if (!env.STRIPE_SECRET_KEY) return json({ error: 'Checkout is not set up yet.' }, 503);

  let lineItems;
  try {
    const { items } = await request.json();
    lineItems = buildLineItems(items, products);
  } catch (e) {
    return json({ error: e.message || 'Invalid cart.' }, 400);
  }

  const origin = new URL(request.url).origin;
  const form = toStripeForm(lineItems, { origin });
  if (env.SHIPPING_RATE_ID) form.set('shipping_options[0][shipping_rate]', env.SHIPPING_RATE_ID);

  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: form,
  });
  const data = await res.json();
  if (!res.ok) {
    console.error('Stripe error', data.error);
    return json({ error: 'Could not start checkout. Please try again.' }, 502);
  }
  return json({ url: data.url });
}
