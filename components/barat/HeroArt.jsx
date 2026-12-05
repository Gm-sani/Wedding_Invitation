// Night-time palace seen through a Mughal arch, framed by velvet curtains. Ported from the original Barat page.
const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export default function HeroArt() {
  const r = rng(5);
  const stars = Array.from({ length: 46 }, () => [30 + r() * 340, 28 + r() * 200, 0.4 + r() * 1.1, r() * 3]);
  const wins = [[170, 360], [192, 360], [214, 360], [160, 400], [184, 400], [208, 400], [232, 400], [120, 380], [276, 380], [120, 420], [276, 420]];
  const arch = "M40 520V200C40 90 110 30 200 30C290 30 360 90 360 200V520Z";
  return (
    <div className="br-art" aria-hidden>
      <svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMin slice" className="br-art__svg">
        <defs>
          <linearGradient id="br-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0b2a" /><stop offset=".55" stopColor="#2b1236" /><stop offset="1" stopColor="#5a1420" /></linearGradient>
          <linearGradient id="br-vel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3D0718" /><stop offset=".5" stopColor="#5A1028" /><stop offset="1" stopColor="#3D0718" /></linearGradient>
          <radialGradient id="br-glowc" cx="50%" cy="100%" r="70%"><stop offset="0" stopColor="#C9A45C" stopOpacity=".55" /><stop offset="1" stopColor="#C9A45C" stopOpacity="0" /></radialGradient>
          <clipPath id="br-archclip"><path d={arch} /></clipPath>
        </defs>
        <g clipPath="url(#br-archclip)">
          <rect width="400" height="520" fill="url(#br-sky)" />
          {stars.map(([x, y, s, d], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff2c2" className="br-star" style={{ animationDelay: `${d}s` }} />)}
          <ellipse cx="200" cy="470" rx="190" ry="150" fill="url(#br-glowc)" />
          {/* palace silhouette */}
          <g fill="#22040E">
            <rect x="60" y="340" width="280" height="190" />
            <path d="M150 340V300C150 245 250 245 250 300V340z" />
            <rect x="198" y="236" width="4" height="20" /><circle cx="200" cy="232" r="4" fill="#C9A45C" />
            <rect x="100" y="290" width="26" height="60" /><path d="M100 290c0-20 26-20 26 0z" />
            <rect x="274" y="290" width="26" height="60" /><path d="M274 290c0-20 26-20 26 0z" />
            <rect x="72" y="320" width="20" height="30" /><rect x="308" y="320" width="20" height="30" />
          </g>
          {wins.map(([x, y], i) => <rect key={i} x={x} y={y} width="9" height="16" rx="4" fill="#ffd978" className="br-win" style={{ animationDelay: `${(i % 5) * 0.6}s` }} />)}
          {/* fairy-light garlands */}
          {[110, 150].map((y, k) => (
            <g key={k}>
              <path d={`M40 ${y}Q200 ${y + 46} 360 ${y}`} stroke="#C9A45C" strokeWidth=".6" fill="none" />
              {Array.from({ length: 11 }, (_, i) => { const t = (i + 0.5) / 11; return <circle key={i} cx={40 + 320 * t} cy={y + 46 * 2 * t * (1 - t) * 0.999} r="2.2" fill="#ffe08a" className="br-star" style={{ animationDelay: `${(i * 0.37 + k) % 3}s` }} />; })}
            </g>
          ))}
        </g>
        {/* curtains + valance + gold frame */}
        <path d="M0 0H78C104 120 46 270 70 520H0z" fill="url(#br-vel)" />
        <path d="M400 0H322C296 120 354 270 330 520H400z" fill="url(#br-vel)" />
        <path d="M22 0C40 150 22 330 34 520" stroke="#00000055" strokeWidth="3" fill="none" />
        <path d="M378 0C360 150 378 330 366 520" stroke="#00000055" strokeWidth="3" fill="none" />
        <path d={arch} fill="none" stroke="#C9A45C" strokeWidth="2.5" />
        <path d="M50 520V204C50 98 116 42 200 42C284 42 350 98 350 204V520" fill="none" stroke="#C9A45C" strokeOpacity=".4" strokeWidth=".8" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 40} 0h40v14q-20 22-40 0z`} fill="#5A1028" stroke="#C9A45C" strokeWidth="1" />)}
      </svg>
    </div>
  );
}
