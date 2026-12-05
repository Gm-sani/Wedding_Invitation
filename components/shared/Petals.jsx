// Rose petals drifting down inside the nearest positioned parent. Pure CSS animation (cheap on phones).
// Positions are seeded so server and client markup match.
const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export default function Petals({ count = 12 }) {
  const r = rng(11);
  const items = Array.from({ length: count }, (_, i) => {
    const size = 10 + r() * 14;
    return {
      i, left: (r() * 100).toFixed(2), w: size.toFixed(1), h: (size * 1.25).toFixed(1),
      dur: (11 + r() * 9).toFixed(1), delay: (-r() * 14).toFixed(1), sway: Math.round(30 + r() * 60),
    };
  });
  return (
    <div className="sh-petals" aria-hidden>
      {items.map((p) => (
        <span key={p.i} className="sh-petal" style={{ left: `${p.left}%`, width: `${p.w}px`, height: `${p.h}px`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, "--sway": `${p.sway}px` }} />
      ))}
    </div>
  );
}
