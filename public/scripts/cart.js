// TotalVitals cart: stored in localStorage, checkout via Stripe (see functions/api/checkout.js).
(function () {
  const KEY = 'tv-cart';
  const BUNDLE_MIN = 3; // must match functions/api/checkout.js
  const BUNDLE_OFF = 0.2;
  const catalog = window.TV_CATALOG || {};
  const BASE = window.TV_BASE || '';
  const $ = (s) => document.querySelector(s);
  const fmt = (c) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(c / 100);

  const load = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY)) || {};
      return Object.fromEntries(Object.entries(raw).filter(([id, q]) => catalog[id] && q > 0));
    } catch { return {}; }
  };
  let cart = load();
  const save = () => { localStorage.setItem(KEY, JSON.stringify(cart)); render(); };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);

  function render() {
    const n = count();
    document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = n; el.hidden = n === 0; });
    const list = $('[data-cart-items]');
    if (!list) return;
    const ids = Object.keys(cart);
    list.innerHTML = ids.length ? '' : '<p class="cart-empty">Your cart is empty.</p>';
    let subtotal = 0;
    for (const id of ids) {
      const p = catalog[id]; const q = cart[id];
      subtotal += p.price * q;
      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `<div><a href="${BASE}/products/${id}/" class="cart-name"></a><p class="cart-var"></p>
        <div class="qty"><button data-dec aria-label="Decrease">−</button><span>${q}</span><button data-inc aria-label="Increase">+</button></div></div>
        <div class="cart-right"><strong>${fmt(p.price * q)}</strong><button data-rm class="link">Remove</button></div>`;
      row.querySelector('.cart-name').textContent = p.name;
      row.querySelector('.cart-var').textContent = p.variants;
      row.querySelector('[data-dec]').onclick = () => { cart[id] = q - 1; if (cart[id] <= 0) delete cart[id]; save(); };
      row.querySelector('[data-inc]').onclick = () => { cart[id] = Math.min(q + 1, 20); save(); };
      row.querySelector('[data-rm]').onclick = () => { delete cart[id]; save(); };
      list.appendChild(row);
    }
    const bundle = n >= BUNDLE_MIN;
    const total = bundle ? Math.round(subtotal * (1 - BUNDLE_OFF)) : subtotal;
    $('[data-cart-subtotal]').innerHTML = bundle ? `<s>${fmt(subtotal)}</s> ${fmt(total)}` : fmt(total);
    $('[data-cart-note]').textContent = n === 0 ? '' : bundle
      ? 'Custom set unlocked: 20% off applied.'
      : `Add ${BUNDLE_MIN - n} more item${BUNDLE_MIN - n > 1 ? 's' : ''} to save 20% with your custom set.`;
    $('[data-checkout]').disabled = n === 0;
  }

  const drawer = () => $('[data-cart-drawer]');
  function open() { drawer().classList.add('open'); drawer().setAttribute('aria-hidden', 'false'); $('[data-cart-overlay]').hidden = false; }
  function close() { drawer().classList.remove('open'); drawer().setAttribute('aria-hidden', 'true'); $('[data-cart-overlay]').hidden = true; }

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const id = add.dataset.add;
      const qtyInput = add.dataset.qtyFrom && document.querySelector(add.dataset.qtyFrom);
      const q = Math.max(1, parseInt(qtyInput ? qtyInput.value : '1', 10) || 1);
      cart[id] = Math.min((cart[id] || 0) + q, 20);
      save(); open();
      return;
    }
    if (e.target.closest('[data-cart-open]')) open();
    if (e.target.closest('[data-cart-close]') || e.target.matches('[data-cart-overlay]')) close();
    if (e.target.closest('[data-menu-toggle]')) document.querySelector('[data-menu]').classList.toggle('open');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-checkout]');
    if (!btn) return;
    const err = $('[data-cart-error]');
    err.hidden = true; btn.disabled = true; btn.textContent = 'Redirecting…';
    try {
      const res = await fetch(BASE + '/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: Object.entries(cart).map(([id, quantity]) => ({ id, quantity })) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || 'Checkout is not available right now.');
      window.location.href = data.url;
    } catch (ex) {
      err.textContent = ex.message; err.hidden = false;
      btn.disabled = false; btn.textContent = 'Checkout';
    }
  });

  if (location.pathname.startsWith(BASE + '/success')) { cart = {}; save(); }

  // Simple horizontal sliders: [data-slider] with prev/next buttons [data-slide="-1|1"] targeting it.
  document.querySelectorAll('[data-slide]').forEach((b) => b.addEventListener('click', () => {
    const track = document.querySelector(b.dataset.target);
    track.scrollBy({ left: Number(b.dataset.slide) * track.clientWidth * 0.8, behavior: 'smooth' });
  }));

  // Tab filters: buttons [data-tab="collection"] inside [data-tabs] toggle cards [data-collections].
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const target = document.querySelector(group.dataset.tabs);
    group.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => {
      group.querySelectorAll('[data-tab]').forEach((x) => x.classList.toggle('active', x === b));
      target.querySelectorAll('[data-collections]').forEach((card) => {
        const show = b.dataset.tab === 'all' || card.dataset.collections.split(' ').includes(b.dataset.tab);
        card.hidden = !show;
      });
    }));
  });

  render();
})();
