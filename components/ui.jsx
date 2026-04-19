// ============================================================
// MANMADE — shared UI bits
// ============================================================

// Compact US flag SVG — use in place of the 🇺🇸 emoji so it renders
// consistently on Windows, older browsers, email clients.
function USFlag({ size = 16, style = {} }) {
  const w = size;
  const h = Math.round(size * (20 / 28));
  return (
    <svg
      viewBox="0 0 28 20"
      width={w}
      height={h}
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'inline-block', verticalAlign: '-0.18em', borderRadius: 2, boxShadow: '0 0 0 0.5px rgba(0,0,0,0.15)', ...style }}
      aria-label="US"
      role="img"
    >
      <rect width="28" height="20" rx="2" fill="white" />
      <g>
        {/* red stripes */}
        {[0, 2.667, 5.334, 8, 10.667, 13.334, 16, 18.667].map((y, i) => (
          <rect key={i} x="0" y={y} width="28" height="1.333" fill="#D02F44" />
        ))}
        {/* canton */}
        <rect x="0" y="0" width="12" height="9.333" fill="#46467F" />
        {/* simplified star grid — 4 rows */}
        <g fill="white">
          {[1.5, 3.166, 4.833, 6.5, 8.166].map((x, i) => (
            <circle key={`a${i}`} cx={x * 1.2} cy="1.4" r="0.5" />
          ))}
          {[2.333, 4, 5.666, 7.333, 9].map((x, i) => (
            <circle key={`b${i}`} cx={x * 1.2} cy="3.1" r="0.5" />
          ))}
          {[1.5, 3.166, 4.833, 6.5, 8.166].map((x, i) => (
            <circle key={`c${i}`} cx={x * 1.2} cy="4.8" r="0.5" />
          ))}
          {[2.333, 4, 5.666, 7.333, 9].map((x, i) => (
            <circle key={`d${i}`} cx={x * 1.2} cy="6.5" r="0.5" />
          ))}
          {[1.5, 3.166, 4.833, 6.5, 8.166].map((x, i) => (
            <circle key={`e${i}`} cx={x * 1.2} cy="8.2" r="0.5" />
          ))}
        </g>
      </g>
    </svg>
  );
}

Object.assign(window, { USFlag });
