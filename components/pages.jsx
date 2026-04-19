// Page content for Home, Shop All (Collections), About Us, Contact

// ---------- Reusable placeholder SVGs ----------
function TrimmerHeroSVG({ style }) {
  return (
    <svg viewBox="0 0 300 500" style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="body" x1="0" x2="1">
          <stop offset="0" stopColor="#1a1a17"/>
          <stop offset="0.5" stopColor="#2a2a26"/>
          <stop offset="1" stopColor="#0a0a08"/>
        </linearGradient>
      </defs>
      <rect x="110" y="30" width="80" height="420" rx="16" fill="url(#body)"/>
      <rect x="105" y="20" width="90" height="30" rx="8" fill="#3a3a36"/>
      <circle cx="150" cy="180" r="18" fill="oklch(var(--gold-l) var(--gold-c) var(--gold-h))"/>
      <rect x="135" y="215" width="30" height="3" rx="1.5" fill="oklch(var(--gold-l) var(--gold-c) var(--gold-h))"/>
      <rect x="135" y="223" width="30" height="3" rx="1.5" fill="oklch(var(--gold-l) var(--gold-c) var(--gold-h))"/>
      <rect x="135" y="231" width="30" height="3" rx="1.5" fill="oklch(var(--gold-l) var(--gold-c) var(--gold-h))"/>
      <circle cx="150" cy="265" r="10" fill="oklch(var(--gold-l) var(--gold-c) var(--gold-h))"/>
      <circle cx="150" cy="295" r="8" fill="oklch(var(--gold-l) var(--gold-c) var(--gold-h))"/>
    </svg>
  );
}

function ProductCardSVG({ type = 'trimmer', productKey }) {
  const common = { width: '100%', height: '100%', display: 'block' };
  const bg = '#F2F1ED';
  const gold = 'oklch(var(--gold-l) var(--gold-c) var(--gold-h))';

  // Use productKey for maximum specificity first, fall back to type.
  const k = productKey || type;

  if (k === 'kit') return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      {/* Trimmer */}
      <rect x="40" y="60" width="36" height="140" rx="6" fill="#0E0E0C"/>
      <circle cx="58" cy="100" r="6" fill={gold}/>
      {/* Aftershave tube */}
      <rect x="92" y="70" width="34" height="130" rx="6" fill="#c9a07a"/>
      <rect x="88" y="62" width="42" height="14" rx="3" fill="#0E0E0C"/>
      {/* Body buffer */}
      <rect x="144" y="90" width="56" height="110" rx="14" fill="#0E0E0C"/>
      <rect x="152" y="98" width="40" height="8" rx="2" fill={gold}/>
      <rect x="152" y="112" width="40" height="4" rx="1" fill="#3a3a36"/>
      <rect x="152" y="122" width="40" height="4" rx="1" fill="#3a3a36"/>
      {/* Shadow */}
      <ellipse cx="120" cy="210" rx="90" ry="6" fill="#000" opacity="0.08"/>
    </svg>
  );

  if (k === 'trimmer') return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      <rect x="100" y="30" width="40" height="180" rx="6" fill="#0E0E0C"/>
      <rect x="95" y="20" width="50" height="16" rx="4" fill="#3a3a36"/>
      <circle cx="120" cy="90" r="8" fill={gold}/>
      <rect x="108" y="110" width="24" height="3" rx="1" fill={gold}/>
      <rect x="108" y="118" width="24" height="3" rx="1" fill={gold}/>
      <circle cx="120" cy="150" r="6" fill={gold}/>
      <ellipse cx="120" cy="222" rx="50" ry="4" fill="#000" opacity="0.08"/>
    </svg>
  );

  if (k === 'nose-trimmer') return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      {/* Short stout cylinder */}
      <rect x="90" y="70" width="60" height="120" rx="10" fill="#0E0E0C"/>
      {/* Rotary head */}
      <circle cx="120" cy="60" r="22" fill="#1a1a17"/>
      <circle cx="120" cy="60" r="14" fill={gold}/>
      <circle cx="120" cy="60" r="6" fill="#0E0E0C"/>
      {/* Slits on head */}
      <rect x="110" y="52" width="20" height="2" fill="#0E0E0C"/>
      <rect x="110" y="60" width="20" height="2" fill="#0E0E0C"/>
      <rect x="110" y="68" width="20" height="2" fill="#0E0E0C"/>
      {/* Button */}
      <rect x="110" y="110" width="20" height="6" rx="2" fill={gold}/>
      <ellipse cx="120" cy="200" rx="40" ry="4" fill="#000" opacity="0.08"/>
    </svg>
  );

  if (k === 'body-buffer') return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      {/* Oval silicone scrubber, taller */}
      <ellipse cx="120" cy="120" rx="44" ry="80" fill="#0E0E0C"/>
      {/* Bristle dots - grid */}
      {Array.from({length: 6}).map((_, row) =>
        Array.from({length: 5}).map((_, col) => (
          <circle key={`${row}-${col}`}
            cx={90 + col * 15}
            cy={60 + row * 22}
            r="2.5" fill={gold} opacity="0.9"/>
        ))
      )}
      <ellipse cx="120" cy="208" rx="44" ry="4" fill="#000" opacity="0.08"/>
    </svg>
  );

  if (k === 'face-buffer') return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      {/* Round pad, smaller than body buffer */}
      <circle cx="120" cy="120" r="60" fill="#0E0E0C"/>
      <circle cx="120" cy="120" r="50" fill="#1a1a17"/>
      {/* Fine bristle dots - tighter grid */}
      {Array.from({length: 8}).map((_, row) =>
        Array.from({length: 8}).map((_, col) => {
          const x = 84 + col * 9;
          const y = 84 + row * 9;
          const dx = x - 120, dy = y - 120;
          if (dx*dx + dy*dy > 45*45) return null;
          return <circle key={`${row}-${col}`} cx={x} cy={y} r="1.2" fill={gold} opacity="0.8"/>;
        })
      )}
      <ellipse cx="120" cy="195" rx="55" ry="4" fill="#000" opacity="0.08"/>
    </svg>
  );

  if (k === 'aftershave') return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      {/* Tall amber bottle */}
      <rect x="88" y="50" width="64" height="150" rx="8" fill="#c9a07a"/>
      {/* Cap */}
      <rect x="95" y="30" width="50" height="26" rx="4" fill="#0E0E0C"/>
      {/* Label */}
      <rect x="92" y="110" width="56" height="50" fill="#F2F1ED"/>
      <text x="120" y="128" fill="#0E0E0C" fontSize="8" textAnchor="middle" fontWeight="800" fontFamily="sans-serif">MANMADE</text>
      <line x1="98" y1="135" x2="142" y2="135" stroke="#0E0E0C" strokeWidth="0.5"/>
      <text x="120" y="148" fill="#0E0E0C" fontSize="5" textAnchor="middle" fontFamily="sans-serif">AFTERSHAVE</text>
      <ellipse cx="120" cy="212" rx="40" ry="4" fill="#000" opacity="0.08"/>
    </svg>
  );

  if (k === 'travel-bag') return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      {/* Dopp kit — waxed canvas */}
      <path d="M40 100 Q40 85 55 85 L185 85 Q200 85 200 100 L200 180 Q200 195 185 195 L55 195 Q40 195 40 180 Z" fill="#5a4a38"/>
      {/* Top zipper line */}
      <rect x="40" y="95" width="160" height="4" fill="#3a2f22"/>
      {/* Zipper pull */}
      <rect x="178" y="92" width="4" height="12" rx="1" fill={gold}/>
      {/* Handle */}
      <path d="M95 85 Q95 70 120 70 Q145 70 145 85" stroke="#3a2f22" strokeWidth="4" fill="none"/>
      {/* Canvas texture lines */}
      <line x1="40" y1="130" x2="200" y2="130" stroke="#3a2f22" strokeWidth="0.5" opacity="0.4"/>
      <line x1="40" y1="160" x2="200" y2="160" stroke="#3a2f22" strokeWidth="0.5" opacity="0.4"/>
      {/* Logo patch */}
      <rect x="155" y="150" width="35" height="18" fill="#0E0E0C"/>
      <text x="172" y="161" fill={gold} fontSize="6" textAnchor="middle" fontWeight="800" fontFamily="sans-serif">MM</text>
      <ellipse cx="120" cy="210" rx="80" ry="4" fill="#000" opacity="0.08"/>
    </svg>
  );

  // Legacy fallbacks
  if (k === 'lotion') return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      <rect x="95" y="40" width="50" height="160" rx="8" fill="#c9a07a"/>
      <rect x="90" y="30" width="60" height="16" rx="4" fill="#0E0E0C"/>
    </svg>
  );
  if (k === 'blade') return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      <rect x="80" y="80" width="80" height="80" rx="8" fill="#0E0E0C"/>
      <rect x="90" y="90" width="60" height="8" fill={gold}/>
    </svg>
  );
  if (k === 'bag') return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      <rect x="50" y="90" width="140" height="90" rx="12" fill="#0E0E0C"/>
    </svg>
  );
  return (
    <svg viewBox="0 0 240 240" style={common}>
      <rect width="240" height="240" fill={bg}/>
      <rect x="100" y="30" width="40" height="180" rx="6" fill="#0E0E0C"/>
    </svg>
  );
}

// ---------- HOME HERO ----------
function HomeHero({ onAtcClick }) {
  return (
    <section className="home-hero">
      <div className="wrap home-hero__grid">
        <div className="home-hero__copy">
          <div className="home-hero__stars">★★★★★</div>
          <div className="home-hero__trust">Trusted by 50,000+ men</div>
          <h1 className="home-hero__title">The New<br/>Way To<br/>Trim</h1>
          <p className="home-hero__sub">Rounded ceramic blade.<br/>Built for sensitive areas.</p>
          <a href="ManMade Precision Trimmer PDP.html" className="btn btn--lg home-hero__cta">
            Shop ManMade →
          </a>
          <div className="home-hero__badges">
            <div className="home-hero__badge">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/></svg>
              <div>
                <div className="home-hero__badge-title">Skin-Safe Edge</div>
                <div className="home-hero__badge-sub">Technology</div>
              </div>
            </div>
            <div className="home-hero__badge-divider" />
            <div className="home-hero__badge">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>
              <div>
                <div className="home-hero__badge-title">30-Day</div>
                <div className="home-hero__badge-sub">Money Back Guarantee</div>
              </div>
            </div>
          </div>
        </div>
        <div className="home-hero__visual">
          <TrimmerHeroSVG style={{ width: '100%', maxWidth: 320, height: 'auto' }} />
        </div>
      </div>
    </section>
  );
}

// ---------- MARQUEE ----------
function Marquee() {
  const quotes = [
    'Because your Balls Deserve better.',
    '"The cuts end with ManMade."',
    'Trimmed, not tortured.',
    '"Finally — something built for us."',
    '50,000+ men switched.',
    '"Haven\'t cut myself in months."',
  ];
  const row = [...quotes, ...quotes];
  return (
    <div className="marquee">
      <div className="marquee__track">
        {row.map((q, i) => (
          <span key={i} className="marquee__item">
            {q}
            <span className="marquee__dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------- HOME: feature strip ----------
function HomeFeatures() {
  const features = [
    { title: 'Ceramic Blade', sub: 'Rounded edges. No nicks.' },
    { title: 'Waterproof', sub: 'Trim in the shower.' },
    { title: 'Under 2 Min', sub: 'In, out, done.' },
    { title: 'Free Shipping', sub: '+ 30-day guarantee.' },
  ];
  return (
    <section className="home-features">
      <div className="wrap">
        <div className="home-features__grid">
          {features.map((f, i) => (
            <div key={i} className="home-features__item">
              <div className="home-features__num">0{i + 1}</div>
              <div className="home-features__title">{f.title}</div>
              <div className="home-features__sub">{f.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- HOME: reviews ----------
function HomeReviews() {
  const [reviews, setReviews] = React.useState([]);

  React.useEffect(() => {
    if (!window.MMReviews) return;
    const gen = window.MMReviews.generate({
      count: 4,
      productKey: 'trimmer',
      filter: 'all',
      withImages: false,
      productLabel: 'ManMade Precision Trimmer',
    });
    setReviews(gen);
  }, []);

  return (
    <section className="home-reviews pdp-section">
      <div className="wrap">
        <div className="home-reviews__head">
          <span className="eyebrow">4,600+ Verified Reviews</span>
          <h2>The only trimmer<br/>men keep coming back to.</h2>
          <div className="home-reviews__rating">
            <span className="stars" style={{ color: 'var(--gold-ink)' }}>★★★★★</span>
            <strong>4.7 / 5</strong>
          </div>
        </div>
        <div className="home-reviews__grid">
          {reviews.map((r) => (
            <div key={r.id} className="home-reviews__card">
              <div className="stars" style={{ color: 'var(--gold-ink)', marginBottom: 10 }}>{'★★★★★'.slice(0, r.stars)}</div>
              {r.title && <div className="home-reviews__title">{r.title}</div>}
              <div className="home-reviews__quote">"{r.body}"</div>
              <div className="home-reviews__meta">
                <strong>{r.name}</strong>
                <span>· Verified Buyer · {r.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- HOME: product CTA ----------
function HomeCTA() {
  return (
    <section className="home-cta">
      <div className="wrap home-cta__inner">
        <div className="home-cta__visual">
          <ProductCardSVG type="kit" />
        </div>
        <div className="home-cta__copy">
          <span className="eyebrow" style={{ color: 'var(--gold-ink)' }}>The Complete Kit</span>
          <h2>Everything you need.<br/>Nothing you don't.</h2>
          <div className="home-cta__price">
            <span className="home-cta__now">$64.99</span>
            <span className="home-cta__was">$159.97</span>
            <span className="home-cta__save">Save $95</span>
          </div>
          <ul className="home-cta__list">
            <li>Precision Trimmer with Skin-Safe Edge</li>
            <li>2× Aftershave Lotions (free)</li>
            <li>Travel Bag (free)</li>
            <li>Free shipping + 30-day guarantee</li>
          </ul>
          <a href="ManMade Precision Trimmer PDP.html" className="btn btn--gold btn--lg">
            Get The Kit →
          </a>
        </div>
      </div>
    </section>
  );
}

// ---------- COLLECTIONS (Shop All) ----------
// Maps product catalog -> visual type used by ProductCardSVG.
const CATALOG_TYPE_MAP = {
  'trimmer':     'trimmer',
  'nose-trimmer':'trimmer',
  'body-buffer': 'blade',     // silicone scrubber block-ish
  'face-buffer': 'blade',
  'aftershave':  'lotion',
  'travel-bag':  'bag',
  'kit':         'kit',
};

// Maps catalog.category -> filter chip id.
const CAT_TO_CHIP = {
  'Trimmer':   'trimmers',
  'Skincare':  'skincare',
  'Accessory': 'accessories',
  'Bundle':    'bundles',
};

function CollectionsPage() {
  const [cat, setCat] = React.useState('all');
  // Pull real catalog — kit first, then the rest in a natural order.
  const order = ['kit', 'trimmer', 'nose-trimmer', 'body-buffer', 'face-buffer', 'aftershave', 'travel-bag'];
  const products = order
    .map(k => window.PRODUCTS[k])
    .filter(Boolean)
    .map(p => ({
      id: p.key,
      name: p.fullName.replace('ManMade™ ', 'ManMade™ '),  // keep the ™
      sub: p.tagline,
      price: p.sale,
      was: p.price > p.sale ? p.price : null,
      rating: p.rating,
      reviewCount: p.reviewCount,
      tag: p.key === 'kit' ? 'Best Value' : (p.key === 'trimmer' ? 'Best Seller' : null),
      type: CATALOG_TYPE_MAP[p.key] || 'trimmer',
      chip: CAT_TO_CHIP[p.category] || 'all',
      href: p.href,
    }));

  const visible = cat === 'all' ? products : products.filter(p => p.chip === cat);

  const chips = [
    { id: 'all',         label: `All (${products.length})` },
    { id: 'trimmers',    label: 'Trimmers' },
    { id: 'skincare',    label: 'Skincare' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'bundles',     label: 'Bundles' },
  ];

  return (
    <>
      <section className="collections-head">
        <div className="wrap">
          <span className="eyebrow">Shop All</span>
          <h1>Built for<br/>the places razors ruin.</h1>
          <p>Every ManMade product starts with one rule: safe where it matters most.</p>
        </div>
      </section>

      <section className="collections pdp-section">
        <div className="wrap">
          <div className="collections__filters">
            {chips.map(c => (
              <button key={c.id} className={`chip${cat === c.id ? ' chip--active' : ''}`}
                      data-mm-action="filter-collection" data-filter={c.id}
                      onClick={() => setCat(c.id)}>{c.label}</button>
            ))}
          </div>
          <div className="collections__grid">
            {visible.map(p => (
              <a key={p.id} href={p.href} className="product-card">
                <div className="product-card__visual">
                  <ProductCardSVG type={p.type} productKey={p.id} />
                  {p.tag && <span className="product-card__tag">{p.tag}</span>}
                </div>
                <div className="product-card__body">
                  <div className="product-card__name">{p.name}</div>
                  <div className="product-card__sub">{p.sub}</div>
                  <div className="product-card__rating">
                    <span style={{ color: 'var(--gold-ink)' }}>★★★★★</span>
                    <span style={{ color: 'var(--muted)', fontSize: 11 }}>
                      {p.rating} ({p.reviewCount.toLocaleString()})
                    </span>
                  </div>
                  <div className="product-card__price">
                    <span className="now">${p.price.toFixed(2)}</span>
                    {p.was && <span className="was">${p.was.toFixed(2)}</span>}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ---------- ABOUT ----------
function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="wrap">
          <span className="eyebrow">Our Story</span>
          <h1>Built by men<br/>who got cut.</h1>
        </div>
      </section>

      <section className="about-body pdp-section">
        <div className="wrap about-body__grid">
          <div className="about-body__copy">
            <p className="lead">
              ManMade started in a bathroom, with a styptic pencil and a mirror.
              <strong> No one had built a trimmer for the places that actually needed one.</strong>
            </p>
            <p>
              Every product on the shelf was designed for faces — then marketed "everywhere."
              The razors were too aggressive. The trimmers were too bulky. The blades were too flat.
              And every guy we talked to had a story.
            </p>
            <p>
              So we spent three years engineering a ceramic edge that cuts hair but refuses
              to cut skin. We tested it on loose skin, in the shower, in bad lighting — the
              real conditions men trim in.
            </p>
            <p className="lead">
              Today, 50,000+ men trust ManMade. We're not a grooming brand.<br/>
              <strong>We're the tool built for one job, done right.</strong>
            </p>
          </div>
          <div className="about-body__side">
            <div className="about-body__stat">
              <div className="about-body__num">2021</div>
              <div className="about-body__label">Founded · Austin, TX</div>
            </div>
            <div className="about-body__stat">
              <div className="about-body__num">50K+</div>
              <div className="about-body__label">Men trust ManMade</div>
            </div>
            <div className="about-body__stat">
              <div className="about-body__num">3 yrs</div>
              <div className="about-body__label">R&D on one edge</div>
            </div>
            <div className="about-body__stat">
              <div className="about-body__num">4.7★</div>
              <div className="about-body__label">Across 4,600+ reviews</div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="wrap">
          <h2 style={{ textAlign: 'center', marginBottom: 48 }}>What we stand for.</h2>
          <div className="about-values__grid">
            <div className="about-values__item">
              <div className="about-values__num">01</div>
              <h3>Safe where it matters.</h3>
              <p>Every product is engineered around one principle: the skin you can't afford to cut.</p>
            </div>
            <div className="about-values__item">
              <div className="about-values__num">02</div>
              <h3>Discreet by default.</h3>
              <p>Unmarked boxes. Private billing. No loud branding on the shelf.</p>
            </div>
            <div className="about-values__item">
              <div className="about-values__num">03</div>
              <h3>30-day no-questions.</h3>
              <p>If it doesn't work for you, we buy it back. Because confidence earns trust.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ---------- CONTACT ----------
function ContactPage() {
  const [sent, setSent] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const formRef = React.useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const payload = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      topic: form.elements.topic.value,
      message: form.elements.message.value.trim(),
    };
    if (!window.MM.isEmail(payload.email)) { alert('Please enter a valid email.'); return; }
    setSubmitting(true);
    const res = await window.MM.submitContact(payload);
    setSubmitting(false);
    if (res.ok) { setSent(true); form.reset(); }
  };

  return (
    <>
      <section className="contact-hero">
        <div className="wrap">
          <span className="eyebrow">Contact Us</span>
          <h1>We read<br/>every message.</h1>
          <p>Real humans in Austin, TX. Response within 24 hours — usually faster.</p>
        </div>
      </section>

      <section className="contact-body pdp-section">
        <div className="wrap contact-body__grid">
          <form ref={formRef} className="contact-form" onSubmit={handleSubmit} data-mm-action="contact-submit">
            {sent ? (
              <div className="contact-form__success">
                <div style={{ fontSize: 48, marginBottom: 12 }}>✓</div>
                <h3>Got it. We'll be in touch.</h3>
                <p>Expect a reply within 24 hours from our Austin team.</p>
                <button type="button" className="btn" onClick={() => setSent(false)}>Send another</button>
              </div>
            ) : (
              <>
                <div className="contact-form__row">
                  <label>Name <input name="name" type="text" required placeholder="Your name" /></label>
                </div>
                <div className="contact-form__row">
                  <label>Email <input name="email" type="email" required placeholder="you@email.com" /></label>
                </div>
                <div className="contact-form__row">
                  <label>What's this about?
                    <select name="topic" required defaultValue="">
                      <option value="" disabled>Choose one</option>
                      <option>Order status / tracking</option>
                      <option>Product question</option>
                      <option>Return or refund</option>
                      <option>Wholesale / partnerships</option>
                      <option>Something else</option>
                    </select>
                  </label>
                </div>
                <div className="contact-form__row">
                  <label>Message <textarea name="message" rows="5" required placeholder="Tell us what's going on..." /></label>
                </div>
                <button type="submit" className="btn btn--gold btn--lg" style={{ width: '100%' }} disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send Message →'}
                </button>
                <div style={{ fontFamily: 'var(--fx-mono)', fontSize: 11, color: 'var(--muted)', textAlign: 'center', marginTop: 12, letterSpacing: '0.06em' }}>
                  🔒 PRIVATE · NEVER SHARED · 24H RESPONSE
                </div>
              </>
            )}
          </form>
          <div className="contact-info">
            <div className="contact-info__card">
              <div className="contact-info__label">Email</div>
              <div className="contact-info__val">hello@manmade.co</div>
            </div>
            <div className="contact-info__card">
              <div className="contact-info__label">Support Hours</div>
              <div className="contact-info__val">Mon–Fri · 9a–6p CT</div>
            </div>
            <div className="contact-info__card">
              <div className="contact-info__label">HQ</div>
              <div className="contact-info__val">Austin, TX</div>
            </div>
            <div className="contact-info__card">
              <div className="contact-info__label">Order tracking</div>
              <div className="contact-info__val" style={{ fontSize: 14 }}>
                Check your shipping email, or log in to your account.
              </div>
            </div>
            <div className="contact-info__faq">
              <div className="contact-info__label" style={{ marginBottom: 10 }}>Quick answers</div>
              <details><summary>How long is shipping?</summary><p>2–4 business days, free in the US.</p></details>
              <details><summary>What's the return policy?</summary><p>30 days, no questions. We buy it back.</p></details>
              <details><summary>Is my billing discreet?</summary><p>Unmarked box. "MM Co." on your statement.</p></details>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

Object.assign(window, {
  HomeHero, Marquee, HomeFeatures, HomeReviews, HomeCTA,
  CollectionsPage, AboutPage, ContactPage,
});
