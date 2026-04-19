// Dense review wall. Generates reviews via window.MMReviews on each filter / page change.
// Page 1 and Page 2 show review cards with image slots (labeled placeholders); page 3+ are text-only.

function RWStars({ n = 5, size = 13 }) {
  return (
    <span className="rw__stars" style={{ fontSize: size }}>
      {'★★★★★'.slice(0, n)}<span style={{ opacity: 0.25 }}>{'★★★★★'.slice(n)}</span>
    </span>
  );
}

function RWVerified() {
  return (
    <span className="rw__verified" title="Verified buyer">
      <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8.5 L6.5 12 L13 4.5"/>
      </svg>
      Verified
    </span>
  );
}

function RWPhoto({ label, tone = 'warm' }) {
  const tones = {
    warm:  'linear-gradient(135deg, #E8DDC7 0%, #C9A878 100%)',
    cool:  'linear-gradient(135deg, #C7CDD6 0%, #7A8899 100%)',
    dark:  'linear-gradient(135deg, #3C3A36 0%, #1A1814 100%)',
    tile:  'repeating-linear-gradient(0deg, #E8E4D8 0 12px, #DDD8CA 12px 24px), repeating-linear-gradient(90deg, #E8E4D8 0 12px, #DDD8CA 12px 24px)',
    sand:  'linear-gradient(135deg, #F0E6D2 0%, #D4B892 100%)',
    mid:   'linear-gradient(135deg, #A8998A 0%, #6E6359 100%)',
  };
  const toneKeys = Object.keys(tones);
  const t = toneKeys[Math.abs(hashStr(label || '')) % toneKeys.length];
  return (
    <div className="rw__photo" style={{ aspectRatio: '4/3', background: tones[t] || tones.warm }}>
      <span className="rw__photo-label">{label}</span>
    </div>
  );
}

function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i) | 0;
  return h;
}

function ReviewWall({ productKey = 'trimmer', productLabel = 'ManMade Precision Trimmer' }) {
  const [filter, setFilter] = React.useState('all');
  const [page, setPage]     = React.useState(1);
  const [reviews, setReviews] = React.useState([]);
  const PAGE_SIZE  = 9;
  const TOTAL_PAGES = 42;

  const summary = {
    rating: 4.7,
    total: 4638,
    breakdown: [
      { stars: 5, count: 3712, pct: 80 },
      { stars: 4, count: 649,  pct: 14 },
      { stars: 3, count: 139,  pct: 3 },
      { stars: 2, count: 70,   pct: 1.5 },
      { stars: 1, count: 68,   pct: 1.5 },
    ],
  };

  // Regenerate whenever filter or page changes
  React.useEffect(() => {
    if (!window.MMReviews) return;
    const withImages = page <= 2;
    const generated = window.MMReviews.generate({
      count: PAGE_SIZE,
      productKey,
      filter,
      withImages,
      page,
      productLabel,
    });
    setReviews(generated);
  }, [filter, page, productKey, productLabel]);

  const filters = [
    { id: 'all',      label: 'All reviews' },
    { id: 'photos',   label: 'With photos' },
    { id: 'bumps',    label: 'Razor bumps' },
    { id: 'safety',   label: 'Skin safety' },
    { id: 'speed',    label: 'Speed & routine' },
    { id: 'partner',  label: 'Partner noticed' },
    { id: 'over40',   label: 'Over 40' },
    { id: 'under30',  label: 'Under 30' },
  ];

  const changePage = (n) => {
    if (n < 1 || n > TOTAL_PAGES) return;
    setPage(n);
    const el = document.getElementById('cr-reviews');
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  };

  const handleFilter = (id) => {
    setFilter(id);
    setPage(1);
    if (window.MM && window.MM.filterReviews) window.MM.filterReviews(id);
  };

  // Pagination numbers (compact w/ ellipses, like user's spec)
  const renderPageNums = () => {
    const btn = (n, active = false) => (
      <button key={n} className={`cr-page-num${active ? ' active' : ''}`} onClick={() => changePage(n)}>{n}</button>
    );
    const ellipsis = (key) => <span key={key} className="cr-page-num ellipsis">…</span>;

    if (TOTAL_PAGES <= 7) return Array.from({ length: TOTAL_PAGES }, (_, i) => btn(i + 1, i + 1 === page));

    if (page <= 3) {
      return [1,2,3].map(n => btn(n, n === page)).concat(ellipsis('e1'), btn(TOTAL_PAGES, false));
    }
    if (page >= TOTAL_PAGES - 2) {
      return [btn(1, false), ellipsis('e1')].concat([TOTAL_PAGES-2, TOTAL_PAGES-1, TOTAL_PAGES].map(n => btn(n, n === page)));
    }
    return [
      btn(1, false), ellipsis('e1'),
      btn(page - 1, false), btn(page, true), btn(page + 1, false),
      ellipsis('e2'), btn(TOTAL_PAGES, false)
    ];
  };

  return (
    <section className="rw-section" id="cr-reviews">
      <div className="wrap">
        <div className="rw-head">
          <div className="rw-head__left">
            <span className="eyebrow">What 4,600+ Men Actually Say</span>
            <h2 className="rw-head__h">The Reviews Are Unusual.</h2>
            <p className="rw-head__p">Not the reviews themselves — what they say. Men don't usually talk about this. They do about this.</p>
          </div>
          <div className="rw-head__summary">
            <div className="rw-summary__top">
              <div className="rw-summary__rating">{summary.rating}</div>
              <div>
                <RWStars n={5} size={18} />
                <div className="rw-summary__count">{summary.total.toLocaleString()} verified reviews</div>
              </div>
            </div>
            <div className="rw-summary__breakdown">
              {summary.breakdown.map((b) => (
                <div key={b.stars} className="rw-bar">
                  <span className="rw-bar__label">{b.stars}★</span>
                  <span className="rw-bar__track"><span className="rw-bar__fill" style={{ width: b.pct + '%' }} /></span>
                  <span className="rw-bar__count">{b.count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter chips */}
        <div className="rw-filters">
          {filters.map(f => (
            <button key={f.id}
                    className={`rw-chip${filter === f.id ? ' rw-chip--active' : ''}`}
                    data-mm-action="filter-reviews"
                    data-filter={f.id}
                    onClick={() => handleFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid — regenerates per filter/page */}
        <div className="rw-grid rw-grid--even">
          {reviews.map((r) => (
            <ReviewCard key={r.id} r={r} />
          ))}
        </div>

        {/* Pagination */}
        <nav className="cr-reviews__pagination" aria-label="Reviews Pagination">
          <button className="cr-page-btn cr-prev" disabled={page === 1} onClick={() => changePage(page - 1)} aria-label="Previous page">‹</button>
          <div className="cr-page-numbers">{renderPageNums()}</div>
          <button className="cr-page-btn cr-next" disabled={page === TOTAL_PAGES} onClick={() => changePage(page + 1)} aria-label="Next page">›</button>
        </nav>

        <div className="rw-footer">
          <span className="rw-footer__note">
            Page {page} of {TOTAL_PAGES} · Reviews verified by our independent partner. Every reviewer is a confirmed buyer.
          </span>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ r }) {
  return (
    <article className="rw-card rw-card--even">
      {r.hasPhoto && <RWPhoto label={r.photoLabel} />}
      <div className="rw-card__body">
        <div className="rw-card__top">
          <RWStars n={r.stars} size={13} />
          {r.verified && <RWVerified />}
        </div>
        {r.title && <h3 className="rw-card__title">{r.title}</h3>}
        <p className="rw-card__text">{r.body}</p>
        {r.tags && r.tags.length > 0 && (
          <div className="rw-card__tags">
            {r.tags.map((t, i) => <span key={i} className="rw-tag">{t}</span>)}
          </div>
        )}
        <div className="rw-card__meta">
          <span className="rw-card__name">{r.name}, {r.location}</span>
          <span className="rw-card__dot">·</span>
          <span className="rw-card__date">{r.days}</span>
        </div>
        <div className="rw-card__product">Purchased {r.productLabel}</div>
      </div>
    </article>
  );
}

Object.assign(window, { ReviewWall });
