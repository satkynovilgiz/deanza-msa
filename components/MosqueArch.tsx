// Home hero illustration: a mosque at Maghrib, seen through a pointed mihrab arch.
// Pure inline SVG: no images, no people. Motion lives in app/styles/hero.css and stops for reduced motion.

// Pointed arch with rounded bottom corners. `i` insets it evenly for the inner border and the clip.
const arch = (i: number) => {
  const l = 20 + i, r = 400 - i, top = 20 + i * 1.6, spring = 210 + i * .4, bottom = 540 - i, rad = 22 - i * .6;
  const R = 260 - i * 1.4;
  return `M${l} ${bottom - rad} V${spring} A${R} ${R} 0 0 1 210 ${top} A${R} ${R} 0 0 1 ${r} ${spring} V${bottom - rad} Q${r} ${bottom} ${r - rad} ${bottom} H${l + rad} Q${l} ${bottom} ${l} ${bottom - rad}Z`;
};

const HORIZON = 432;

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
      <g color="#0F4F4A">{finial(x, 215, .7)}</g>
    </g>
  );
}

function Mosque() {
  const lower = [104, 128, 292, 316];
  return (
    <g fill="#0F4F4A">
      <Minaret x={58} />
      <Minaret x={362} />
      {/* side halls with their domes */}
      <rect x="86" y="346" width="64" height={HORIZON - 346} />
      <rect x="270" y="346" width="64" height={HORIZON - 346} />
      <path d={onion(118, 348, 56, 52)} />
      <path d={onion(302, 348, 56, 52)} />
      <g color="#0F4F4A">{finial(118, 296, .8)}{finial(302, 296, .8)}</g>
      {/* main prayer hall, drum and great dome */}
      <rect x="140" y="338" width="140" height={HORIZON - 338} />
      <rect x="132" y="334" width="156" height="7" rx="2" />
      <rect x="152" y="300" width="116" height="36" />
      <rect x="146" y="296" width="128" height="6" rx="2" />
      <path d={onion(210, 298, 128, 112)} />
      <g color="#0F4F4A">{finial(210, 186, 1.15)}</g>
      {/* windows, drawn twice: a soft glow behind, crisp panes on top */}
      <g className="hm-windows">
        <g filter="url(#hm-glow)" opacity=".9" fill="#F6C66B">
          <path d={win(210, HORIZON, 30, 52)} />
          {[176, 244].map((x) => <path key={x} d={win(x, 412, 16, 34)} />)}
          {[178, 194, 210, 226, 242].map((x) => <path key={x} d={win(x, 330, 9, 20)} />)}
          {lower.map((x) => <path key={x} d={win(x, 414, 12, 28)} />)}
        </g>
        <g fill="#FBE3A6">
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
    <g fill="#3FA89B" opacity=".5">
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
    <svg className="mosque-arch" viewBox="0 0 420 560" role="img" aria-label="A mosque at sunset, seen through an arch">
      <defs>
        <linearGradient id="hm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E3A8A" />
          <stop offset=".3" stopColor="#3B3A8E" />
          <stop offset=".55" stopColor="#BE3455" />
          <stop offset=".72" stopColor="#E8774F" />
          <stop offset=".8" stopColor="#F2B84B" />
        </linearGradient>
        <linearGradient id="hm-sky-warm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A2F7A" />
          <stop offset=".5" stopColor="#D4475E" />
          <stop offset=".8" stopColor="#F7C766" />
        </linearGradient>
        <radialGradient id="hm-sun" cx=".5" cy=".78" r=".42">
          <stop offset="0" stopColor="#FFE3A3" stopOpacity=".95" />
          <stop offset=".45" stopColor="#F2B84B" stopOpacity=".35" />
          <stop offset="1" stopColor="#F2B84B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hm-pool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9A24B" />
          <stop offset=".35" stopColor="#9C3455" />
          <stop offset="1" stopColor="#172C6B" />
        </linearGradient>
        <linearGradient id="hm-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="hm-reflect-mask"><rect x="0" y={HORIZON} width="420" height="140" fill="url(#hm-fade)" /></mask>
        <clipPath id="hm-clip"><path d={arch(7)} /></clipPath>
        <filter id="hm-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>

      <g className="hm-arch">
        <g clipPath="url(#hm-clip)">
          <rect width="420" height="560" fill="url(#hm-sky)" />
          <rect className="hm-sky-shift" width="420" height="560" fill="url(#hm-sky-warm)" />
          <rect width="420" height="560" fill="url(#hm-sun)" />

          <g fill="#FFF4D6">
            {star(96, 96, 4, 0)}{star(318, 168, 3, 1.4)}{star(150, 150, 2.6, 2.6)}
            {star(258, 74, 3.2, .8)}{star(70, 196, 2.4, 3.2)}{star(352, 236, 2.2, 2)}{star(200, 112, 2, 4)}
          </g>
          <path d="M318 84 A26 26 0 1 0 336 132 A21 21 0 1 1 318 84Z" fill="#FFF1CF" />

          <DistantSkyline />

          <g className="hm-mosque">
            <Mosque />
          </g>

          {/* reflection pool */}
          <rect y={HORIZON} width="420" height={560 - HORIZON} fill="url(#hm-pool)" />
          <g mask="url(#hm-reflect-mask)" opacity=".7"><g transform={`translate(0 ${HORIZON * 2}) scale(1 -1)`}><Mosque /></g></g>
          <rect x="0" y={HORIZON - 2} width="420" height="5" fill="#0B3B37" />
          <g stroke="#FBE3A6" strokeLinecap="round" opacity=".45">
            <path d="M150 462 H270" strokeWidth="1.4" />
            <path d="M120 482 H190 M226 482 H300" strokeWidth="1.2" />
            <path d="M176 504 H244" strokeWidth="1" />
          </g>
        </g>

        <path d={arch(0)} fill="none" stroke="#D4A017" strokeWidth="2.5" />
        <path d={arch(9)} fill="none" stroke="#D4A017" strokeWidth="1" opacity=".55" />
        <circle cx="210" cy="20" r="3.5" fill="#D4A017" />
      </g>
    </svg>
  );
}
