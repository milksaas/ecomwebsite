// Sections F–J: Founder, Cost, Reviews, FAQ, Final CTA

function SectionF({ onAtcClick, founderTreatment }) {
  return (
    <section className="sec-f pdp-section">
      <div className="wrap">
        <div className="sec-f__grid">
          <div className="letter">
            <span className="eyebrow">From The Founder</span>
            <h2>A Note From The Founder.</h2>
            <p>I built ManMade after I cut myself badly enough to need stitches. I was 42. I'd been using the same razor for 20 years. Sitting in that urgent-care waiting room, I realized something stupid: every man I knew had a story like this — and nobody had built anything better.</p>
            <p>So we spent 3 years engineering <strong>Skin Safe Edge Technology</strong> with one goal: make a trimmer where the cuts stop. Not fewer cuts. <strong>Almost no cuts.</strong></p>
            <p>It's the only trimmer I use. And if it's not the only one you'll use after 30 days — send it back. The cuts stop, or we buy it back. That's it.</p>
            <div className="sign">
              <div className="sign__mark">J. Holloway</div>
              <div className="sign__name">Jordan Holloway</div>
              <div className="sign__role">Founder · ManMade Labs</div>
            </div>
          </div>
          <div className="ph portrait" data-label="FOUNDER PORTRAIT" />
        </div>
        <div className="sec-f__cta">
          <button className="btn btn--gold btn--lg" onClick={onAtcClick}>
            Try It — Cuts Stop Or We Buy It Back <span className="arr">→</span>
          </button>
          <div className="warn">⚠ Placeholder copy — confirm real founder story before launch</div>
        </div>
      </div>
    </section>
  );
}

function SectionG({ showCopay }) {
  const withoutItems = [
    { item: 'Razors + replacement blades', cost: '$180' },
    { item: 'Shaving cream + after-shave', cost: '$84' },
    { item: 'Styptic pencil / alum block', cost: '$25' },
    { item: 'Ingrown hair / bump treatment', cost: '$60' },
    ...(showCopay ? [{ item: 'One urgent-care co-pay (just in case)', cost: '$180' }] : []),
  ];
  const total = showCopay ? 529 : 349;

  return (
    <section className="sec-g pdp-section">
      <div className="wrap">
        <div className="sec-g__head">
          <span className="eyebrow">The Math</span>
          <h2>What You Were Spending Before.</h2>
        </div>
        <div className="sec-g__grid">
          <div className="cost-col">
            <div className="cost-col__label">Without ManMade · per year</div>
            <div className="cost-col__head">The old way.</div>
            {withoutItems.map((r, i) => (
              <div className="line" key={i}>
                <span>{r.item}</span>
                <b>{r.cost}</b>
              </div>
            ))}
            <div className="line total">
              <span>Total</span>
              <b>${total}/yr</b>
            </div>
          </div>
          <div className="cost-col cost-col--us">
            <div className="cost-col__label">With ManMade</div>
            <div className="cost-col__head">The new way.</div>
            <div className="line">
              <span>Precision Trimmer (one-time)</span>
              <b>$64.99</b>
            </div>
            <div className="line total">
              <span>Year 1 total</span>
              <b>$64.99</b>
            </div>
            <div className="line total big">
              <span>Every year after</span>
              <b>$0</b>
            </div>
          </div>
        </div>
        <p className="sec-g__callout">
          ManMade pays for itself in <em>7 weeks</em>. After that, it's pure savings — and your wife keeps noticing.
        </p>
      </div>
    </section>
  );
}

// Reuse OP's pagination/card pattern, styled to white+gold
function SectionH() {
  const PAGE_SIZE = 6;
  const TOTAL_PAGES = 42;
  const [page, setPage] = React.useState(1);

  const REVIEWS = [
    {
      title: "My wife noticed the next morning.",
      text: "Used it Sunday night. Monday she said I looked \"sharper\" without knowing why. Been using razors for 15 years — never saw a reaction like that from a trimmer.",
      author: "Chris D., 38 · Austin, TX",
      imgLabel: "SMILING CUSTOMER",
    },
    {
      title: "Zero nicks. Finally.",
      text: "I used to cut myself every single time. Six weeks in, zero. Not one. The rounded ceramic blades are the real deal.",
      author: "Mark G., 42 · Denver, CO",
      imgLabel: "TRIMMER IN HAND",
    },
    {
      title: "The itch is completely gone.",
      text: "Used to spend the day after shaving scratching like a dog. This thing cuts clean without irritating the skin. Night-and-day difference.",
      author: "Ben A., 35 · Chicago, IL",
      imgLabel: "HAPPY CUSTOMER",
    },
    {
      title: "Easier than I expected.",
      text: "Full cleanup in under 2 minutes. I thought I'd need a tutorial. I didn't. Turned it on, ran it, rinsed it, done.",
      author: "Sam K., 31 · Brooklyn, NY",
      imgLabel: "BATHROOM SHELF",
    },
    {
      title: "Switched from my razor.",
      text: "I'm a razor guy. Was a razor guy. Threw my Gillette in the drawer and honestly forgot it existed. The trimmer lives on the counter now.",
      author: "Tyler S., 44 · Phoenix, AZ",
      imgLabel: "RAZOR IN TRASH",
    },
    {
      title: "Better than the Manscaped one.",
      text: "Had the competitor's for two years. Bought this on a whim. It's not close — the guarded blades actually matter. Giving the old one to Goodwill.",
      author: "Jason M., 40 · Seattle, WA",
      imgLabel: "SIDE-BY-SIDE",
    },
  ];

  const pagerButtons = () => {
    const btns = [];
    const add = (n) => btns.push(
      <button key={n} className={n === page ? 'active' : ''} onClick={() => setPage(n)}>{n}</button>
    );
    const dots = (k) => btns.push(<span key={k} className="dots">…</span>);

    if (page <= 3) {
      [1,2,3].forEach(add); dots('a'); add(TOTAL_PAGES);
    } else if (page >= TOTAL_PAGES - 2) {
      add(1); dots('a');
      [TOTAL_PAGES-2, TOTAL_PAGES-1, TOTAL_PAGES].forEach(add);
    } else {
      add(1); dots('a'); add(page); dots('b'); add(TOTAL_PAGES);
    }
    return btns;
  };

  return (
    <section className="sec-h pdp-section" id="cr-reviews">
      <div className="sec-h__head">
        <span className="eyebrow">The Proof</span>
        <h2 style={{ marginTop: 14, marginBottom: 20, maxWidth: '14ch' }}>The Receipts.</h2>
        <div className="sec-h__summary">
          <span className="stars">★★★★★</span>
          <span className="avg"><b>4.7</b> / 5 · <b>4,600+ reviews</b></span>
        </div>
        <p className="sec-h__sub">Real results from guys who finally shaved <em>down there</em> without nicks, burn, or anxiety.</p>
      </div>
      <div className="sec-h__grid">
        {REVIEWS.map((r, i) => (
          <article className="rcard" key={`${page}-${i}`}>
            <div className="rcard__img ph" data-label={r.imgLabel} />
            <div className="rcard__body">
              <div className="rcard__head">
                <span className="rcard__stars">★★★★★</span>
                <span className="rcard__verified">✓ Verified</span>
              </div>
              <h4 className="rcard__title">{r.title}</h4>
              <p className="rcard__text">{r.text}</p>
              <div className="rcard__meta">
                <span className="rcard__author">{r.author}</span>
                <span className="rcard__product">Purchased ManMade Precision Trimmer</span>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="sec-h__pager">
        <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>‹</button>
        {pagerButtons()}
        <button disabled={page === TOTAL_PAGES} onClick={() => setPage(p => Math.min(TOTAL_PAGES, p + 1))}>›</button>
      </div>
      <div className="sec-h__link">
        <a href="#reviews" data-mm-action="scroll-reviews" onClick={(e) => { e.preventDefault(); const el = document.querySelector('.rw-section'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' }); }}>Read all 4,600+ reviews →</a>
      </div>
    </section>
  );
}

function SectionI() {
  const faqs = [
    {
      q: "Will it make me baby-smooth? I don't want to look hairless.",
      a: "No. ManMade trims close and clean, not bare. You'll still look like a man — just a much more presentable one."
    },
    {
      q: "Can my wife use it on her legs or bikini line?",
      a: "It's engineered for male anatomy. Some customers' partners use it on their legs — we recommend she try her own tool built for the job."
    },
    {
      q: "What if I've already tried Manscaped or Meridian?",
      a: <>Generic body trimmers weren't designed for curved, loose, sensitive skin. Our <strong>Skin Safe Edge Technology™</strong> is built only for that area. That's the difference.</>
    },
    {
      q: "How long does the battery last?",
      a: "90 minutes of run time per charge. USB-C fast-charges in 60 minutes. Roughly 30 trims between charges."
    },
    {
      q: "Does my wife need to know I'm using this?",
      a: "She'll notice on her own."
    },
    {
      q: "What about blade replacements?",
      a: "The ceramic cutting head is rated for 24 months of regular use. Replacement heads are $14.99 and ship free inside the US."
    },
    {
      q: "How discreet is the shipping?",
      a: "Plain kraft box. ManMade Labs on the return address. No product reference on the label."
    },
    {
      q: 'Walk me through the "Cuts Stop Or We Buy It Back" guarantee.',
      a: <>Try it for 30 days. If the cuts haven't stopped — if you've nicked yourself even once that wasn't your fault — email us. Full refund. <strong>You keep the trimmer.</strong></>
    },
  ];

  return (
    <section className="sec-i pdp-section">
      <div className="wrap">
        <div className="sec-i__head">
          <span className="eyebrow">Still Wondering?</span>
          <h2>The Last Of Your Questions.</h2>
        </div>
        <div className="faqs">
          {faqs.map((f, i) => (
            <details key={i}>
              <summary>
                <span>{f.q}</span>
                <span className="plus">+</span>
              </summary>
              <div className="ans">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionJ({ onAtcClick, headline }) {
  const headlines = {
    notice: <>She'll Notice <em>Tonight.</em></>,
    razor: <>The Razor <em>Is</em> The Problem.</>,
    fear:  <>Finally Trim <em>Without Fear.</em></>,
  };
  return (
    <section className="sec-j">
      <div className="sec-j__inner">
        <span className="eyebrow" style={{ color: 'var(--gold)' }}>Make The Switch</span>
        <h2 style={{ marginTop: 24 }}>{headlines[headline]}</h2>
        <p className="sub">Or the cuts stop and we buy it back.</p>
        <button className="btn btn--gold btn--huge" onClick={onAtcClick}>
          Make The Switch — 30-Day Guarantee <span className="arr">→</span>
        </button>
        <div className="sec-j__meta">
          Free US Shipping · <span>7,200+</span> men made the switch last month
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [email, setEmail] = React.useState('');
  const [subStatus, setSubStatus] = React.useState(null); // null | 'ok' | 'err'

  const handleSub = async (e) => {
    e.preventDefault();
    if (!window.MM?.isEmail(email)) { setSubStatus('err'); return; }
    const res = await window.MM.subscribeNewsletter(email);
    if (res?.ok) {
      setSubStatus('ok');
      setEmail('');
      setTimeout(() => setSubStatus(null), 4000);
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Guarantee strip */}
      <div className="footer-strip">
        <div className="wrap footer-strip__grid">
          <div className="footer-strip__item">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/>
            </svg>
            <div>
              <div className="footer-strip__title">30-Day Guarantee</div>
              <div className="footer-strip__sub">Cuts stop or we buy it back.</div>
            </div>
          </div>
          <div className="footer-strip__item">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="12" rx="2"/><path d="M6 7V5a6 6 0 0 1 12 0v2"/>
            </svg>
            <div>
              <div className="footer-strip__title">Discreet Shipping</div>
              <div className="footer-strip__sub">Plain box. "MM Co." on statement.</div>
            </div>
          </div>
          <div className="footer-strip__item">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 7h13l5 5v5h-3"/><path d="M3 17h10"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>
            </svg>
            <div>
              <div className="footer-strip__title">Free US Shipping</div>
              <div className="footer-strip__sub">On orders over $50. 2–4 days.</div>
            </div>
          </div>
          <div className="footer-strip__item">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v4h-4"/>
            </svg>
            <div>
              <div className="footer-strip__title">Real Support</div>
              <div className="footer-strip__sub">Austin, TX · 24hr response.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="footer__main">
        <div className="wrap footer__grid">
          {/* Brand + newsletter */}
          <div className="footer__brand">
            <div className="footer__logo">MANMADE<sup>®</sup></div>
            <p className="footer__tagline">Built for the places razors ruin.<br/>Engineered in Austin. Trusted by 50,000+ men.</p>

            <form className="footer__sub" onSubmit={handleSub} data-mm-action="footer-subscribe">
              <label className="footer__sub-label">Join the list. Get 10% off your first order.</label>
              <div className="footer__sub-row">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (subStatus) setSubStatus(null); }}
                  aria-label="Email address"
                  required
                />
                <button type="submit" className="footer__sub-btn">
                  {subStatus === 'ok' ? '✓ Subscribed' : 'Get 10% off →'}
                </button>
              </div>
              {subStatus === 'ok' && <div className="footer__sub-msg footer__sub-msg--ok">Check your inbox — code arrives in 60 seconds.</div>}
              {subStatus === 'err' && <div className="footer__sub-msg footer__sub-msg--err">Please enter a valid email.</div>}
              <div className="footer__sub-note">Private. Never shared. Unsubscribe anytime.</div>
            </form>

            <div className="footer__social">
              <a href="https://instagram.com/manmadelabs" aria-label="Instagram" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.3 2.3.4.6.2 1 .5 1.5 1 .5.5.8.9 1 1.5.1.4.3 1 .4 2.3.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.3 1.8-.4 2.3-.2.6-.5 1-1 1.5-.5.5-.9.8-1.5 1-.4.1-1 .3-2.3.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.3-2.3-.4-.6-.2-1-.5-1.5-1-.5-.5-.8-.9-1-1.5-.1-.4-.3-1-.4-2.3C2.1 15.6 2 15.2 2 12s0-3.6.1-4.8c.1-1.2.3-1.8.4-2.3.2-.6.5-1 1-1.5.5-.5.9-.8 1.5-1 .4-.1 1-.3 2.3-.4C8.4 2.2 8.8 2.2 12 2.2M12 0C8.7 0 8.3 0 7.1.1 5.8.1 5 .3 4.2.6c-.8.3-1.5.7-2.2 1.4C1.3 2.7.9 3.4.6 4.2.3 5 .1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.1.6 2.9.3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.6.5 2.9.6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.1-.3 2.9-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.6.6-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.3-2.1-.6-2.9-.3-.8-.7-1.5-1.4-2.2-.7-.7-1.4-1.1-2.2-1.4-.8-.3-1.6-.5-2.9-.6C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.9a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>
                <span>Instagram</span>
              </a>
              <a href="https://tiktok.com/@manmadelabs" aria-label="TikTok" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.6 6.3c-1.2-.1-2.3-.7-3.1-1.5-.8-.8-1.3-1.9-1.3-3.1V1h-3.6v13.5c0 1.5-1.2 2.7-2.7 2.7s-2.7-1.2-2.7-2.7 1.2-2.7 2.7-2.7c.3 0 .6.1.9.2V8.3c-.3-.1-.6-.1-.9-.1C6.5 8.2 3.6 11.1 3.6 14.7s2.9 6.5 6.5 6.5 6.5-2.9 6.5-6.5V8.6c1.3.9 2.9 1.4 4.6 1.4V6.3c-.5 0-1-.1-1.6 0z"/></svg>
                <span>TikTok</span>
              </a>
              <a href="https://youtube.com/@manmadelabs" aria-label="YouTube" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M23 7.3s-.2-1.6-.9-2.3c-.9-.9-1.8-.9-2.3-1C16.5 3.8 12 3.8 12 3.8s-4.5 0-7.8.2c-.5.1-1.4.1-2.3 1-.7.7-.9 2.3-.9 2.3S.8 9.2.8 11.1v1.8c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2.1.9 2.6 1 1.9.2 8 .2 8 .2s4.5 0 7.8-.2c.5-.1 1.4-.1 2.3-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.8c0-1.9-.2-3.8-.2-3.8zM9.7 15V8.3l5.8 3.4L9.7 15z"/></svg>
                <span>YouTube</span>
              </a>
              <a href="https://facebook.com/manmadelabs" aria-label="Facebook" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M13.4 22v-9h3l.4-3.5h-3.4V7.2c0-1 .3-1.7 1.7-1.7h1.8V2.4c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.6H6.6V13h3.1v9h3.7z"/></svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="footer__col">
            <div className="footer__col-title">Shop</div>
            <ul>
              <li><a href="Shop All.html">All Products</a></li>
              <li><a href="ManMade Precision Trimmer PDP.html">Precision Trimmer</a></li>
              <li><a href="ManMade Nose Trimmer PDP.html">Nose Trimmer</a></li>
              <li><a href="ManMade Body Buffer PDP.html">Body Buffer</a></li>
              <li><a href="ManMade Face Buffer PDP.html">Face Buffer</a></li>
              <li><a href="ManMade Aftershave PDP.html">Aftershave</a></li>
              <li><a href="ManMade Travel Bag PDP.html">Travel Bag</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <div className="footer__col-title">Company</div>
            <ul>
              <li><a href="About Us.html">Our Story</a></li>
              <li><a href="About Us.html#values">What We Stand For</a></li>
              <li><a href="Press.html">Press</a></li>
              <li><a href="Careers.html">Careers</a></li>
              <li><a href="Wholesale.html">Wholesale</a></li>
              <li><a href="Loyalty.html">Loyalty Program</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <div className="footer__col-title">Help</div>
            <ul>
              <li><a href="Contact.html">Contact Us</a></li>
              <li><a href="FAQ.html">FAQ</a></li>
              <li><a href="Shipping.html">Shipping</a></li>
              <li><a href="Returns.html">Returns &amp; Refunds</a></li>
              <li><a href="Track Order.html">Track Order</a></li>
              <li><a href="Warranty.html">Warranty</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <div className="footer__col-title">Contact</div>
            <ul className="footer__contact">
              <li>
                <span className="footer__contact-label">Support</span>
                <a href="mailto:support@manmadelabs.com">support@manmadelabs.com</a>
              </li>
              <li>
                <span className="footer__contact-label">Hours</span>
                <span>Mon–Fri · 9a–6p CT</span>
              </li>
              <li>
                <span className="footer__contact-label">HQ</span>
                <span>Austin, TX · USA</span>
              </li>
              <li>
                <span className="footer__contact-label">Site</span>
                <a href="https://manmadelabs.com">manmadelabs.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="wrap footer__bottom-inner">
          <div className="footer__legal">
            <span>© {year} ManMade Labs, Inc. All rights reserved.</span>
            <a href="Privacy.html">Privacy Policy</a>
            <a href="Terms.html">Terms of Service</a>
            <a href="Refund Policy.html">Refund Policy</a>
            <a href="Shipping.html">Shipping Policy</a>
            <a href="Accessibility.html">Accessibility</a>
            <a href="Do Not Sell.html">Do Not Sell My Info</a>
          </div>
          <div className="footer__pay">
            <span className="footer__pay-label">We accept</span>
            {[
              { k:'visa',    label:'VISA' },
              { k:'mc',      label:'MC' },
              { k:'amex',    label:'AMEX' },
              { k:'discover',label:'DISC' },
              { k:'paypal',  label:'PayPal' },
              { k:'applepay',label:'Pay' },
              { k:'gpay',    label:'GPay' },
              { k:'shop',    label:'Shop' },
              { k:'klarna',  label:'Klarna' },
              { k:'afterpay',label:'Afterpay' },
            ].map(p => (
              <span key={p.k} className={`footer__pay-pill footer__pay-pill--${p.k}`}>{p.label}</span>
            ))}
          </div>
        </div>
        <div className="wrap footer__disclaimer">
          Results vary. ManMade Labs products are grooming tools, not medical devices. Not for use on open wounds or broken skin.
          Consult a physician for medical conditions. Product photography is illustrative.
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { SectionF, SectionG, SectionH, SectionI, SectionJ, Footer });
