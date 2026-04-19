// Reusable PDP shell for secondary SKUs.
// The main Trimmer PDP stays bespoke (it has A-J sections, review wall, etc.)
// The other five products share this leaner shell.

function GenericPDP({ product, timer, openCart }) {
  const [thumbIdx, setThumbIdx] = React.useState(0);
  const [qty, setQty] = React.useState(1);
  const [accordion, setAccordion] = React.useState(null);

  const save = Math.round(product.price - product.sale);
  const savePct = Math.round(((product.price - product.sale) / product.price) * 100);
  const thumbs = [0, 1, 2, 3, 4];

  const addToCart = () => {
    window.MM && window.MM.addToCart(product.variantKey, qty);
    openCart();
  };

  return (
    <>
      {/* HERO */}
      <div className="hero">
        <div className="wrap">
          <div className="hero__grid">
            {/* Gallery */}
            <div className="hero__gallery">
              <div className="hero__thumbs">
                {thumbs.map(i => (
                  <button
                    key={i}
                    className={`hero__thumb ph ${i === thumbIdx ? 'is-active' : ''}`}
                    data-label={`${i + 1}`}
                    aria-label={`View image ${i + 1}`}
                    onClick={() => setThumbIdx(i)}
                  />
                ))}
              </div>
              <div className="hero__main-wrap">
                <div className="hero__main ph" data-label={`${product.name.toUpperCase()} — ANGLE ${thumbIdx + 1}`}>
                  <button
                    className="hero__arrow hero__arrow--prev"
                    aria-label="Previous image"
                    onClick={() => setThumbIdx((thumbIdx - 1 + thumbs.length) % thumbs.length)}
                  >‹</button>
                  <button
                    className="hero__arrow hero__arrow--next"
                    aria-label="Next image"
                    onClick={() => setThumbIdx((thumbIdx + 1) % thumbs.length)}
                  >›</button>
                  <div className="badge-stack">
                    <div className="free-badge">
                      BEST<span>SELLER</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Buybox */}
            <div className="buybox gen-buybox">
              <div className="gen-buybox__crumb">Home / {product.category} / {product.name}</div>
              <h1 className="gen-buybox__title">{product.fullName}</h1>
              <div className="gen-buybox__tag">{product.tagline}</div>

              <div className="gen-buybox__rating">
                <span className="gen-buybox__stars">{'★'.repeat(Math.round(product.rating))}</span>
                <span className="gen-buybox__rating-num">{product.rating}</span>
                <a
                  href="#reviews"
                  className="gen-buybox__rating-count"
                  onClick={e => { e.preventDefault(); document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
                >{product.reviewCount.toLocaleString()} verified reviews</a>
              </div>

              <div className="gen-buybox__prices">
                <span className="gen-buybox__sale">${product.sale.toFixed(2)}</span>
                <span className="gen-buybox__was">${product.price.toFixed(2)}</span>
                <span className="gen-buybox__save">Save ${save} ({savePct}% off)</span>
              </div>

              <div className="gen-buybox__timer">
                🔥 <strong>Sale ends in {timer}</strong>
              </div>

              <ul className="gen-buybox__bullets">
                {product.shortBenefits.map((b, i) => (
                  <li key={i}>
                    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                      <circle cx="8" cy="8" r="8" fill="var(--gold)" />
                      <path d="M4.5 8 L7 10.5 L11.5 6" stroke="var(--ink)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>

              <div className="gen-buybox__qty">
                <span className="gen-buybox__qty-label">Qty</span>
                <div className="gen-buybox__qty-ctrl">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">+</button>
                </div>
              </div>

              <button
                className="btn btn--gold btn--lg atc-btn"
                data-mm-action="add-to-cart"
                data-variant={product.variantKey}
                onClick={addToCart}
              >
                Add to Cart — ${(product.sale * qty).toFixed(2)} →
              </button>

              <div className="gen-buybox__trust">
                <div><span>🔒</span> Encrypted checkout</div>
                <div><USFlag size={14} style={{marginRight:4}} /> Free US shipping over $60</div>
                <div><span>📦</span> Ships in plain box</div>
                <div><span>↩</span> 30-day no-risk return</div>
              </div>

              <div className="gen-buybox__pay">
                <span>VISA</span>·<span>MC</span>·<span>AMEX</span>·<span>SHOP PAY</span>·<span>PAYPAL</span>·<span>APPLE PAY</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CREDIBILITY BAND */}
      <div className="cred-band">
        <div className="wrap cred-band__inner">
          <div><strong>{product.reviewCount.toLocaleString()}+</strong> Verified Buyers</div>
          <div><strong>★ {product.rating}</strong> Avg Rating</div>
          <div><strong>30 Day</strong> Guarantee</div>
          <div><strong>Free</strong> US Shipping</div>
        </div>
      </div>

      {/* PROBLEM / HERO COPY */}
      <section className="gen-sec gen-sec--problem">
        <div className="wrap gen-sec__inner">
          <div className="gen-sec__eyebrow">The Problem</div>
          <h2 className="gen-sec__head">{product.hero}</h2>
          <p className="gen-sec__lede">{product.lede}</p>
        </div>
      </section>

      {/* BENEFITS / WHY IT WORKS */}
      <section className="gen-sec gen-sec--benefits">
        <div className="wrap">
          <div className="gen-sec__eyebrow">Why It Works</div>
          <h2 className="gen-sec__head gen-sec__head--sm">Built for the job nothing else was built for.</h2>
          <div className="gen-benefits">
            {product.shortBenefits.map((b, i) => (
              <div className="gen-benefit" key={i}>
                <div className="gen-benefit__num">0{i + 1}</div>
                <div className="gen-benefit__name">{b}</div>
                <div className="gen-benefit__body">
                  {[
                    'Engineered with medical-grade materials. Tested against the real-world conditions this tool operates in — not a lab bench.',
                    'The difference you feel on day one is the difference that compounds over six months.',
                    'Skin reacts. Bacteria accumulate. Cheap tools ignore this. We didn\'t.',
                  ][i] || ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IN-USE SHOWCASE */}
      <section className="gen-sec gen-sec--showcase">
        <div className="wrap">
          <div className="gen-showcase">
            <div className="gen-showcase__img ph" data-label={`${product.name.toUpperCase()} · IN USE`} />
            <div className="gen-showcase__copy">
              <div className="gen-sec__eyebrow">In The Real World</div>
              <h2 className="gen-sec__head gen-sec__head--sm">The morning routine, solved.</h2>
              <p>Two minutes. In the shower or on the counter. No instruction manual, no fiddly settings — pick it up and it works exactly like you expect.</p>
              <button
                className="btn btn--gold btn--lg"
                data-mm-action="add-to-cart"
                data-variant={product.variantKey}
                onClick={addToCart}
              >
                Add to Cart — ${product.sale.toFixed(2)} →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section className="gen-sec gen-sec--compare">
        <div className="wrap">
          <div className="gen-sec__eyebrow">The Shelf You're Replacing</div>
          <h2 className="gen-sec__head gen-sec__head--sm">Why the alternatives keep failing.</h2>
          <div className="gen-compare">
            <div className="gen-compare__col">
              <div className="gen-compare__head">What you've been using</div>
              <ul>
                <li>Designed for something else entirely</li>
                <li>Breaks down in 3–6 months</li>
                <li>Harbors bacteria you can't see</li>
                <li>Ignores skin that actually reacts</li>
              </ul>
            </div>
            <div className="gen-compare__col gen-compare__col--win">
              <div className="gen-compare__head">{product.fullName}</div>
              <ul>
                <li>Purpose-built for this single job</li>
                <li>Rated for 5+ years of daily use</li>
                <li>Antibacterial materials, washable</li>
                <li>Skin-safe engineering, top to bottom</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF — MINI */}
      <section className="gen-sec gen-sec--proof" id="reviews">
        <div className="wrap">
          <div className="gen-sec__eyebrow">What Buyers Say</div>
          <div className="gen-proof__top">
            <div className="gen-proof__big">
              <div className="gen-proof__stars">★★★★★</div>
              <div className="gen-proof__rating">{product.rating}</div>
              <div className="gen-proof__count">{product.reviewCount.toLocaleString()} verified reviews</div>
            </div>
          </div>
          <div className="gen-proof__grid">
            {[
              { name: 'Daniel R.', text: `Two weeks in. I don't know what else to say — it just works.`, age: '38' },
              { name: 'Marcus T.', text: `Tried three other things before this. Should have skipped straight to it.`, age: '29' },
              { name: 'Chris W.',  text: `Wife noticed. That's the review.`, age: '45' },
              { name: 'Anthony L.', text: `My dopp kit has two of these now — one for home, one for travel.`, age: '33' },
            ].map((r, i) => (
              <div className="gen-proof__card" key={i}>
                <div className="gen-proof__card-stars">★★★★★</div>
                <p className="gen-proof__card-text">"{r.text}"</p>
                <div className="gen-proof__card-meta">
                  <span>{r.name}, {r.age}</span>
                  <span className="gen-proof__card-verified">✓ Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="gen-sec gen-sec--faq">
        <div className="wrap">
          <div className="gen-sec__eyebrow">Questions</div>
          <h2 className="gen-sec__head gen-sec__head--sm">The things guys ask us.</h2>
          <div className="gen-faqs">
            {[
              { q: 'How long does it last?', a: 'Designed for 5+ years of daily use. We\'ve stress-tested past 10,000 cycles.' },
              { q: 'Is it safe for sensitive skin?', a: 'Yes. Dermatologist-tested. We use medical-grade materials and skin-safe engineering throughout.' },
              { q: 'How is it shipped?', a: 'Free US shipping on orders $60+. Plain discreet box, no product name printed anywhere.' },
              { q: 'What if I don\'t like it?', a: '30-day no-questions-asked return. Keep it, use it, ship it back if it\'s not for you.' },
              { q: 'Does it come with batteries / charger / anything else?', a: 'Everything you need is in the box. No surprise add-ons.' },
            ].map((f, i) => (
              <details key={i} className="gen-faq" open={accordion === i} onToggle={e => e.target.open && setAccordion(i)}>
                <summary>
                  <span>{f.q}</span>
                  <span className="gen-faq__plus">{accordion === i ? '−' : '+'}</span>
                </summary>
                <div className="gen-faq__a">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="gen-sec gen-sec--final">
        <div className="wrap gen-final">
          <div className="gen-final__eyebrow">One more time</div>
          <h2 className="gen-final__head">Stop thinking about it.</h2>
          <p className="gen-final__sub">{product.lede}</p>

          <div className="gen-final__pricebox">
            <div className="gen-final__prices">
              <span className="gen-final__sale">${product.sale.toFixed(2)}</span>
              <span className="gen-final__was">${product.price.toFixed(2)}</span>
            </div>
            <div className="gen-final__save">Save ${save} · Free Shipping · 30-Day Guarantee</div>
          </div>

          <button
            className="btn btn--gold btn--lg"
            data-mm-action="add-to-cart"
            data-variant={product.variantKey}
            onClick={addToCart}
          >
            Add to Cart — ${product.sale.toFixed(2)} →
          </button>

          <div className="gen-final__trust">
            🔒 Encrypted · <USFlag size={13} style={{marginRight:2}} /> Free Ship · 📦 Discreet · ↩ 30-Day Returns
          </div>
        </div>
      </section>
    </>
  );
}

Object.assign(window, { GenericPDP });
