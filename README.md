# TotalVitals storefront

A static store for totalvitals.com: built with [Astro](https://astro.build), hosted on **Cloudflare Pages**, and taking payment through **Stripe Checkout**. Hosting costs nothing; Stripe charges only its fee on each sale.

## Where things live

| What | File |
|---|---|
| Products (names, prices, descriptions) | `src/data/products.json` (prices in cents: `4900` = $49.00) |
| Shop-by-goal cards, blog posts, policy pages | `src/data/site.js` |
| Home page sections | `src/pages/index.astro` |
| Look and feel (colors, fonts, spacing) | `src/styles/global.css` |
| Cart (browser) | `public/scripts/cart.js` |
| Checkout (server) | `functions/api/checkout.js` + `src/lib/checkout.js` |

**Photos:** lifestyle images are gradient placeholders and product images are drawn mockups. To use a real photo, put it in `public/images/` and pass `src="/images/your-photo.jpg"` to the `<Photo>` component.

**Custom set discount:** 3+ items in the cart get 20% off. This is checked on the server in `src/lib/checkout.js`, and prices always come from `products.json`, so customers can't change them.

## Commands

```bash
npm install      # once
npm run dev      # local preview at http://localhost:4321
npm run build    # outputs to dist/
npm test         # checkout logic tests
```

## Cloudflare Pages settings

- Build command: `npm run build`
- Build output directory: `dist`
- Secret: `STRIPE_SECRET_KEY` (from Stripe → Developers → API keys)
- Optional variable: `SHIPPING_RATE_ID` (a Stripe shipping rate ID, `shr_...`) to charge shipping

## Preview on GitHub Pages

Every push to `claude/keen-maxwell-wpaoe9` or `main` publishes a preview to
**https://workarounds81.github.io/totalvitals/** (see `.github/workflows/preview-pages.yml`).
Checkout is turned off there; the real store runs on Cloudflare Pages.
