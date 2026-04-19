// ============================================================
// MANMADE — Shopify Integration Layer
// ============================================================
// Central API surface. Every button on the site calls into window.MM.
// Shopify integrators replace the method bodies to hit real endpoints
// (Cart Ajax API, /account, Klaviyo, etc.) — the UI layer doesn't change.
//
// Every method also dispatches a CustomEvent on window so analytics /
// third-party listeners (GTM, Klaviyo, Rebuy, etc.) can subscribe without
// modifying component code.
// ============================================================

(function () {
  const PRODUCT_VARIANTS = {
    // TODO[SHOPIFY]: Replace with real variant IDs from product JSON.
    'trimmer-single':  'gid://shopify/ProductVariant/PLACEHOLDER_TRIMMER',
    'trimmer-kit':     'gid://shopify/ProductVariant/PLACEHOLDER_KIT',
    'body-buffer':     'gid://shopify/ProductVariant/PLACEHOLDER_BODYBUFFER',
    'face-buffer':     'gid://shopify/ProductVariant/PLACEHOLDER_FACEBUFFER',
    'nose-trimmer':    'gid://shopify/ProductVariant/PLACEHOLDER_NOSETRIMMER',
    'aftershave':      'gid://shopify/ProductVariant/PLACEHOLDER_AFTERSHAVE',
    'travel-bag':      'gid://shopify/ProductVariant/PLACEHOLDER_TRAVELBAG',
    'shipping-protection': 'gid://shopify/ProductVariant/PLACEHOLDER_SHIPPROT',
  };

  const emit = (name, detail = {}) => {
    window.dispatchEvent(new CustomEvent(`mm:${name}`, { detail }));
    if (window.MM?.debug) console.log(`[MM] ${name}`, detail);
  };

  const api = {
    debug: true,
    variants: PRODUCT_VARIANTS,

    // -------- CART --------
    async addToCart(variantKey, qty = 1, props = {}) {
      const variantId = PRODUCT_VARIANTS[variantKey];
      emit('add-to-cart', { variantKey, variantId, qty, props });
      // TODO[SHOPIFY]: replace with:
      //   await fetch('/cart/add.js', { method:'POST', headers:{...},
      //     body: JSON.stringify({ items: [{ id: variantId, quantity: qty, properties: props }] }) });
      //   await this.refreshCart();
      api._mock.cart.items.push({ variantKey, qty });
      api._mock.cart.count += qty;
      emit('cart-updated', api._mock.cart);
      return { ok: true };
    },

    async refreshCart() {
      // TODO[SHOPIFY]: const r = await fetch('/cart.js'); this._mock.cart = await r.json();
      emit('cart-updated', api._mock.cart);
      return api._mock.cart;
    },

    openCart() {
      emit('cart-open');
      // CartModal listens via the prop; this is a back-door for header/drawer.
      window.__mmOpenCart && window.__mmOpenCart();
    },

    checkout() {
      emit('checkout');
      // TODO[SHOPIFY]: window.location.href = '/checkout';
      alert('Checkout — wire to /checkout on Shopify');
    },

    // -------- NAV & ACCOUNT --------
    openSearch() {
      emit('search-open');
      window.__mmOpenSearch && window.__mmOpenSearch();
    },

    goTo(route) {
      emit('nav', { route });
      // Routes handled as plain hrefs; kept here for SPA upgrade path.
    },

    login() {
      emit('login-click');
      // TODO[SHOPIFY]: window.location.href = '/account/login';
      alert('Login — wire to /account/login on Shopify');
    },

    account(sub = '') {
      emit('account', { sub });
      // TODO[SHOPIFY]: window.location.href = '/account' + (sub ? '/' + sub : '');
      alert(`Account${sub ? ' / ' + sub : ''} — wire to /account on Shopify`);
    },

    // -------- REVIEWS --------
    filterReviews(filterKey) {
      emit('reviews-filter', { filterKey });
      // TODO[REVIEWS]: Yotpo / Judge.me / Okendo API. See SHOPIFY_INTEGRATION.md
    },

    loadMoreReviews(page) {
      emit('reviews-load-more', { page });
      // TODO[REVIEWS]: fetch next page from reviews provider
    },

    // -------- FORMS --------
    async subscribeEmail(email, source = 'unknown') {
      emit('email-subscribe', { email, source });
      // TODO[KLAVIYO]: await klaviyo.identify({ email }); klaviyo.track('Subscribed', { source });
      return { ok: true };
    },

    // Alias used by the footer
    async subscribeNewsletter(email) {
      return this.subscribeEmail(email, 'footer');
    },

    async submitContact(payload) {
      emit('contact-submit', payload);
      // TODO[SHOPIFY]: Shopify contact form POST to /contact (native) OR custom endpoint
      return { ok: true };
    },

    async submitQuiz(answers) {
      emit('quiz-submit', answers);
      return { ok: true, recommendation: 'trimmer-kit' };
    },

    // -------- INTERNAL MOCK STATE (remove on Shopify deploy) --------
    _mock: {
      cart: { items: [], count: 0, subtotal: 0 },
    },

    // Validate email (simple, UI-layer only)
    isEmail(v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());
    },
  };

  window.MM = api;
})();
