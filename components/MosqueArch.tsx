// Home hero illustration: a mosque seen through a pointed mihrab arch, under one of four skies.
// Pure inline SVG: no images, no people. A wrapper's data-sky (night, dawn, day, sunset) picks the sky in
// app/styles/hero.css, which cross-fades between them and stops all motion for reduced motion.

// Pointed arch with rounded bottom corners. `i` insets it evenly for the inner border and the clip.
const arch = (i: number) => {
  const l = 20 + i, r = 400 - i, top = 20 + i * 1.6, spring = 210 + i * .4, bottom = 540 - i, rad = 22 - i * .6;
  const R = 260 - i * 1.4;
  return `M${l} ${bottom - rad} V${spring} A${R} ${R} 0 0 1 210 ${top} A${R} ${R} 0 0 1 ${r} ${spring} V${bottom - rad} Q${r} ${bottom} ${r - rad} ${bottom} H${l + rad} Q${l} ${bottom} ${l} ${bottom - rad}Z`;
};

const HORIZON = 432;
const OLIVE = "#7E8B76";
const CHAMPAGNE = "#D8BE8A";

// Muted skies, top to horizon, and the pool under each. Never saturated.
const SKY = {
  night: ["#273150", "#3A4462", "#5E5A70"],
  dawn: ["#C7D3DC", "#E6DEE0", "#F0CFC3"],
  day: ["#D7E0D2", "#F2ECDF", "#F6EEDF"],
  sunset: ["#D6C6BF", "#F0D8C1", "#E9C49C"],
};
const POOL = {
  night: ["#4A4E66", "#2E3550"],
  dawn: ["#EED3C8", "#EDE4E2"],
  day: ["#EFE8DA", "#F4EEE2"],
  sunset: ["#E9C9A6", "#F2DCC4"],
};

// Four-point twinkling star
const star = (x: number, y: number, s: number, delay: number) => (
  <path key={`${x}-${y}`} className="hm-star" style={{ animationDelay: `${delay}s` }}
    d={`M${x} ${y - s} Q${x + s * .18} ${y - s * .18} ${x + s} ${y} Q${x + s * .18} ${y + s * .18} ${x} ${y + s} Q${x - s * .18} ${y + s * .18} ${x - s} ${y} Q${x - s * .18} ${y - s * .18} ${x} ${y - s}Z`} />
);

// Small crescent finial on top of a dome
const finial = (x: number, y: number, s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 V-16" stroke="currentColor" strokeWidth="2" />
    <circle cx="0" cy="-5" r="2.6" fill="currentColor" />
    <path d="M-1 -28 A7 7 0 1 0 5 -17 A5.6 5.6 0 1 1 -1 -28Z" fill="currentColor" />
  </g>
);

// Onion dome sitting on a base line at y, centred on x, w wide and h tall
const onion = (x: number, y: number, w: number, h: number) => {
  const hw = w / 2;
  return `M${x - hw} ${y} C${x - hw} ${y - h * .42} ${x - hw * .62} ${y - h * .62} ${x - hw * .3} ${y - h * .78} C${x - hw * .1} ${y - h * .88} ${x - 2} ${y - h * .94} ${x} ${y - h} C${x + 2} ${y - h * .94} ${x + hw * .1} ${y - h * .88} ${x + hw * .3} ${y - h * .78} C${x + hw * .62} ${y - h * .62} ${x + hw} ${y - h * .42} ${x + hw} ${y}Z`;
};

// Pointed window: x centre, y bottom, w wide, h tall
const win = (x: number, y: number, w: number, h: number) =>
  `M${x - w / 2} ${y} V${y - h + w * .55} Q${x - w / 2} ${y - h + w * .12} ${x} ${y - h} Q${x + w / 2} ${y - h + w * .12} ${x + w / 2} ${y - h + w * .55} V${y}Z`;

function Minaret({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 7} y={258} width="14" height={HORIZON - 258} />
      <rect x={x - 11} y={300} width="22" height="5" rx="1.5" />
      <rect x={x - 9} y={305} width="18" height="3" opacity=".7" />
      <rect x={x - 11} y={352} width="22" height="5" rx="1.5" />
      <rect x={x - 5} y={240} width="10" height="18" />
      <rect x={x - 9} y={256} width="18" height="4" rx="1.5" />
      <path d={`M${x - 6} 241 Q${x - 6} 226 ${x} 214 Q${x + 6} 226 ${x + 6} 241Z`} />
      <g color={CHAMPAGNE}>{finial(x, 215, .7)}</g>
    </g>
  );
}

function Mosque() {
  const lower = [104, 128, 292, 316];
  return (
    <g fill={OLIVE}>
      <Minaret x={58} />
      <Minaret x={362} />
      {/* side halls with their domes */}
      <rect x="86" y="346" width="64" height={HORIZON - 346} />
      <rect x="270" y="346" width="64" height={HORIZON - 346} />
      <path d={onion(118, 348, 56, 52)} />
      <path d={onion(302, 348, 56, 52)} />
      <g color={CHAMPAGNE}>{finial(118, 296, .8)}{finial(302, 296, .8)}</g>
      {/* main prayer hall, drum and great dome */}
      <rect x="140" y="338" width="140" height={HORIZON - 338} />
      <rect x="132" y="334" width="156" height="7" rx="2" />
      <rect x="152" y="300" width="116" height="36" />
      <rect x="146" y="296" width="128" height="6" rx="2" />
      <path d={onion(210, 298, 128, 112)} />
      <g color={CHAMPAGNE}>{finial(210, 186, 1.15)}</g>
      {/* windows, drawn twice: a soft glow behind, crisp panes on top */}
      <g className="hm-windows">
        <g filter="url(#hm-glow)" opacity=".7" fill="#EAD5A8">
          <path d={win(210, HORIZON, 30, 52)} />
          {[176, 244].map((x) => <path key={x} d={win(x, 412, 16, 34)} />)}
          {[178, 194, 210, 226, 242].map((x) => <path key={x} d={win(x, 330, 9, 20)} />)}
          {lower.map((x) => <path key={x} d={win(x, 414, 12, 28)} />)}
        </g>
        <g fill="#F3E4C4">
          <path d={win(210, HORIZON, 26, 48)} />
          {[176, 244].map((x) => <path key={x} d={win(x, 410, 12, 30)} />)}
          {[178, 194, 210, 226, 242].map((x) => <path key={x} d={win(x, 328, 6, 16)} />)}
          {lower.map((x) => <path key={x} d={win(x, 412, 9, 24)} />)}
          {[58, 362].map((x) => <path key={x} d={win(x, 288, 5, 14)} />)}
        </g>
      </g>
    </g>
  );
}

function DistantSkyline() {
  return (
    <g fill={OLIVE} opacity=".35">
      <rect x="24" y="404" width="60" height={HORIZON - 404} />
      <path d={onion(52, 404, 34, 34)} />
      <rect x="92" y="330" width="7" height={HORIZON - 330} />
      <path d="M92 331 Q95.5 316 99 331Z" />
      <rect x="150" y="392" width="40" height={HORIZON - 392} />
      <path d={onion(170, 394, 40, 36)} />
      <rect x="234" y="396" width="44" height={HORIZON - 396} />
      <path d={onion(256, 398, 44, 34)} />
      <rect x="320" y="338" width="7" height={HORIZON - 338} />
      <path d="M320 339 Q323.5 324 327 339Z" />
      <rect x="338" y="402" width="58" height={HORIZON - 402} />
      <path d={onion(372, 404, 36, 32)} />
    </g>
  );
}

export default function MosqueArch() {
  return (
    <svg className="mosque-arch" viewBox="0 0 420 560" role="img" aria-label="A mosque seen through an arch, under the sky over Cupertino right now">
      <defs>
        {/* Four muted skies and their pools, top to horizon */}
        {Object.entries(SKY).map(([k, [a, b, c]]) => (
          <linearGradient key={k} id={`hm-sky-${k}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={a} /><stop offset=".48" stopColor={b} /><stop offset=".78" stopColor={c} />
          </linearGradient>
        ))}
        {Object.entries(POOL).map(([k, [a, b]]) => (
          <linearGradient key={k} id={`hm-pool-${k}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} />
          </linearGradient>
        ))}
        <radialGradient id="hm-sun" cx=".5" cy=".78" r=".42">
          <stop offset="0" stopColor="#F8E6D4" stopOpacity=".7" />
          <stop offset="1" stopColor="#F8E6D4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hm-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="hm-reflect-mask"><rect x="0" y={HORIZON} width="420" height="140" fill="url(#hm-fade)" /></mask>
        <clipPath id="hm-clip"><path d={arch(7)} /></clipPath>
        <filter id="hm-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <filter id="hm-haze" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28" /></filter>
        <filter id="hm-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>

      <g className="hm-arch">
        <g clipPath="url(#hm-clip)">
          {Object.keys(SKY).map((k) => <rect key={k} className={`hm-sky hm-sky-${k}`} width="420" height="560" fill={`url(#hm-sky-${k})`} />)}
          <rect className="hm-sun" width="420" height="560" fill="url(#hm-sun)" />

          <g className="hm-stars" fill="#FBF6EC">
            {star(112, 92, 3, 0)}{star(262, 70, 2.4, 1.6)}{star(170, 132, 2, 3.1)}{star(84, 168, 2.2, 2.2)}{star(352, 150, 2, 4)}
          </g>
          <path className="hm-moon" d="M318 84 A26 26 0 1 0 336 132 A21 21 0 1 1 318 84Z" fill={CHAMPAGNE} />

          {/* hazy glow behind the great dome: the low sun by day, warm haze at dusk */}
          <g className="hm-glow">
            <ellipse cx="210" cy="300" rx="120" ry="96" opacity=".85" filter="url(#hm-haze)" />
            <ellipse cx="210" cy="320" rx="70" ry="54" opacity=".7" filter="url(#hm-haze)" />
          </g>
          <circle className="hm-daysun" cx="210" cy="250" r="64" fill="#FFF8EA" filter="url(#hm-haze)" />

          <DistantSkyline />

          <g className="hm-mosque">
            <Mosque />
          </g>

          {/* reflection pool */}
          {Object.keys(POOL).map((k) => <rect key={k} className={`hm-sky hm-sky-${k}`} y={HORIZON} width="420" height={560 - HORIZON} fill={`url(#hm-pool-${k})`} />)}
          <g mask="url(#hm-reflect-mask)" opacity=".35"><g transform={`translate(0 ${HORIZON * 2}) scale(1 -1)`}><Mosque /></g></g>
          <rect x="0" y={HORIZON - 1} width="420" height="3" fill={OLIVE} />
          <g className="hm-ripples" stroke="#FBF6EC" strokeLinecap="round" strokeWidth="1">
            <path d="M156 462 H264" />
            <path d="M128 484 H292" />
            <path d="M178 506 H242" />
          </g>
          {/* film grain */}
          <rect width="420" height="560" filter="url(#hm-grain)" opacity=".07" style={{ mixBlendMode: "multiply" }} />
        </g>

        <path d={arch(0)} fill="none" stroke={CHAMPAGNE} strokeWidth="1.5" strokeLinejoin="round" />
        <path d={arch(9)} fill="none" stroke={CHAMPAGNE} strokeWidth=".75" strokeLinejoin="round" opacity=".6" />
        <circle cx="210" cy="20" r="2.5" fill={CHAMPAGNE} />
      </g>
    </svg>
  );
}
