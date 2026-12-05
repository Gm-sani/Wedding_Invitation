// Double-ring wedding monogram. The rings draw themselves via GSAP (.hm-mono-ring / .hm-mono-letter).
export default function Monogram({ initials = ["A", "A"], className = "" }) {
  return (
    <svg viewBox="-4 -4 128 128" className={className} role="img" aria-label={`Monogram ${initials.join(" and ")}`}>
      <g fill="none" stroke="currentColor">
        <circle className="hm-mono-ring" cx="60" cy="60" r="56" pathLength="1" strokeDasharray="1" strokeWidth="1.3" />
        <circle className="hm-mono-ring" cx="60" cy="60" r="50" pathLength="1" strokeDasharray="1" strokeWidth=".7" strokeOpacity=".55" />
      </g>
      <path className="hm-mono-letter" d="M60 -3.5l4 5-4 5-4-5z" fill="currentColor" />
      <path className="hm-mono-letter" d="M60 115.5l4 5-4 5-4-5z" fill="currentColor" transform="translate(0 -10)" />
      <g fill="currentColor" textAnchor="middle">
        <text className="hm-mono-letter" x="40" y="77" fontSize="46" style={{ fontFamily: "var(--script), cursive" }}>{initials[0]}</text>
        <text className="hm-mono-letter" x="60" y="70" fontSize="22" style={{ fontFamily: "var(--display), serif", fontStyle: "italic" }}>&amp;</text>
        <text className="hm-mono-letter" x="80" y="77" fontSize="46" style={{ fontFamily: "var(--script), cursive" }}>{initials[1]}</text>
      </g>
    </svg>
  );
}
