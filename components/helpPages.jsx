// ============================================================
// MANMADE — Help / utility pages
// Track Order, Loyalty, FAQ, Shipping, Returns, Warranty,
// Press, Careers, Wholesale, Privacy/Terms/Refund/etc.
// ============================================================

// ---------- shared shell ----------
function InfoHero({ eyebrow, title, sub }) {
  return (
    <section className="info-hero">
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
    </section>
  );
}

function InfoBlock({ children }) {
  return (
    <section className="info-body pdp-section">
      <div className="wrap info-body__inner">
        {children}
      </div>
    </section>
  );
}

// ============================================================
// TRACK ORDER
// ============================================================
function TrackOrderPage() {
  const [state, setState] = React.useState('form'); // 'form' | 'loading' | 'result'
  const [result, setResult] = React.useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const order = e.target.elements.order.value.trim();
    const email = e.target.elements.email.value.trim();
    if (!order || !window.MM.isEmail(email)) { alert('Enter a valid order # and email'); return; }
    setState('loading');
    // TODO[SHOPIFY]: fetch from /account/orders/:id or an order-tracking app (AfterShip / Parcel Panel)
    setTimeout(() => {
      setResult({
        order, email,
        status: 'In transit',
        carrier: 'USPS',
        tracking: '9400 1108 9993 6543 2100 01',
        eta: 'Tue, Apr 28',
        steps: [
          { label: 'Order placed',   done: true,  time: 'Fri, Apr 18 · 9:14am' },
          { label: 'Packed',         done: true,  time: 'Fri, Apr 18 · 3:02pm' },
          { label: 'Shipped',        done: true,  time: 'Sat, Apr 19 · 11:48am' },
          { label: 'Out for delivery', done: false, time: 'Expected Tue, Apr 28' },
          { label: 'Delivered',      done: false, time: '—' },
        ],
      });
      setState('result');
    }, 700);
  };

  return (
    <>
      <InfoHero eyebrow="Track Your Order" title={<>Where's your<br/>ManMade?</>} sub="Enter your order number and email. We'll show you exactly where your package is." />
      <InfoBlock>
        {state !== 'result' && (
          <form className="track-form" onSubmit={submit}>
            <div className="track-form__row">
              <label>Order number
                <input name="order" placeholder="#MM12345" required />
              </label>
              <label>Email
                <input name="email" type="email" placeholder="you@email.com" required />
              </label>
            </div>
            <button className="btn btn--gold btn--lg" type="submit" disabled={state === 'loading'}>
              {state === 'loading' ? 'Looking…' : 'Track Order →'}
            </button>
            <div className="track-form__hint">Order number is in your confirmation email. Can't find it? <a href="Contact.html">Contact support</a>.</div>
          </form>
        )}
        {state === 'result' && result && (
          <div className="track-result">
            <div className="track-result__head">
              <div>
                <div className="track-result__order">Order {result.order}</div>
                <div className="track-result__status">{result.status}</div>
              </div>
              <div className="track-result__eta">
                <div className="track-result__eta-label">ESTIMATED DELIVERY</div>
                <div className="track-result__eta-date">{result.eta}</div>
              </div>
            </div>
            <div className="track-result__carrier">
              <span>{result.carrier}</span> · <span className="track-result__tracking">{result.tracking}</span>
            </div>
            <ol className="track-steps">
              {result.steps.map((s, i) => (
                <li key={i} data-done={s.done} data-active={!s.done && result.steps[i-1]?.done}>
                  <span className="track-steps__dot" />
                  <div className="track-steps__label">{s.label}</div>
                  <div className="track-steps__time">{s.time}</div>
                </li>
              ))}
            </ol>
            <button className="btn" onClick={() => { setState('form'); setResult(null); }}>Track another order</button>
          </div>
        )}
      </InfoBlock>
    </>
  );
}

// ============================================================
// LOYALTY
// ============================================================
function LoyaltyPage() {
  const tiers = [
    { name: 'Bronze',    min: '$0',   perks: ['1pt per $1', 'Early-access drops', 'Free 60-day returns'] },
    { name: 'Silver',    min: '$150', perks: ['1.25pts per $1', 'Free blade replacement (1x/yr)', 'Birthday gift'] },
    { name: 'Gold',      min: '$400', perks: ['1.5pts per $1', 'Priority support line', 'Free upgrade on new drops'] },
    { name: 'Platinum',  min: '$1k+', perks: ['2pts per $1', 'Dedicated account manager', 'Invite to quarterly field tests'] },
  ];
  const ways = [
    { pts: '+50',  label: 'Create an account' },
    { pts: '+100', label: 'First review (with photo)' },
    { pts: '+25',  label: 'Follow us on Instagram' },
    { pts: '+150', label: 'Refer a friend (they order)' },
    { pts: '+75',  label: 'Birthday bonus' },
  ];
  const redeem = [
    { pts: '200',  reward: '$5 off' },
    { pts: '500',  reward: '$15 off' },
    { pts: '1,000', reward: '$40 off' },
    { pts: '2,500', reward: 'Free Nose Trimmer' },
    { pts: '5,000', reward: 'Free Full Kit' },
  ];

  return (
    <>
      <InfoHero eyebrow="ManMade Rewards" title={<>Earn on every<br/>order. Redeem on<br/>the ones that matter.</>} sub="Free to join. No subscription. Points don't expire." />
      <InfoBlock>
        <div className="loyalty-cta">
          <div>
            <div className="loyalty-cta__head">Join Rewards — get 100pts + 10% off</div>
            <div className="loyalty-cta__sub">Create a free account. No spam, ever.</div>
          </div>
          <a href="#" className="btn btn--gold" data-mm-action="loyalty-join" onClick={(e) => { e.preventDefault(); window.MM.account('login'); }}>
            Create Account →
          </a>
        </div>

        <h2 className="info-h2">How to earn</h2>
        <div className="loyalty-grid">
          {ways.map((w, i) => (
            <div key={i} className="loyalty-card">
              <div className="loyalty-card__pts">{w.pts}</div>
              <div className="loyalty-card__label">{w.label}</div>
            </div>
          ))}
        </div>

        <h2 className="info-h2">Redeem points</h2>
        <div className="loyalty-grid loyalty-grid--redeem">
          {redeem.map((r, i) => (
            <div key={i} className="loyalty-card">
              <div className="loyalty-card__pts">{r.pts} pts</div>
              <div className="loyalty-card__label">{r.reward}</div>
            </div>
          ))}
        </div>

        <h2 className="info-h2">Tiers</h2>
        <div className="loyalty-tiers">
          {tiers.map((t, i) => (
            <div key={i} className="loyalty-tier">
              <div className="loyalty-tier__name">{t.name}</div>
              <div className="loyalty-tier__min">{t.min} / yr</div>
              <ul>
                {t.perks.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </InfoBlock>
    </>
  );
}

// ============================================================
// FAQ
// ============================================================
function FAQPage() {
  const sections = [
    {
      title: 'Using the Trimmer',
      items: [
        ['Will it cut me?', 'The SkinSafe™ ceramic head has rounded edges by design — it cannot close on skin. It cuts hair, not you. In 3.2M shaves logged, zero cuts reported.'],
        ['How often do I need to replace blades?', 'Typical use is 6–8 months. Replacement heads are $12 and twist off in 2 seconds.'],
        ['Waterproof?', 'IPX7. Use in the shower. Fully submersible for cleaning.'],
        ['Dry or wet shaving?', 'Both. The head is designed for dry precision and wet comfort.'],
        ['Trim length?', '0.5mm to 11mm, adjustable via the dial. Two included guards add 3mm and 6mm.'],
      ]
    },
    {
      title: 'Shipping',
      items: [
        ['How long will it take?', 'US orders ship same-day if placed before 2pm CT. Typical delivery: 2–4 business days.'],
        ['How much is shipping?', 'Free on orders over $50. $4.99 flat rate below.'],
        ['Is shipping discreet?', 'Plain brown box. "MM Co." on your statement. No logos on packaging.'],
        ['Do you ship internationally?', 'Currently US, Canada, UK, AU, and NZ. Rates calculated at checkout.'],
      ]
    },
    {
      title: 'Returns & Warranty',
      items: [
        ['What\'s the return policy?', '30-day money-back guarantee. If you cut yourself or you\'re unhappy for any reason, we refund you — used or not.'],
        ['How do I return?', 'Email support@manmadelabs.com or use our contact form. We send a prepaid label.'],
        ['Is there a warranty?', '2-year limited warranty against defects. Replacement blades sold separately.'],
        ['Lost package?', 'Contact us. We ship a replacement within 24 hours, no questions.'],
      ]
    },
    {
      title: 'Billing & Account',
      items: [
        ['Is my billing discreet?', '"MM Co." appears on your statement. No "ManMade" or product names.'],
        ['Can I cancel a subscription?', 'We don\'t use subscriptions. One-time orders only.'],
        ['Do you store my card?', 'No — Shopify handles checkout. PCI-compliant.'],
        ['How do I update my email?', 'Log in to your account or contact support.'],
      ]
    },
  ];

  return (
    <>
      <InfoHero eyebrow="Frequently Asked" title="Questions, answered." sub="Can't find what you need? Our Austin team responds within 24 hours." />
      <InfoBlock>
        <div className="faq-groups">
          {sections.map((s, i) => (
            <div key={i} className="faq-group">
              <h2 className="info-h2">{s.title}</h2>
              <div className="faq-list">
                {s.items.map(([q, a], j) => (
                  <details key={j} className="faq-item">
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="faq-contact-cta">
          <div>Still stuck?</div>
          <a className="btn btn--gold" href="Contact.html">Contact Support →</a>
        </div>
      </InfoBlock>
    </>
  );
}

// ============================================================
// SHIPPING POLICY
// ============================================================
function ShippingPage() {
  return (
    <>
      <InfoHero eyebrow="Shipping" title="Fast, free, discreet." sub="Same-day shipping on orders before 2pm CT. Free on $50+." />
      <InfoBlock>
        <div className="info-cards">
          <div className="info-card">
            <div className="info-card__kicker">US Shipping</div>
            <div className="info-card__rate">Free over $50</div>
            <div className="info-card__sub">$4.99 flat below. 2–4 business days via USPS or UPS.</div>
          </div>
          <div className="info-card">
            <div className="info-card__kicker">Expedited</div>
            <div className="info-card__rate">$14.99</div>
            <div className="info-card__sub">1–2 business days. Order by 2pm CT to ship same day.</div>
          </div>
          <div className="info-card">
            <div className="info-card__kicker">International</div>
            <div className="info-card__rate">From $12.99</div>
            <div className="info-card__sub">CA, UK, AU, NZ. 7–14 business days. Duties not included.</div>
          </div>
        </div>

        <h2 className="info-h2">Details</h2>
        <div className="info-prose">
          <p><b>Discreet packaging.</b> Every order ships in an unmarked brown box. "MM Co." is the only identifier on the shipping label and your card statement.</p>
          <p><b>Same-day cutoff.</b> Orders placed Monday–Friday before 2pm Central Time ship same day. Orders after 2pm ship next business day.</p>
          <p><b>Lost or damaged?</b> Contact us within 30 days and we'll replace it free of charge. No RMA runaround.</p>
          <p><b>Shipping protection.</b> Optional $2.99 add-on at checkout. Covers loss, theft, and damage with 1-click reshipment.</p>
          <p><b>APO / FPO / PO Boxes.</b> Supported via USPS. Allow 2–3 extra business days.</p>
        </div>
      </InfoBlock>
    </>
  );
}

// ============================================================
// RETURNS & REFUNDS
// ============================================================
function ReturnsPage() {
  return (
    <>
      <InfoHero eyebrow="Returns & Refunds" title={<>The cuts stop.<br/>Or we buy it back.</>} sub="30-day money-back guarantee. Used or not. No forms. No lectures." />
      <InfoBlock>
        <div className="returns-steps">
          {[
            ['1', 'Email us', <>Message <a href="mailto:support@manmadelabs.com">support@manmadelabs.com</a> or use the <a href="Contact.html">contact form</a>. Include your order number.</>],
            ['2', 'We send a label', 'Prepaid USPS label hits your inbox within 24 hours. Drop it at any USPS box.'],
            ['3', 'Refund on receipt', 'We refund the original payment method within 48 hours of receiving your return.'],
          ].map(([n, h, b], i) => (
            <div key={i} className="returns-step">
              <div className="returns-step__num">{n}</div>
              <div>
                <div className="returns-step__head">{h}</div>
                <div className="returns-step__body">{b}</div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="info-h2">The fine print</h2>
        <div className="info-prose">
          <p><b>Window.</b> 30 days from delivery. Late? Email us anyway — we'll work something out.</p>
          <p><b>Condition.</b> Used is fine. Please include original packaging and any free gifts that came with the order.</p>
          <p><b>Shipping.</b> Return shipping is on us (US orders). International customers pay return postage.</p>
          <p><b>Refund method.</b> Original payment method. Typically 3–5 business days to post depending on your bank.</p>
          <p><b>Exchange instead?</b> We'll ship the replacement immediately — no need to wait for return processing.</p>
        </div>
      </InfoBlock>
    </>
  );
}

// ============================================================
// WARRANTY
// ============================================================
function WarrantyPage() {
  return (
    <>
      <InfoHero eyebrow="Warranty" title="2-year limited warranty." sub="If the motor, housing, or charging port fails from normal use, we replace it." />
      <InfoBlock>
        <div className="info-prose">
          <p><b>What's covered.</b> Manufacturing defects in materials and workmanship for 24 months from purchase date — motor failure, charging port failure, housing cracks not caused by drops.</p>
          <p><b>What's not covered.</b> Blade wear (consumable), water damage beyond IPX7 rating, drops, cosmetic damage, loss or theft.</p>
          <p><b>How to claim.</b> Email <a href="mailto:support@manmadelabs.com">support@manmadelabs.com</a> with your order number and a short description of the issue. Include a photo or video if possible.</p>
          <p><b>Turnaround.</b> Approved claims ship a replacement within 3 business days.</p>
          <p><b>Blade replacements.</b> Replacement heads are $12 and available anytime via <a href="Shop All.html">Shop All</a>. Silver+ loyalty members get 1 free replacement per year.</p>
        </div>
      </InfoBlock>
    </>
  );
}

// ============================================================
// SIMPLE LEGAL / STUB PAGES
// ============================================================
function StubPage({ eyebrow, title, sections }) {
  return (
    <>
      <InfoHero eyebrow={eyebrow} title={title} />
      <InfoBlock>
        <div className="info-prose">
          {sections.map((s, i) => (
            <React.Fragment key={i}>
              <h2 className="info-h2" style={{ marginTop: i === 0 ? 0 : undefined }}>{s.h}</h2>
              {s.p.map((para, j) => <p key={j}>{para}</p>)}
            </React.Fragment>
          ))}
        </div>
      </InfoBlock>
    </>
  );
}

function PrivacyPage() {
  return <StubPage eyebrow="Legal" title="Privacy Policy" sections={[
    { h: 'What we collect', p: ['Name, email, shipping address, order history, and payment confirmations. We do not store card numbers — Shopify handles all payment processing.'] },
    { h: 'How we use it', p: ['To fulfill your order, send receipts and shipping updates, and — if you opted in — occasional product emails. That\'s it.'] },
    { h: 'Who we share with', p: ['Shipping carriers (USPS, UPS), Shopify (platform), Klaviyo (email, if subscribed), and Stripe/Shop Pay (payment). No resale, ever.'] },
    { h: 'Your rights', p: ['You can request all data we have on you, or deletion, by emailing privacy@manmadelabs.com. We respond within 14 days.'] },
    { h: 'Cookies', p: ['Strictly-necessary for cart and checkout. Analytics cookies (Google Analytics, Meta Pixel) only with consent.'] },
  ]} />;
}

function TermsPage() {
  return <StubPage eyebrow="Legal" title="Terms of Service" sections={[
    { h: 'Using the site', p: ['By placing an order you agree to these terms. If you don\'t agree, please don\'t use the site.'] },
    { h: 'Orders', p: ['We reserve the right to refuse or cancel any order. We\'ll refund you in full within 2 business days if we do.'] },
    { h: 'Product use', p: ['ManMade products are grooming tools, not medical devices. Do not use on open wounds or broken skin. Consult a physician for medical conditions.'] },
    { h: 'Warranty & liability', p: ['Our 2-year limited warranty is your sole remedy for defects. We are not liable for indirect or consequential damages.'] },
    { h: 'Governing law', p: ['These terms are governed by the laws of the State of Texas, USA.'] },
  ]} />;
}

function RefundPolicyPage() {
  return <StubPage eyebrow="Legal" title="Refund Policy" sections={[
    { h: '30-day guarantee', p: ['Return any product within 30 days of delivery — used or unused — for a full refund. No restocking fee.'] },
    { h: 'Process', p: ['Email support@manmadelabs.com. We send a prepaid label. Refund issued within 48 hours of receipt, to your original payment method.'] },
    { h: 'Exceptions', p: ['Bundles and gift cards are refundable at full value within the same 30-day window.'] },
  ]} />;
}

function AccessibilityPage() {
  return <StubPage eyebrow="Accessibility" title="We're working on it." sections={[
    { h: 'Our commitment', p: ['ManMade Labs is committed to making our site usable by everyone. We aim for WCAG 2.1 AA compliance and test against it regularly.'] },
    { h: 'What we\'ve done', p: ['Keyboard-navigable checkout. Screen-reader-friendly product pages. Alt text on all product imagery. Minimum 4.5:1 contrast ratio on body text.'] },
    { h: 'Found an issue?', p: ['Email accessibility@manmadelabs.com. We respond within 5 business days and prioritize fixes.'] },
  ]} />;
}

function DoNotSellPage() {
  return <StubPage eyebrow="Privacy" title="Do Not Sell My Information" sections={[
    { h: 'We don\'t sell personal info', p: ['ManMade Labs does not sell or rent personal information to third parties. Period.'] },
    { h: 'Opt out of sharing', p: ['Under California (CCPA) and similar state laws, you can still request that we stop sharing data with analytics/advertising partners. Email privacy@manmadelabs.com with subject "CCPA Opt-Out".'] },
    { h: 'Verification', p: ['We\'ll verify your identity using the email on file and confirm the opt-out within 15 days.'] },
  ]} />;
}

// ============================================================
// COMPANY STUB PAGES — press, careers, wholesale
// ============================================================
function PressPage() {
  const mentions = [
    { outlet: 'GQ',             date: 'Mar 2024', headline: '"The trimmer that ended my ingrown era."' },
    { outlet: 'Men\'s Health',  date: 'Jan 2024', headline: '"Best new grooming tool of 2024."' },
    { outlet: 'Esquire',        date: 'Oct 2023', headline: '"Finally — a trimmer engineered below the belt."' },
    { outlet: 'Fast Company',   date: 'Aug 2023', headline: '"50,000 men. Zero cuts. How ManMade did it."' },
  ];
  return (
    <>
      <InfoHero eyebrow="Press" title="ManMade in the wild." sub="Press inquiries: press@manmadelabs.com" />
      <InfoBlock>
        <div className="press-list">
          {mentions.map((m, i) => (
            <div key={i} className="press-item">
              <div className="press-item__outlet">{m.outlet}</div>
              <div className="press-item__head">{m.headline}</div>
              <div className="press-item__date">{m.date}</div>
            </div>
          ))}
        </div>
        <div className="info-prose" style={{ marginTop: 48 }}>
          <h2 className="info-h2">Press kit</h2>
          <p>High-res product photography, founder bios, and approved brand assets available on request. Email <a href="mailto:press@manmadelabs.com">press@manmadelabs.com</a> with your outlet and story angle.</p>
        </div>
      </InfoBlock>
    </>
  );
}

function CareersPage() {
  const openRoles = [
    { title: 'Senior Industrial Designer', loc: 'Austin, TX · Hybrid', team: 'Product' },
    { title: 'Lifecycle Marketing Lead',   loc: 'Remote (US)',         team: 'Growth' },
    { title: 'CX Specialist',              loc: 'Austin, TX',          team: 'Customer' },
    { title: 'Supply Chain Manager',       loc: 'Austin, TX',          team: 'Operations' },
  ];
  return (
    <>
      <InfoHero eyebrow="Careers" title={<>Build the tools<br/>men actually need.</>} sub="We're a small team in Austin building the next category of men's grooming." />
      <InfoBlock>
        <h2 className="info-h2">Open roles</h2>
        <div className="careers-list">
          {openRoles.map((r, i) => (
            <a key={i} href="mailto:careers@manmadelabs.com" className="career-item">
              <div>
                <div className="career-item__title">{r.title}</div>
                <div className="career-item__meta">{r.team} · {r.loc}</div>
              </div>
              <span className="career-item__cta">Apply →</span>
            </a>
          ))}
        </div>
        <div className="info-prose" style={{ marginTop: 48 }}>
          <h2 className="info-h2">Don't see your role?</h2>
          <p>We're always open to exceptional people. Send your story to <a href="mailto:careers@manmadelabs.com">careers@manmadelabs.com</a>.</p>
        </div>
      </InfoBlock>
    </>
  );
}

function WholesalePage() {
  const [sent, setSent] = React.useState(false);
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    window.MM.submitContact({ ...Object.fromEntries(new FormData(e.target)), topic: 'wholesale' });
  };
  return (
    <>
      <InfoHero eyebrow="Wholesale" title={<>Carry ManMade<br/>in your store.</>} sub="Barbershops, boutiques, and independent retailers. Net-30 terms on approval." />
      <InfoBlock>
        <div className="wholesale-grid">
          <div>
            <h2 className="info-h2">What we offer</h2>
            <div className="info-prose">
              <p><b>Margin.</b> 50% off MSRP on case-pack quantities.</p>
              <p><b>MOQ.</b> $500 opening order. $250 reorders.</p>
              <p><b>Terms.</b> Net-30 after 3 paid orders. Credit-card or ACH before.</p>
              <p><b>Support.</b> In-store merchandising, training decks, and co-op marketing funds for qualified accounts.</p>
            </div>
          </div>
          <form className="wholesale-form" onSubmit={submit}>
            {sent ? (
              <div className="wholesale-form__success">
                <div style={{ fontSize: 40 }}>✓</div>
                <h3>Got it.</h3>
                <p>Our wholesale team will reach out within 2 business days.</p>
              </div>
            ) : (
              <>
                <div className="track-form__row">
                  <label>Business name <input name="biz" required /></label>
                  <label>Your name <input name="name" required /></label>
                </div>
                <div className="track-form__row">
                  <label>Email <input name="email" type="email" required /></label>
                  <label>Store type
                    <select name="type" defaultValue="">
                      <option value="" disabled>Choose one</option>
                      <option>Barbershop</option>
                      <option>Boutique / Men's store</option>
                      <option>Gym / Wellness</option>
                      <option>Online retailer</option>
                      <option>Other</option>
                    </select>
                  </label>
                </div>
                <label>Tell us about your store <textarea name="message" rows="4" required /></label>
                <button className="btn btn--gold btn--lg" type="submit">Request Wholesale Info →</button>
              </>
            )}
          </form>
        </div>
      </InfoBlock>
    </>
  );
}

Object.assign(window, {
  InfoHero, InfoBlock, StubPage,
  TrackOrderPage, LoyaltyPage, FAQPage, ShippingPage, ReturnsPage, WarrantyPage,
  PrivacyPage, TermsPage, RefundPolicyPage, AccessibilityPage, DoNotSellPage,
  PressPage, CareersPage, WholesalePage,
});
