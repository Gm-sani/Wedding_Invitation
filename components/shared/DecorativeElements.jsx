// Reusable ornaments. Marigold colours are fixed (they are flowers); everything else uses theme variables.

/** A marigold drawn inside an <svg>, centred on (x, y). */
export function Marigold({ x = 0, y = 0, r = 12, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse key={i} rx={r * 0.3} ry={r * 0.55} cy={-r * 0.55} transform={`rotate(${i * 36})`} fill="#E9A23B" />
      ))}
      <circle r={r * 0.42} fill="#F6C25E" />
      <circle r={r * 0.2} fill="#B45F0E" />
    </g>
  );
}

const STRANDS = [
  { x: 6, len: 96, d: 0 }, { x: 24, len: 160, d: 0.6 }, { x: 50, len: 72, d: 1.1 },
  { x: 76, len: 168, d: 0.3 }, { x: 94, len: 112, d: 0.9 },
];

/** Marigold strings hanging from the top edge of the nearest positioned parent. */
export function HangingGarlands() {
  return (
    <div className="sh-garlands" aria-hidden>
      {STRANDS.map((s) => {
        const n = Math.floor(s.len / 26);
        return (
          <div key={s.x} className="sh-strand" style={{ left: `${s.x}%` }}>
          <svg className="sh-strand__svg" style={{ animationDelay: `${s.d}s` }} width="30" height={s.len} viewBox={`0 0 30 ${s.len}`}>
            <line x1="15" y1="0" x2="15" y2={s.len} stroke="#0F7A5A" strokeWidth="1.6" />
            {Array.from({ length: n }, (_, i) => {
              const y = 16 + i * 26, lx = i % 2 ? 23 : 7;
              return (
                <g key={i}>
                  <ellipse cx={lx} cy={y + 4} rx="4" ry="9" fill="#0F7A5A" transform={`rotate(${i % 2 ? 35 : -35} ${lx} ${y + 4})`} />
                  <Marigold x={15} y={y} r={11} />
                </g>
              );
            })}
          </svg>
          </div>
        );
      })}
    </div>
  );
}

/** Gold double-line corner with a marigold cluster. Flip with CSS for the other corners. */
export function FloralCorner({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden focusable="false">
      <path d="M6 118V42C6 22 22 6 42 6H118" fill="none" stroke="#C9A45C" strokeWidth="1.4" />
      <path d="M16 118V46C16 30 30 16 46 16H118" fill="none" stroke="#C9A45C" strokeWidth=".7" strokeOpacity=".6" />
      <ellipse cx="54" cy="42" rx="5" ry="12" fill="#0F7A5A" transform="rotate(-62 54 42)" />
      <ellipse cx="42" cy="54" rx="5" ry="12" fill="#0F7A5A" transform="rotate(-28 42 54)" />
      <Marigold x={34} y={34} r={17} />
      <Marigold x={72} y={22} r={9} rotate={18} />
      <Marigold x={22} y={72} r={9} rotate={-18} />
    </svg>
  );
}

/** Thin rule with a diamond in the middle. Takes its colour from currentColor. */
export function OrnamentDivider({ className = "" }) {
  return (
    <svg className={`sh-orn ${className}`} viewBox="0 0 200 16" aria-hidden focusable="false">
      <path d="M0 8H82M118 8H200" stroke="currentColor" strokeWidth=".8" strokeOpacity=".7" fill="none" />
      <path d="M100 1l7 7-7 7-7-7z" fill="currentColor" />
      <circle cx="88" cy="8" r="1.6" fill="currentColor" />
      <circle cx="112" cy="8" r="1.6" fill="currentColor" />
    </svg>
  );
}

/** Gold double-line corner with a small rose. Flip with CSS for the other corners. */
export function GoldCorner({ className = "" }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden focusable="false">
      <path d="M6 118V42C6 22 22 6 42 6H118" fill="none" stroke="#C9A45C" strokeWidth="1.4" />
      <path d="M16 118V46C16 30 30 16 46 16H118" fill="none" stroke="#C9A45C" strokeWidth=".7" strokeOpacity=".6" />
      <g transform="translate(36 36)" fill="none" stroke="#E8D6AD" strokeWidth="1">
        {petals.map((r) => <ellipse key={r} rx="6" ry="11" cy="-9" transform={`rotate(${r})`} />)}
        <circle r="6" /><circle r="2.6" fill="#C9A45C" stroke="none" />
      </g>
      <path d="M62 22l6 6-6 6-6-6z" fill="#C9A45C" />
      <path d="M22 62l6 6-6 6-6-6z" fill="#C9A45C" />
    </svg>
  );
}
