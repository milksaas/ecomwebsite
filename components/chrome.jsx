// Cart modal + Tweaks panel

function CartModal({ open, onClose, primaryProduct }) {
  // Primary = the product currently on the PDP. Defaults to the trimmer.
  const primary = primaryProduct || (window.PRODUCTS && window.PRODUCTS.trimmer);
  const upsellCandidates = window.getUpsellsExcept ? window.getUpsellsExcept(primary.key) : [];

  // Mix & match state
  const [selectedUpsells, setSelectedUpsells] = React.useState({});
  const [shipProt, setShipProt] = React.useState(true);

  const toggleUpsell = (key) => {
    setSelectedUpsells(s => ({ ...s, [key]: !s[key] }));
  };

  // Build line items
  const primaryLine = { ...primary, qty: 1 };
  const upsellLines = upsellCandidates.filter(u => selectedUpsells[u.key]).map(u => ({ ...u, qty: 1 }));
  const itemSubtotal = primary.sale + upsellLines.reduce((a, u) => a + u.sale, 0);
  const totalMsrp    = primary.price + upsellLines.reduce((a, u) => a + u.price, 0);
  const itemSavings  = totalMsrp - itemSubtotal;
  const shipProtCost = shipProt ? (window.SHIPPING_PROTECTION ? window.SHIPPING_PROTECTION.price : 2.99) : 0;
  const total        = itemSubtotal + shipProtCost;

  const freeShipThreshold = 1;
  const awayFromShip = Math.max(0, freeShipThreshold - itemSubtotal);
  const shipProgress = Math.min(100, (itemSubtotal / freeShipThreshold) * 100);

  const totalItems = 1 + upsellLines.length;

  return (
    <div className="modal-scrim" data-open={open} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="modal__head">
          <h3>Your Cart ({totalItems})</h3>
          <button className="modal__close" onClick={onClose} aria-label="Close cart">×</button>
        </div>
        <div className="modal__check">✓ Added — 30-Day Guarantee Applied</div>

        {/* Urgency bar */}
        <div className="cart-urgency">
          🔒 Your cart is reserved for 10 minutes
        </div>

        {/* Primary line item */}
        <div className="modal__item">
          <div className="modal__item__img ph" data-label={primary.name.toUpperCase()} />
          <div>
            <div className="modal__item__name">{primary.fullName}</div>
            <div className="modal__item__q">{primary.tagline}</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginTop: 4 }}>
              <div className="modal__item__p">${primary.sale.toFixed(2)}</div>
              <div style={{ color: 'var(--muted)', textDecoration: 'line-through', fontSize: 12 }}>${primary.price.toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* Selected upsell line items (each with a remove button) */}
        {upsellLines.map(u => (
          <div className="modal__item modal__item--upsell" key={u.key}>
            <div className="modal__item__img ph" data-label={u.name.toUpperCase()} />
            <div>
              <div className="modal__item__name">{u.fullName}</div>
              <div className="modal__item__q">{u.tagline}</div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginTop: 4 }}>
                <div className="modal__item__p">${u.sale.toFixed(2)}</div>
                <div style={{ color: 'var(--muted)', textDecoration: 'line-through', fontSize: 12 }}>${u.price.toFixed(2)}</div>
                <button
                  className="cart-remove"
                  onClick={() => toggleUpsell(u.key)}
                  aria-label={`Remove ${u.name}`}
                >Remove</button>
              </div>
            </div>
          </div>
        ))}

        {/* Free shipping progress */}
        <div style={{ padding: '14px 0', borderBottom: '1px solid var(--rule)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6, fontFamily: 'var(--fx-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)' }}>
            <span><USFlag size={13} style={{marginRight:5}} /> Free US Shipping unlocked at $1</span>
            <span>{awayFromShip > 0 ? `$${awayFromShip.toFixed(2)} away` : '✓ Unlocked'}</span>
          </div>
          <div style={{ height: 6, background: 'var(--bg-alt)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${shipProgress}%`, background: 'var(--gold)', transition: 'width 260ms ease' }} />
          </div>
        </div>

        {/* Mix & match upsells */}
        <div className="cart-upsells">
          <div className="cart-upsells__head">
            <span>Add & Save</span>
            <span className="cart-upsells__hint">Mix & match any combo</span>
          </div>

          <div className="cart-upsells__grid">
            {upsellCandidates.map(u => {
              const isOn = !!selectedUpsells[u.key];
              return (
                <label key={u.key} className={`upsell-card ${isOn ? 'is-on' : ''}`}>
                  <input
                    type="checkbox"
                    checked={isOn}
                    onChange={() => toggleUpsell(u.key)}
                  />
                  <div className="upsell-card__thumb ph" data-label={u.name.toUpperCase()} />
                  <div className="upsell-card__body">
                    <div className="upsell-card__name">{u.name}</div>
                    <div className="upsell-card__sub">{u.shortBenefits[0]}</div>
                    <div className="upsell-card__prices">
                      <span className="upsell-card__price">${u.sale.toFixed(2)}</span>
                      <span className="upsell-card__was">${u.price.toFixed(2)}</span>
                    </div>
                  </div>
                  <span className="upsell-card__cta">{isOn ? '✓ Added' : '+ Add'}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Shipping protection */}
        <label className={`ship-prot ${shipProt ? 'is-on' : ''}`}>
          <input
            type="checkbox"
            checked={shipProt}
            onChange={e => setShipProt(e.target.checked)}
          />
          <div className="ship-prot__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M12 2 L3 6 V12 C3 17 6.5 21 12 22 C17.5 21 21 17 21 12 V6 Z" />
              <path d="M9 12 L11 14 L15 10" />
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div className="ship-prot__name">Shipping Protection</div>
            <div className="ship-prot__sub">Lost, stolen, or damaged? We replace it free.</div>
          </div>
          <span className="ship-prot__price">+$2.99</span>
        </label>

        {/* Totals */}
        <div className="modal__totals">
          <div className="row"><span>Subtotal</span><span>${itemSubtotal.toFixed(2)}</span></div>
          {itemSavings > 0 && (
            <div className="row"><span style={{ color: 'var(--gold-ink)' }}>Bundle savings</span><span style={{ color: 'var(--gold-ink)' }}>−${itemSavings.toFixed(2)}</span></div>
          )}
          {shipProt && (
            <div className="row"><span>Shipping Protection</span><span>${shipProtCost.toFixed(2)}</span></div>
          )}
          <div className="row"><span>Shipping</span><span style={{ color: 'var(--good)' }}>FREE</span></div>
          <div className="row big"><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>

        <button
          className="btn btn--gold btn--lg modal__cta"
          data-mm-action="checkout"
          style={{ width: '100%' }}
          onClick={() => window.MM && window.MM.checkout()}
        >
          Checkout Securely — ${total.toFixed(2)} →
        </button>
        <div className="modal__trust">🔒 Encrypted · <USFlag size={12} style={{marginRight:2}} /> Free Shipping · 📦 Discreet Box · ↩ 30-Day Guarantee</div>
        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', gap: 10, fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--fx-mono)', flexWrap: 'wrap' }}>
          <span>VISA</span><span>·</span><span>MASTERCARD</span><span>·</span><span>AMEX</span><span>·</span><span>SHOP PAY</span><span>·</span><span>PAYPAL</span>
        </div>
      </div>
    </div>
  );
}

function TweaksPanel({ open, onClose, settings, setSettings, viewport, setViewport }) {
  const golds = [
    { id: 'warm',     h: 68,  c: 0.12, l: 0.62 },
    { id: 'deep',     h: 58,  c: 0.15, l: 0.55 },
    { id: 'champagne',h: 85,  c: 0.08, l: 0.72 },
  ];

  const update = (k, v) => setSettings(s => ({ ...s, [k]: v }));

  return (
    <div className="tweaks" data-open={open}>
      <div className="tweaks__head">
        <h4>Tweaks</h4>
        <button onClick={onClose}>×</button>
      </div>
      <div className="tweaks__body">
        <div className="tweak">
          <span className="label">Offer Structure</span>
          <div className="opts">
            <button className="opt" data-active={settings.bundle === 'kit'}    onClick={() => update('bundle', 'kit')}>Full Kit Bundle</button>
            <button className="opt" data-active={settings.bundle === 'single'} onClick={() => update('bundle', 'single')}>Single Trimmer</button>
          </div>
        </div>
        <div className="tweak">
          <span className="label">Viewport Preview</span>
          <div className="opts">
            {[
              { id: null,      label: 'Live' },
              { id: 'mobile',  label: 'Mobile' },
              { id: 'tablet',  label: 'Tablet' },
              { id: 'desktop', label: 'Desktop' },
            ].map(v => (
              <button key={v.id || 'live'} className="opt" data-active={viewport === v.id} onClick={() => setViewport && setViewport(v.id)}>
                {v.label}
              </button>
            ))}
          </div>
        </div>
        <div className="tweak">
          <span className="label">Gold Hue</span>
          <div className="swatches">
            {golds.map(g => (
              <div key={g.id}
                   className="swatch"
                   data-active={settings.gold === g.id}
                   style={{ background: `oklch(${g.l} ${g.c} ${g.h})` }}
                   onClick={() => update('gold', g.id)} />
            ))}
          </div>
        </div>
        <div className="tweak">
          <span className="label">Type Scale</span>
          <div className="opts">
            {['comfy', 'default', 'aggressive', 'massive'].map(s => (
              <button key={s} className="opt" data-active={settings.scale === s} onClick={() => update('scale', s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="tweak">
          <span className="label">A/B #1 · Section C Position</span>
          <div className="opts">
            <button className="opt" data-active={settings.cPos === 'after-b'} onClick={() => update('cPos', 'after-b')}>After Mechanism</button>
            <button className="opt" data-active={settings.cPos === 'before-b'} onClick={() => update('cPos', 'before-b')}>Before Mechanism</button>
          </div>
        </div>
        <div className="tweak">
          <span className="label">A/B #2 · Founder Treatment</span>
          <div className="opts">
            <button className="opt" data-active={settings.founder === 'photo'}      onClick={() => update('founder', 'photo')}>Photo</button>
            <button className="opt" data-active={settings.founder === 'silhouette'} onClick={() => update('founder', 'silhouette')}>Silhouette</button>
            <button className="opt" data-active={settings.founder === 'none'}       onClick={() => update('founder', 'none')}>Letter only</button>
          </div>
        </div>
        <div className="tweak">
          <span className="label">A/B #3 · Section J Headline</span>
          <div className="opts">
            <button className="opt" data-active={settings.jHead === 'notice'} onClick={() => update('jHead', 'notice')}>She'll Notice</button>
            <button className="opt" data-active={settings.jHead === 'razor'}  onClick={() => update('jHead', 'razor')}>Razor = Problem</button>
            <button className="opt" data-active={settings.jHead === 'fear'}   onClick={() => update('jHead', 'fear')}>Without Fear</button>
          </div>
        </div>
        <div className="tweak">
          <label className="toggle">
            <span>Section G · Show urgent-care line</span>
            <input type="checkbox" checked={settings.showCopay} onChange={e => update('showCopay', e.target.checked)} />
          </label>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CartModal, TweaksPanel });
