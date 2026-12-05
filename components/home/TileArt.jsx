import { Marigold } from "@/components/shared/DecorativeElements";

// Arch-shaped invitation art for the homepage tiles. Colours come from the theme CSS variables.
// viewBox is 360 x 560; the tile keeps that aspect ratio so strokes scale evenly.

const OUTER = "M0 560V200C0 110 70 60 130 38C155 28 170 14 180 0C190 14 205 28 230 38C290 60 360 110 360 200V560Z";
const INNER = "M14 548V204C14 120 78 74 136 52C160 42 175 30 180 18C185 30 200 42 224 52C282 74 346 120 346 204V548Z";

function MehndiDecor() {
  const xs = Array.from({ length: 9 }, (_, i) => 36 + i * 36);
  return (
    <>
      <pattern id="pat-mehndi" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M15 4C21 10 21 19 15 26C9 19 9 10 15 4Z" fill="none" stroke="#E9A23B" strokeWidth=".7" />
        <circle cx="15" cy="15" r="1.4" fill="#E9A23B" />
      </pattern>
      <rect width="360" height="560" fill="url(#pat-mehndi)" opacity=".16" clipPath="url(#clip-mehndi)" />
      <Marigold x={180} y={34} r={10} />
      {/* garland */}
      <path d="M22 530Q180 558 338 530" fill="none" stroke="#0F7A5A" strokeWidth="2" />
      {xs.map((x, i) => {
        const y = 530 + 28 * (1 - Math.pow((x - 180) / 158, 2)) * 0.98;
        return (
          <g key={x}>
            <ellipse cx={x + 18} cy={y - 8} rx="5" ry="10" fill="#0F7A5A" transform={`rotate(${i % 2 ? 40 : -40} ${x + 18} ${y - 8})`} />
            <Marigold x={x} y={y - 4} r={11} />
          </g>
        );
      })}
    </>
  );
}

function BaratDecor() {
  const xs = Array.from({ length: 9 }, (_, i) => 52 + i * 32);
  return (
    <>
      <pattern id="pat-barat" width="34" height="34" patternUnits="userSpaceOnUse">
        <path d="M17 2L32 17L17 32L2 17Z" fill="none" stroke="#C9A45C" strokeWidth=".7" />
        <circle cx="17" cy="17" r="2.2" fill="none" stroke="#C9A45C" strokeWidth=".6" />
      </pattern>
      <rect width="360" height="560" fill="url(#pat-barat)" opacity=".2" clipPath="url(#clip-barat)" />
      <path d="M180 8l6 8-6 8-6-8z" fill="#E8D6AD" />
      <circle cx="180" cy="32" r="2.4" fill="#C9A45C" />
      {/* bottom row of diamonds */}
      <path d="M36 536H324" stroke="#C9A45C" strokeWidth=".8" strokeOpacity=".7" />
      {xs.map((x) => <path key={x} d={`M${x} 530l6 6-6 6-6-6z`} fill="#E8D6AD" />)}
    </>
  );
}

export default function TileArt({ theme }) {
  return (
    <svg className="hm-tile__art" viewBox="0 0 360 560" aria-hidden focusable="false">
      <defs>
        <linearGradient id={`fill-${theme}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--t-base)" }} />
          <stop offset="1" style={{ stopColor: "var(--t-deep)" }} />
        </linearGradient>
        <radialGradient id={`light-${theme}`} cx="50%" cy="12%" r="60%">
          <stop offset="0" stopColor="#fff" stopOpacity=".14" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`clip-${theme}`}><path d={OUTER} /></clipPath>
      </defs>
      <path d={OUTER} fill={`url(#fill-${theme})`} />
      <path d={OUTER} fill={`url(#light-${theme})`} />
      {theme === "mehndi" ? <MehndiDecor /> : <BaratDecor />}
      <path d={OUTER} fill="none" strokeWidth="2.4" style={{ stroke: "var(--t-gold)" }} />
      <path className="hm-tile__stroke" d={INNER} fill="none" strokeWidth="1" style={{ stroke: "var(--t-gold)" }} />
    </svg>
  );
}
