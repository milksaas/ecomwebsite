// Sections A–E: Problem, Mechanism, Wife's Texts, Comparison, Stats

function CredibilityBand() {
  const stats = [
    { num: '50,000+', label: 'Men trust ManMade' },
    { num: '4.7/5',   label: '4,600+ verified reviews' },
    { num: '98%',     label: 'Fewer nicks vs. razor' },
    { num: '30 day',  label: 'Money-back guarantee' },
  ];
  const press = ['MEN\'S HEALTH', 'GQ', 'ESQUIRE', 'FORBES'];
  return (
    <section className="credibility">
      <div className="wrap">
        <div className="credibility__stats">
          {stats.map((s, i) => (
            <div key={i} className="credibility__stat">
              <div className="credibility__num">{s.num}</div>
              <div className="credibility__label">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="credibility__press">
          <span className="credibility__press-label">As seen in</span>
          {press.map((p, i) => <span key={i} className="credibility__press-name">{p}</span>)}
        </div>
      </div>
    </section>
  );
}

function SectionA() {
  return (
    <section className="sec-a pdp-section">
      <div className="sec-a__inner">
        <h2>Every Guy Learns The Hard Way.</h2>
        <p>The first cut is the one you remember.</p>
        <p>The razor slips. You freeze. Toilet paper, styptic pencil, cold sweat.</p>
        <p>Then the bumps. The itch. The smell you can't trace. The quiet distance in the bedroom.</p>
        <p className="final">Razors weren't built for this part of your body. <em>Nothing was — until we built it.</em></p>
      </div>
    </section>
  );
}

function SectionB({ onAtcClick }) {
  const cards = [
    { num: '01', title: 'Skin Safe Edge', proof: <><strong>98% less likely</strong> to cut yourself vs. a razor.</>, icon: (
      <svg viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" /></svg>
    ) },
    { num: '02', title: 'Waterproof', proof: <>Trim in the shower. Easy cleanup. <strong>Zero mess.</strong></>, icon: (
      <svg viewBox="0 0 24 24"><path d="M12 3c-4 5-6 8-6 11a6 6 0 0012 0c0-3-2-6-6-11z" /></svg>
    ) },
    { num: '03', title: 'Curve-Following', proof: <>Works on <strong>loose skin</strong> where razors fail.</>, icon: (
      <svg viewBox="0 0 24 24"><path d="M2 16c4-8 10-8 14-4s8 4 6-2" /></svg>
    ) },
    { num: '04', title: 'Under 2 Minutes', proof: <>In, out, done. <strong>Before your coffee's cold.</strong></>, icon: (
      <svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v5l3 2M9 3h6"/></svg>
    ) },
  ];
  return (
    <section className="sec-b pdp-section">
      <div className="wrap">
        <div className="sec-b__head">
          <span className="eyebrow">The Science</span>
          <h2>Skin Safe Edge Technology<sup>™</sup></h2>
          <p className="sub">Ceramic blades. Rounded edges. Guarded cutting system. Engineered for the one place you can't afford to get wrong.</p>
        </div>
        <div className="sec-b__product ph" data-label="HERO — TRIMMER W/ GOLD RIM LIGHT" />
        <div className="sec-b__grid">
          {cards.map(c => (
            <div className="mech-card" key={c.num}>
              <div className="num">{c.num} /</div>
              <div className="icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p className="proof">{c.proof}</p>
            </div>
          ))}
        </div>
        <div className="sec-b__cta">
          <button className="btn btn--gold btn--lg" data-mm-action="add-to-cart" data-variant="trimmer-kit" onClick={async () => { await window.MM.addToCart('trimmer-kit'); onAtcClick(); }}>
            Get Yours — 30-Day Guarantee <span className="arr">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function SectionC() {
  const threads = [
    {
      name: 'WIFE',
      bubbles: [
        { kind: 'them', text: 'ok what did you DO differently 👀' },
        { kind: 'you', text: 'why' },
        { kind: 'them', text: '…i\'m just saying. don\'t stop.' },
      ],
    },
    {
      name: 'WIFE',
      bubbles: [
        { kind: 'them', text: 'whatever routine you started this week' },
        { kind: 'them', text: 'keep it' },
      ],
    },
    {
      name: 'WIFE',
      bubbles: [
        { kind: 'them', text: 'been a while since I\'ve been this into a tuesday night' },
      ],
    },
  ];
  return (
    <section className="sec-c pdp-section">
      <div className="wrap">
        <div className="sec-c__head">
          <h2>She Doesn't Need To Know Why. She'll Just Know.</h2>
        </div>
        <div className="sec-c__threads">
          {threads.map((t, i) => (
            <div key={i}>
              <div className="imsg">
                <div className="imsg__head">
                  <span className="imsg__contact">{t.name}</span>
                  iMessage · Today
                </div>
                <div className="imsg__bubbles">
                  {t.bubbles.map((b, j) => (
                    <div key={j} className={`bubble bubble--${b.kind}`}>{b.text}</div>
                  ))}
                </div>
              </div>
              <div className="imsg__caption">Verified customer message · Shared with permission</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionD() {
  // Columns: [label, MANMADE, RAZORS, GENERIC TRIMMERS, HAIR REMOVAL CREAM]
  const rows = [
    ['Designed for sensitive skin',   'check', 'cross', 'cross', 'cross'],
    ['98% less likely to cut',        'check', 'cross', 'mid',   'mid'  ],
    ['Works on curves & loose skin',  'check', 'cross', 'cross', 'mid'  ],
    ['Waterproof (shower-safe)',      'check', 'mid',   'mid',   'cross'],
    ['No razor burn / no itch',       'check', 'cross', 'mid',   'cross'],
    ['Under 2 minutes',               'check', 'cross', 'mid',   'cross'],
    ['One-time purchase',             'check', 'cross', 'check', 'cross'],
    ['"Cuts Stop Or We Buy It Back"', 'check', 'cross', 'cross', 'cross'],
  ];
  const sym = (k) =>
    k === 'check' ? <span className="check" aria-label="yes">✓</span> :
    k === 'cross' ? <span className="cross" aria-label="no">✕</span> :
                    <span className="mid"   aria-label="partial">~</span>;

  const cols = [
    { short: 'ManMade',  long: 'ManMade',            us: true },
    { short: 'Razors',   long: 'Razors',             us: false },
    { short: 'Generic',  long: 'Generic Trimmers',   us: false },
    { short: 'Creams',   long: 'Hair Removal Cream', us: false },
  ];

  return (
    <section className="sec-d pdp-section">
      <div className="wrap">
        <div className="sec-d__head">
          <h2>Why Men Are Throwing<br className="brk-mobile"/> Away Their Razors.</h2>
        </div>

        {/* Desktop / tablet table */}
        <div className="cmp cmp--desktop">
          <table>
            <thead>
              <tr>
                <th></th>
                {cols.map((c, i) => (
                  <th key={i} className={c.us ? 'us' : ''}>{c.long}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{r[0]}</td>
                  {cols.map((c, j) => (
                    <td key={j} className={c.us ? 'us' : ''}>{sym(r[j + 1])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: ManMade-forward compact card */}
        <div className="cmp-m">
          <div className="cmp-m__hdr">
            <div className="cmp-m__us">
              <span className="cmp-m__us-label">ManMade</span>
            </div>
            <div className="cmp-m__them">
              {cols.slice(1).map((c, i) => (
                <span key={i} className="cmp-m__them-col" title={c.long}>{c.short}</span>
              ))}
            </div>
          </div>

          <ul className="cmp-m__rows">
            {rows.map((r, i) => (
              <li key={i} className="cmp-m__row">
                <div className="cmp-m__label">{r[0]}</div>
                <div className="cmp-m__vals">
                  <div className="cmp-m__val cmp-m__val--us">{sym(r[1])}</div>
                  <div className="cmp-m__val">{sym(r[2])}</div>
                  <div className="cmp-m__val">{sym(r[3])}</div>
                  <div className="cmp-m__val">{sym(r[4])}</div>
                </div>
              </li>
            ))}
          </ul>

          <div className="cmp-m__legend">
            <span><span className="check">✓</span> Yes</span>
            <span><span className="mid">~</span> Partial</span>
            <span><span className="cross">✕</span> No</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionE() {
  const stats = [
    { n: '98', sub: '%',    l: 'Less likely to cut yourself' },
    { n: '2',  sub: 'MIN',  l: 'Average groom time' },
    { n: '7,200', sub: '+', l: 'Men made the switch last month' },
    { n: '30', sub: 'DAY',  l: '"Cuts stop or we buy it back"' },
  ];
  return (
    <section className="sec-e pdp-section pdp-section--tight">
      <div className="wrap" style={{ textAlign: 'center', marginBottom: 48 }}>
        <h2 style={{ marginBottom: 0 }}>The Numbers Don't Lie.</h2>
      </div>
      <div className="sec-e__grid">
        {stats.map((s, i) => (
          <div className="stat" key={i}>
            <div className="n">{s.n}<sub>{s.sub}</sub></div>
            <div className="l">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

Object.assign(window, { SectionA, SectionB, SectionC, SectionD, SectionE, CredibilityBand });
