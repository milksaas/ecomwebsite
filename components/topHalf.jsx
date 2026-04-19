// Top half of the PDP — LOCKED. Matches existing validated layout.

function PromoBar({ timer }) {
  return (
    <div className="promo-bar">
      <strong>Sale Ends In:</strong>&nbsp;&nbsp;
      <span className="timer">{timer}</span>
    </div>
  );
}

function WingedLogo({ size = 28, dark = true }) {
  // Falcon/eagle wings with small shield — the "winged M" mark
  const stroke = dark ? '#F5F4EE' : '#0E0E0C';
  return (
    <svg viewBox="0 0 64 40" width={size * 1.6} height={size} style={{ display: 'block' }} aria-hidden="true">
      {/* left wing */}
      <path d="M4 20 Q 12 8 28 14 L 28 20 L 14 20 Z M 4 24 Q 12 30 22 26 L 22 22 L 10 22 Z" fill={stroke} />
      {/* right wing */}
      <path d="M60 20 Q 52 8 36 14 L 36 20 L 50 20 Z M 60 24 Q 52 30 42 26 L 42 22 L 54 22 Z" fill={stroke} />
      {/* center shield */}
      <path d="M28 10 L36 10 L36 28 Q32 34 28 28 Z" fill={stroke} />
      {/* shield detail */}
      <path d="M30 14 L34 14 M30 18 L34 18 M30 22 L34 22" stroke={dark ? '#0E0E0C' : '#F5F4EE'} strokeWidth="1" />
    </svg>
  );
}

function IconBag({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 7h12l-1 13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 7z"/>
      <path d="M9 7V5a3 3 0 0 1 6 0v2"/>
    </svg>
  );
}

function IconUser({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>
    </svg>
  );
}

function IconSearch({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>
    </svg>
  );
}

function IconMenu({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16"/>
    </svg>
  );
}

function IconClose({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18"/>
    </svg>
  );
}

function MobileDrawer({ open, onClose, onAtcClick }) {
  React.useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const shop = [
    { label: 'ManMade™ Trimmer', href: 'ManMade Precision Trimmer PDP.html', active: true },
    { label: 'Shop All', href: 'Shop All.html' },
    { label: 'About Us', href: 'About Us.html' },
    { label: 'Contact', href: 'Contact.html' },
  ];
  const account = [
    { label: 'Track Your Order', href: 'Track Order.html' },
    { label: 'Loyalty Program', href: 'Loyalty.html' },
    { label: 'FAQ', href: 'FAQ.html' },
    { label: 'Shipping & Returns', href: 'Shipping.html' },
  ];

  return (
    <>
      <div className="drawer-scrim" data-open={open} onClick={onClose} />
      <aside className="drawer" data-open={open} aria-hidden={!open}>
        <div className="drawer__head">
          <div className="drawer__logo">
            <WingedLogo size={22} dark={true} />
            <span>MANMADE<sup>™</sup></span>
          </div>
          <button className="drawer__close" onClick={onClose} aria-label="Close menu">
            <IconClose />
          </button>
        </div>
        <nav className="drawer__nav">
          {shop.map((l, i) => (
            <a key={i} href={l.href} className={`drawer__link${l.active ? ' drawer__link--active' : ''}`} onClick={onClose}>
              {l.label}
            </a>
          ))}
          <div className="drawer__divider" />
          {account.map((l, i) => (
            <a key={i} href={l.href} className="drawer__link" onClick={onClose}>{l.label}</a>
          ))}
        </nav>
        <div className="drawer__footer">
          <a href="#" className="drawer__login" data-mm-action="login" onClick={(e) => { e.preventDefault(); onClose(); window.MM.login(); }}>
            <IconUser /> <span>Log in</span>
          </a>
          <button className="drawer__cart-btn" data-mm-action="open-cart" onClick={() => { onClose(); onAtcClick(); }}>
            <IconBag size={18} /> <span>View Cart (0)</span>
          </button>
        </div>
      </aside>
    </>
  );
}

function Nav({ onAtcClick, cartCount = 0 }) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  return (
    <>
      <div className="nav">
        <div className="nav__inner">
          {/* Mobile: hamburger */}
          <button className="nav__menu" onClick={() => setDrawerOpen(true)} aria-label="Open menu">
            <IconMenu />
          </button>

          {/* Desktop: left links */}
          <div className="nav__links">
            <a href="ManMade Precision Trimmer PDP.html" className="nav__link nav__link--active">Trimmer</a>
            <a href="Shop All.html" className="nav__link">Shop All</a>
            <a href="About Us.html" className="nav__link">About</a>
            <a href="Contact.html" className="nav__link">Contact</a>
          </div>

          {/* Centered logo */}
          <a href="Home.html" className="nav__logo" aria-label="ManMade home">
            <WingedLogo size={26} dark={true} />
            <span className="nav__logo-text">MANMADE<sup>™</sup></span>
          </a>

          {/* Right icons */}
          <div className="nav__right">
            <button className="nav__icon" aria-label="Search" data-mm-action="search" onClick={() => window.MM.openSearch()}>
              <IconSearch />
            </button>
            <a href="#" className="nav__icon" aria-label="Account" data-mm-action="account" onClick={(e) => { e.preventDefault(); window.MM.account(); }}>
              <IconUser />
            </a>
            <button className="nav__icon nav__icon--cart" data-mm-action="open-cart" onClick={onAtcClick} aria-label="Cart">
              <IconBag />
              {cartCount > 0 && <span className="nav__cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </div>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onAtcClick={onAtcClick} />
    </>
  );
}

function HeroGallery({ activeThumb, setActiveThumb }) {
  const thumbs = [
    { id: 0, label: null, overlay: null },
    { id: 1, label: 'HAND + TRIMMER', overlay: 'Our Return Policy is Simple: The Cuts Stop Or We Buy It Back' },
    { id: 2, label: 'SKIN BEFORE/AFTER', overlay: 'HOW IT STARTED / HOW IT\'S GOING · ★★★★★ (4,600+)' },
    { id: 3, label: 'TRIMMER ON TILE', overlay: 'Ditch Cuts. Increase Confidence in Bed.' },
    { id: 4, label: 'FEATURE LIST', overlay: null },
  ];
  const total = thumbs.length;
  const go = (dir) => setActiveThumb(((activeThumb + dir) % total + total) % total);
  return (
    <div className="hero__gallery">
      <div className="hero__thumbs">
        {thumbs.map(t => (
          <div
            key={t.id}
            className="ph hero__thumb"
            data-label={t.label || ''}
            data-active={activeThumb === t.id}
            onClick={() => setActiveThumb(t.id)}
            style={ t.id === 0 ? { background: 'var(--bg-card)', border: '1px solid var(--rule)' } : {} }
          >
            {t.overlay && <div className="overlay-copy">{t.overlay}</div>}
            {t.id === 0 && <div style={{ fontFamily: 'var(--fx-mono)', fontSize: 9, color: 'var(--muted)', padding: 4, textAlign: 'center' }}>FB COMMENT<br/>+ PRODUCT</div>}
          </div>
        ))}
      </div>
      <div className="hero__main-wrap">
      <div className="hero__main ph" data-label={activeThumb === 0 ? '' : 'PRODUCT SHOT — HAND + TRIMMER'}>
        {activeThumb === 0 && (
          <div style={{ width: '100%', height: '100%', position: 'relative', background: 'var(--bg-card)', borderRadius: 6, display: 'flex', flexDirection: 'column', padding: '40px 32px' }}>
            {/* Facebook-style comment hero */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'linear-gradient(135deg, oklch(0.6 0.06 50), oklch(0.4 0.04 50))',
                flexShrink: 0
              }} />
              <div style={{ background: '#F0F0EB', borderRadius: 18, padding: '12px 16px', flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>Nicholas Feiner</div>
                <div style={{ fontSize: 16, lineHeight: 1.4, color: 'var(--ink)' }}>
                  I never thought trimming could be this easy. Haven't cut myself in months.
                </div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginLeft: 60, marginBottom: -10, fontFamily: 'var(--fx-mono)' }}>Like · Reply · 5m</div>
            {/* Trimmer + bundle mock */}
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 18, alignItems: 'center', marginTop: 28 }}>
              <div className="ph" data-label="PRODUCT SHOT" style={{ height: '100%', minHeight: 240 }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 12 }}>
                <div style={{ textAlign: 'center' }}>
                  <div className="ph" data-label="GUARDS" style={{ height: 80, marginBottom: 6 }} />
                  <div style={{ fontWeight: 700 }}>2x Trimming Guard</div>
                  <div style={{ color: 'var(--gold-ink)', fontWeight: 700, fontSize: 11 }}>
                    <s style={{ color: 'var(--muted)', fontWeight: 400 }}>$10</s> FREE
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div className="ph" data-label="BRUSH" style={{ height: 70, marginBottom: 6 }} />
                  <div style={{ fontWeight: 700 }}>Cleaning Brush</div>
                  <div style={{ color: 'var(--gold-ink)', fontWeight: 700, fontSize: 11 }}>
                    <s style={{ color: 'var(--muted)', fontWeight: 400 }}>$5</s> FREE
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Prev / Next arrows */}
      <button className="hero__arrow hero__arrow--prev" onClick={() => go(-1)} aria-label="Previous image">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6"/></svg>
      </button>
      <button className="hero__arrow hero__arrow--next" onClick={() => go(1)} aria-label="Next image">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6"/></svg>
      </button>
      {/* Dots (mobile only via CSS) */}
      <div className="hero__dots">
        {thumbs.map(t => (
          <button key={t.id} className="hero__dot" data-active={activeThumb === t.id} onClick={() => setActiveThumb(t.id)} aria-label={`Go to image ${t.id + 1}`} />
        ))}
      </div>
      </div>
    </div>
  );
}

function TrimmerSVG({ size = 72 }) {
  return (
    <svg viewBox="0 0 72 72" width={size} height={size} style={{ display: 'block' }}>
      <rect width="72" height="72" rx="8" fill="#F2F1ED"/>
      <rect x="30" y="8" width="12" height="56" rx="3" fill="#0E0E0C"/>
      <rect x="28" y="6" width="16" height="6" rx="2" fill="#3a3a36"/>
      <circle cx="36" cy="28" r="3" fill="oklch(var(--gold-l) var(--gold-c) var(--gold-h))"/>
      <circle cx="36" cy="36" r="2" fill="oklch(var(--gold-l) var(--gold-c) var(--gold-h))"/>
      <circle cx="36" cy="44" r="2" fill="oklch(var(--gold-l) var(--gold-c) var(--gold-h))"/>
    </svg>
  );
}

function Buybox({ setCartOpen, bundleMode = 'kit' }) {
  const [reviewIdx, setReviewIdx] = React.useState(0);
  const miniReviews = [
    { name: 'Mark T.', text: 'Saw this on Facebook and honestly it\'s the best trimmer I\'ve ever used.' },
    { name: 'David R.', text: 'Cleaned things up with this and my wife definitely appreciates it.' },
    { name: 'Ben A.', text: 'Zero nicks after two months. Skip the razor. This is the move.' },
  ];

  const kitPrice = 64.99;
  const kitWas = 159.97;
  const savings = Math.round(kitWas - kitPrice);

  return (
    <div className="buybox">
      <h1 className="product-name">Precision Trimmer</h1>
      <div className="buybox__rating">
        <span className="stars">★★★★★</span>
        <a href="#cr-reviews" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>
          (4.7/5 · 4,600+ Verified Reviews)
        </a>
      </div>
      <div className="velocity">
        <span className="dot" />
        <strong>7,200+ purchased</strong>&nbsp;in past month
      </div>
      <ul className="bullets">
        <li><span className="tick">✓</span><span>Skin Safe Edge Technology</span></li>
        <li><span className="tick">✓</span><span>Wife Approved Look.</span></li>
        <li><span className="tick">✓</span><span>Smooth Results in One Shave</span></li>
      </ul>

      <div className="shipping-banner">
        <div />
        <span>Free Shipping Included</span>
        <div />
      </div>

      {/* Precision Kit — single offer OR single trimmer */}
      {bundleMode === 'single' ? (
        <div className="kit">
          <div className="kit__header">
            <span className="kit__radio" aria-hidden="true" />
            <div className="kit__title-wrap">
              <div className="kit__title">Precision Trimmer</div>
              <div className="kit__save">Save $35</div>
            </div>
            <div className="kit__price-wrap">
              <div className="kit__price">$64.99</div>
              <div className="kit__was">$100.00</div>
            </div>
          </div>
          <div className="kit__items">
            <div className="kit__item">
              <div className="ph kit__img" data-label="" />
              <div className="kit__item-name">Precision Trimmer</div>
              <div className="kit__item-price">
                <div className="now">$64.99</div>
                <div className="was">$100.00</div>
              </div>
            </div>
          </div>
          <div className="kit__footer">
            <span className="kit__footer-icon">🎁</span>
            <span><strong>Upgrade to the Kit →</strong> get Aftershave + Travel Bag free</span>
          </div>
        </div>
      ) : (
      <div className="kit">
        <div className="kit__header">
          <span className="kit__radio" aria-hidden="true" />
          <div className="kit__title-wrap">
            <div className="kit__title">ManMade™ Precision Kit</div>
            <div className="kit__save">Save ${savings}</div>
          </div>
          <div className="kit__price-wrap">
            <div className="kit__price">${kitPrice.toFixed(2)}</div>
            <div className="kit__was">${kitWas.toFixed(2)}</div>
          </div>
        </div>
        <div className="kit__items">
          <div className="kit__item">
            <div className="ph kit__img" data-label="" />
            <div className="kit__item-name">Precision Trimmer</div>
            <div className="kit__item-price">
              <div className="now">$64.99</div>
              <div className="was">$100.00</div>
            </div>
          </div>
          <div className="kit__plus" aria-hidden="true">+</div>
          <div className="kit__item">
            <div className="ph kit__img" data-label="" />
            <div className="kit__item-name">2x Aftershave Lotions</div>
            <div className="kit__item-price">
              <div className="now free">$0.00</div>
              <div className="was">$29.98</div>
            </div>
          </div>
          <div className="kit__plus" aria-hidden="true">+</div>
          <div className="kit__item">
            <div className="ph kit__img" data-label="" />
            <div className="kit__item-name">Travel Bag</div>
            <div className="kit__item-price">
              <div className="now free">$0.00</div>
              <div className="was">$29.99</div>
            </div>
          </div>
        </div>
        <div className="kit__footer">
          <span className="kit__footer-icon">🔧</span>
          <span><strong>+ Free Maintenance Tool & Safety Guards</strong></span>
        </div>
      </div>
      )}

      <div className="shipping-line">
        <span style={{ color: 'var(--good)' }}>●</span> Delivered by <b>&nbsp;Tue, Apr 28</b> · <USFlag size={14} style={{margin:'0 2px 0 4px'}} /> Free US Shipping
      </div>

      <div className="atc-wrap">
        <button className="btn btn--gold btn--lg atc-btn" data-mm-action="add-to-cart" data-variant={bundleMode === 'single' ? 'trimmer-single' : 'trimmer-kit'}
                onClick={async () => { await window.MM.addToCart(bundleMode === 'single' ? 'trimmer-single' : 'trimmer-kit'); setCartOpen(true); }}>
          Add to Cart — ${kitPrice.toFixed(2)}
          <span className="arr">→</span>
        </button>
      </div>

      <div className="trust-row">
        <span>✓ 30-Day Guarantee</span>
        <span><USFlag size={14} style={{marginRight:4}} /> Free US Shipping</span>
        <span>✓ Discreet Box</span>
      </div>

      {/* Inline FAQ */}
      <div className="inline-faq">
        <details>
          <summary>🛡  30-Day Satisfaction Guarantee</summary>
          <div className="ans">The Cuts Stop Or We'll Buy It Back. Use it for 30 days. If the cuts haven't stopped, we'll refund every penny — and you keep the trimmer.</div>
        </details>
        <details>
          <summary>📦  What's Included?</summary>
          <div className="ans">1× Precision Trimmer, 2× Trimming Guards (1mm & 2mm), 1× Cleaning Brush, USB-C Charging Cable, Travel Pouch, and the Skin Safe Edge Owner's Card.</div>
        </details>
        <details>
          <summary>❓  Is it safe for sensitive skin?</summary>
          <div className="ans">Yes. Skin Safe Edge Technology™ uses ceramic blades with guarded cutting teeth. Independent testing showed 98% fewer micro-lacerations vs. a standard razor.</div>
        </details>
        <details>
          <summary>🔋  How long does the battery last?</summary>
          <div className="ans">90 minutes of run time per charge. USB-C fast-charges in 60 minutes. One charge = roughly 30 trims.</div>
        </details>
      </div>

      {/* Inline review carousel */}
      <div className="mini-reviews">
        <div className="mini-reviews__head">
          <span><b>★ 4.7 Rating</b></span>
          <span style={{ color: 'var(--muted)' }}>+4,600 Satisfied Customers</span>
        </div>
        <div className="mini-reviews__card">
          <div className="sv">★★★★★</div>
          <div>{miniReviews[reviewIdx].text}</div>
          <div className="name">{miniReviews[reviewIdx].name} · Verified</div>
        </div>
        <div className="mini-reviews__nav">
          <button onClick={() => setReviewIdx((reviewIdx - 1 + miniReviews.length) % miniReviews.length)}>‹</button>
          <button onClick={() => setReviewIdx((reviewIdx + 1) % miniReviews.length)}>›</button>
        </div>
      </div>
    </div>
  );
}

function StickyAtc({ product, onClick }) {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    // Slide in after short delay, once user is past the initial fold
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.body.classList.add('has-sticky-atc');
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.body.classList.remove('has-sticky-atc');
    };
  }, []);

  const save = Math.round(product.price - product.sale);
  const thumbInit = product.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className={`sticky-atc ${visible ? 'is-visible' : ''}`}>
      <div className="sticky-atc__thumb ph" aria-hidden="true">{thumbInit}</div>
      <div className="sticky-atc__info">
        <div className="sticky-atc__name">{product.name}</div>
        <div className="sticky-atc__pricing">
          <span className="sticky-atc__price">${product.sale.toFixed(2)}</span>
          <span className="sticky-atc__was">${product.price.toFixed(2)}</span>
        </div>
        <div className="sticky-atc__meta">Save ${save} · Free Ship</div>
      </div>
      <button
        className="btn btn--gold"
        data-mm-action="add-to-cart"
        data-variant={product.variantKey}
        onClick={() => {
          window.MM && window.MM.addToCart(product.variantKey, 1);
          onClick && onClick();
        }}
      >
        Add to Cart →
      </button>
    </div>
  );
}

Object.assign(window, { PromoBar, Nav, HeroGallery, Buybox, StickyAtc });
