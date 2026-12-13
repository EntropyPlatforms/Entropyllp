// The "Symbols" block of the Entropy LLP landing page. Markup only: what it does on scroll, click and load is wired in
// ../behaviour, and its styles are in ../landing.css.
export function Symbols() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="e-mark" viewBox="-8 -8 192 120">
        <g style={{ fill: "var(--m1,#CBD5E1)", opacity: "var(--m1o,1)" }}>
          <rect x="0" y="1" width="28" height="28" transform="rotate(-11 14 15)" />
          <rect x="0" y="39" width="28" height="28" transform="rotate(9 14 53)" />
          <rect x="0" y="77" width="28" height="28" transform="rotate(-7 14 91)" />
        </g>
        <g style={{ fill: "var(--m2,#2563EB)" }}>
          <rect x="38" y="1" width="28" height="28" transform="rotate(8 52 15)" />
          <rect x="38" y="39" width="28" height="28" transform="rotate(-6 52 53)" />
          <rect x="38" y="77" width="28" height="28" transform="rotate(5 52 91)" />
        </g>
        <g style={{ fill: "var(--m3,#081C3A)" }}>
          <rect x="76" y="0" width="28" height="28" />
          <rect x="76" y="38" width="28" height="28" />
          <rect x="76" y="76" width="28" height="28" />
          <rect x="110" y="0" width="66" height="28" />
          <rect x="110" y="38" width="58" height="28" />
          <rect x="110" y="76" width="66" height="28" />
        </g>
      </symbol>
      <symbol id="bt-logo" viewBox="0 0 512 512">
        <rect width="512" height="512" rx="112" fill="#2563eb" />
        <g fill="#fff">
          <rect x="96" y="196" width="200" height="120" rx="14" />
          <path d="M296 236h64l52 56v24h-116z" />
          <circle cx="168" cy="340" r="34" fill="#1e3a8a" />
          <circle cx="168" cy="340" r="16" />
          <circle cx="360" cy="340" r="34" fill="#1e3a8a" />
          <circle cx="360" cy="340" r="16" />
        </g>
      </symbol>
      <symbol id="bahi-logo" viewBox="0 0 34 34">
        <rect width="34" height="34" rx="9" fill="#0EA673" />
        <path
          d="M10 9h11a3 3 0 0 1 3 3v13H13a3 3 0 0 1-3-3z"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
        />
        <path d="M14 14h6M14 18h6" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </symbol>
    </svg>
  );
}
