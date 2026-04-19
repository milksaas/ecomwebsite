# ManMade — Shopify Integration Handoff

This is a React+Babel static mock. Every button, link, and form on the site routes through a single API surface: **`window.MM`** (in `components/shopify.jsx`). A Shopify theme developer only needs to replace the stub method bodies with real calls — the UI layer doesn't change.

---

## 1. File map

| File | Purpose |
|---|---|
| `ManMade Precision Trimmer PDP.html` | Product Detail Page (the star of the show) |
| `Home.html`, `Shop All.html`, `About Us.html`, `Contact.html` | Companion pages |
| `components/shopify.jsx` | **Integration layer.** Replace stub bodies here. |
| `components/topHalf.jsx` | Nav, drawer, hero gallery, buybox, sticky ATC |
| `components/sectionsAE.jsx` | Sections A–E (problem, mechanism, proof, etc.) |
| `components/sectionsFJ.jsx` | Sections F–J (founder, risk reversal, final CTA, footer) |
| `components/reviewWall.jsx` | Review wall with filters + masonry grid |
| `components/chrome.jsx` | Cart modal + in-page Tweaks panel |
| `components/pages.jsx` | Home, Collections, About, Contact |
| `styles.css` | All styles (one file; CSS variables in `:root`) |

---

## 2. The integration API — `window.MM`

All methods are stubs that dispatch a `mm:<event>` CustomEvent. Replace the body with real Shopify calls.

### Cart

```js
MM.addToCart(variantKey, qty, props)    // → POST /cart/add.js
MM.refreshCart()                         // → GET  /cart.js
MM.openCart()                            // opens the existing drawer modal
MM.checkout()                            // → window.location.href = '/checkout'
```

**Variant keys are in `MM.variants`.** Replace the placeholder IDs with real Shopify variant IDs:

```js
const PRODUCT_VARIANTS = {
  'trimmer-single': 'gid://shopify/ProductVariant/XXX',
  'trimmer-kit':    'gid://shopify/ProductVariant/XXX',
  // ...
};
```

### Nav / account

```js
MM.openSearch()              // open search overlay (not built — wire to theme search)
MM.login()                   // → /account/login
MM.account(subroute)         // → /account or /account/orders, etc.
```

### Reviews

```js
MM.filterReviews(filterKey)  // wire to Yotpo/Judge.me/Okendo API
MM.loadMoreReviews(page)     // pagination
```

Filter keys: `all`, `photos`, `bumps`, `safety`, `speed`, `partner`, `over40`, `under30`.

### Forms

```js
MM.subscribeEmail(email, source)   // → Klaviyo identify + track
MM.submitContact({name, email, topic, message})  // → Shopify /contact or custom endpoint
MM.submitQuiz(answers)             // if a quiz is added
MM.isEmail(value)                  // simple UI-layer email check
```

---

## 3. Event bus

Every method also fires a CustomEvent on `window`. GTM, analytics, and third-party scripts can listen without touching components:

```js
window.addEventListener('mm:add-to-cart', e => gtag('event', 'add_to_cart', e.detail));
window.addEventListener('mm:checkout',    e => gtag('event', 'begin_checkout', e.detail));
window.addEventListener('mm:email-subscribe', e => klaviyo.identify({ email: e.detail.email }));
```

Event names:
`add-to-cart`, `cart-updated`, `cart-open`, `checkout`, `search-open`, `nav`, `login-click`, `account`, `reviews-filter`, `reviews-load-more`, `email-subscribe`, `contact-submit`, `quiz-submit`.

---

## 4. `data-mm-action` attributes

Every interactive element carries a `data-mm-action` attr so a Shopify dev can also wire via delegation:

| Attribute | Found on |
|---|---|
| `add-to-cart` | Every ATC button (carries `data-variant`) |
| `open-cart` | Nav cart icon, drawer cart button |
| `checkout` | Cart modal checkout button |
| `search` | Nav search icon |
| `account`, `login`, `order-track`, `orders`, `loyalty`, `profile` | Drawer links |
| `filter-reviews` | Review wall chips (carry `data-filter`) |
| `load-more-reviews` | Review wall footer |
| `filter-collection` | Shop All filter chips |
| `scroll-reviews` | "Read all reviews" link |
| `page-shipping`, `page-returns`, `page-contact`, `page-terms`, `page-privacy` | Footer links |
| `contact-submit` | Contact form |

---

## 5. Shopify deployment checklist

- [ ] Replace `PRODUCT_VARIANTS` in `components/shopify.jsx` with real IDs
- [ ] Fill in `MM.addToCart` → `fetch('/cart/add.js', ...)`
- [ ] Fill in `MM.refreshCart` → `fetch('/cart.js')`
- [ ] Fill in `MM.checkout` → `window.location.href = '/checkout'`
- [ ] Fill in `MM.login` / `MM.account` → `/account/*`
- [ ] Wire `MM.filterReviews` / `MM.loadMoreReviews` to your reviews provider (Yotpo / Judge.me / Okendo)
- [ ] Wire `MM.subscribeEmail` to Klaviyo
- [ ] Wire `MM.submitContact` to `/contact` or a custom form endpoint
- [ ] Replace the placeholder SVG logo in `topHalf.jsx` (`WingedLogo`) with the real brand mark
- [ ] Replace all `<div class="ph">` placeholders with real product/lifestyle imagery
- [ ] Replace placeholder review copy in `components/reviewWall.jsx` with real pulls
- [ ] Set `MM.debug = false` in production (disables console logs)
- [ ] Remove `MM._mock` state (the mock cart)
- [ ] Remove the `TweaksPanel` (dev-only in-page settings)

---

## 6. Tested button inventory

Every button on the PDP has been confirmed clickable and wired to `window.MM`:

**Nav:** hamburger, logo, Trimmer, Shop All, About, Contact, search, account, cart
**Drawer:** close, Trimmer (active), Shop All, About Us, Contact, Track Your Order, Orders, Loyalty, Profile, Log in, View Cart
**Hero:** 5 thumbnails, prev/next arrows, dot indicators
**Buybox:** Add to Cart, review link (scrolls to review wall)
**Promo bar:** countdown (auto)
**Section B:** ATC
**Section F:** ATC
**Section H:** page numbers, prev/next, "Read all reviews" link
**Section J:** final ATC
**Review wall:** 8 filter chips, "Load more reviews"
**Cart modal:** close, checkout, upsell checkbox
**Sticky ATC:** (visible on scroll) → opens cart
**Footer:** Shipping, Returns, Contact, Terms, Privacy
**Contact form:** validates email, submits via `MM.submitContact`
**Shop All:** 5 filter chips, product cards → PDP
