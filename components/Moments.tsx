// Art for the "moments" gallery: objects and architecture only, never people.
// Each scene uses one jewel tone over a deep ground, drawn at 400×300 and cropped to fit.

type Tone = { bg: string; mid: string; line: string };
const TONES = {
  night:   { bg: "#0b1530", mid: "#16244f", line: "#e7b93e" },
  iftar:   { bg: "#5c1a2c", mid: "#7d2640", line: "#f2c46b" },
  halaqa:  { bg: "#0c3f3a", mid: "#11564f", line: "#e9d8a6" },
  jumuah:  { bg: "#14286b", mid: "#1e3a8a", line: "#f1e6c8" },
  study:   { bg: "#2a2118", mid: "#3a2e22", line: "#e7b93e" },
  service: { bg: "#0f766e", mid: "#0b5f58", line: "#f6efdc" },
} satisfies Record<string, Tone>;

function Frame({ t, children }: { t: Tone; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect width="400" height="300" fill={t.bg} />
      <g opacity=".1" fill="none" stroke={t.line} strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => Array.from({ length: 7 }, (_, j) => (
          <g key={`${i}-${j}`} transform={`translate(${i * 50} ${j * 50})`}>
            <rect x="-12" y="-12" width="24" height="24" /><rect x="-12" y="-12" width="24" height="24" transform="rotate(45)" />
          </g>
        )))}
      </g>
      {children}
    </svg>
  );
}

const star = (x: number, y: number, r: number, fill: string) => (
  <path d={`M${x} ${y - r} L${x + r * .3} ${y - r * .3} L${x + r} ${y} L${x + r * .3} ${y + r * .3} L${x} ${y + r} L${x - r * .3} ${y + r * .3} L${x - r} ${y} L${x - r * .3} ${y - r * .3}Z`} fill={fill} />
);

function Lamp({ x, y, len, s = 1, c }: { x: number; y: number; len: number; s?: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1="0" y1="0" x2="0" y2={len} stroke={c} strokeWidth="1" />
      <g transform={`translate(0 ${len})`}>
        <path d="M-8 6 L0 0 L8 6Z M-11 6 H11 V9 H-11Z" fill={c} />
        <path d="M-10 9 H10 L13 24 L10 40 H-10 L-13 24Z" fill="#f3c96a" opacity=".9" stroke={c} strokeWidth="1.2" />
        <path d="M0 9 V40 M-13 24 H13" stroke={c} strokeWidth=".8" opacity=".6" />
        <path d="M-10 40 H10 L0 50Z" fill={c} />
      </g>
    </g>
  );
}

export function NightMoment() {
  const t = TONES.night;
  return (
    <Frame t={t}>
      <path d="M300 40 a34 34 0 1 0 22 60 a28 28 0 1 1 -22 -60Z" fill="#f3e3c2" />
      {star(70, 50, 5, "#f3e3c2")}{star(210, 30, 4, "#f3e3c2")}{star(360, 150, 3.5, "#f3e3c2")}{star(40, 150, 3, "#f3e3c2")}
      <Lamp x={120} y={0} len={70} c={t.line} s={1.4} />
      <Lamp x={190} y={0} len={120} c={t.line} s={1.1} />
      <Lamp x={240} y={0} len={40} c={t.line} />
      <path d="M0 300 V240 H60 V215 a25 25 0 0 1 50 0 V240 H150 V200 a50 50 0 0 1 100 0 V240 H290 V170 h6 V140 l6 -14 l6 14 V170 h6 V240 H400 V300Z" fill={t.mid} />
    </Frame>
  );
}

export function IftarMoment() {
  const t = TONES.iftar;
  const dates = [[150, 196], [178, 188], [206, 192], [234, 186], [164, 212], [194, 210], [222, 208], [250, 204]];
  return (
    <Frame t={t}>
      <circle cx="200" cy="70" r="120" fill={t.mid} opacity=".6" />
      <path d="M200 30 a26 26 0 1 0 18 46 a21 21 0 1 1 -18 -46Z" fill={t.line} />
      <ellipse cx="200" cy="222" rx="110" ry="30" fill={t.line} opacity=".95" />
      <ellipse cx="200" cy="216" rx="96" ry="22" fill="none" stroke={t.bg} strokeWidth="1" opacity=".4" />
      {dates.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="15" ry="8" transform={`rotate(${i % 2 ? -18 : 14} ${x} ${y})`} fill="#6b2f17" stroke="#3d1a0c" strokeWidth="1" />)}
      <path d="M320 260 V200 q0 -14 10 -20 v-10 h10 v10 q10 6 10 20 V260Z" fill="#f6efdc" opacity=".9" />
      <path d="M60 260 h50 l-6 -40 h-38Z" fill="#f6efdc" opacity=".25" />
    </Frame>
  );
}

export function HalaqaMoment() {
  const t = TONES.halaqa;
  return (
    <Frame t={t}>
      <path d="M110 300 V140 a90 90 0 0 1 180 0 V300Z" fill={t.mid} />
      <path d="M128 300 V146 a72 72 0 0 1 144 0 V300Z" fill="none" stroke={t.line} strokeWidth="1" opacity=".5" />
      <path d="M150 250 q50 -18 100 0 v12 q-50 -16 -100 0Z M200 236 v24" fill={t.line} stroke={t.line} strokeWidth="1" />
      <g transform="translate(232 178)">
        <path d="M0 0 h28 l-4 48 h-20Z" fill="#c8693a" opacity=".85" stroke={t.line} strokeWidth="1.2" />
        <path d="M2 10 h24" stroke={t.line} strokeWidth="1" />
        <ellipse cx="14" cy="50" rx="22" ry="5" fill={t.line} opacity=".8" />
        <path d="M8 -8 q6 -10 0 -20 M18 -6 q6 -10 0 -20" stroke={t.line} strokeWidth="1" fill="none" opacity=".6" />
      </g>
      {star(200, 120, 14, t.line)}
    </Frame>
  );
}

export function JumuahMoment() {
  const t = TONES.jumuah;
  return (
    <Frame t={t}>
      <circle cx="200" cy="300" r="160" fill={t.mid} />
      <path d="M130 300 V200 a70 70 0 0 1 140 0 V300Z" fill={t.bg} />
      <path d="M150 300 V206 a50 50 0 0 1 100 0 V300Z" fill="none" stroke={t.line} strokeWidth="1.5" />
      <g transform="translate(200 214)" fill="none" stroke="#e7b93e" strokeWidth="2">
        <rect x="-16" y="-16" width="32" height="32" /><rect x="-16" y="-16" width="32" height="32" transform="rotate(45)" />
      </g>
      <path d="M60 300 V130 h6 V100 l6 -16 l6 16 V130 h6 V300Z M322 300 V130 h6 V100 l6 -16 l6 16 V130 h6 V300Z" fill={t.line} opacity=".85" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={146 + i * 16} y="280" width="12" height="20" rx="2" fill="#be3455" opacity=".7" />)}
    </Frame>
  );
}

export function StudyMoment() {
  const t = TONES.study;
  return (
    <Frame t={t}>
      <path d="M210 70 L280 70 L300 120 H190Z" fill={t.line} />
      <path d="M245 120 V230 M220 230 h50" stroke={t.line} strokeWidth="4" />
      <path d="M190 120 L150 300 H340 L300 120Z" fill={t.line} opacity=".12" />
      <rect x="80" y="214" width="120" height="16" rx="2" fill="#0f766e" />
      <rect x="90" y="198" width="104" height="16" rx="2" fill="#1e3a8a" />
      <rect x="84" y="182" width="96" height="16" rx="2" fill="#be3455" />
      <path d="M0 230 H400 V300 H0Z" fill={t.mid} />
      {star(330, 60, 6, t.line)}{star(60, 80, 4, t.line)}
    </Frame>
  );
}

export function ServiceMoment() {
  const t = TONES.service;
  const leaves = [[150, 200, 20], [180, 176, -30], [205, 150, 30], [232, 128, -20], [258, 104, 35], [284, 84, -10]];
  return (
    <Frame t={t}>
      <circle cx="220" cy="150" r="110" fill={t.mid} />
      <path d="M120 240 C180 200 240 140 310 70" stroke={t.line} strokeWidth="3" fill="none" strokeLinecap="round" />
      {leaves.map(([x, y, a], i) => (
        <g key={i}>
          <ellipse cx={x - 10} cy={y - 8} rx="18" ry="6" transform={`rotate(${a - 60} ${x - 10} ${y - 8})`} fill={t.line} />
          <ellipse cx={x + 10} cy={y + 8} rx="18" ry="6" transform={`rotate(${a + 20} ${x + 10} ${y + 8})`} fill={t.line} opacity=".8" />
        </g>
      ))}
      <circle cx="200" cy="178" r="7" fill="#2a3b1f" /><circle cx="262" cy="118" r="7" fill="#2a3b1f" />
    </Frame>
  );
}

export const momentArt = {
  night: NightMoment, iftar: IftarMoment, halaqa: HalaqaMoment,
  jumuah: JumuahMoment, study: StudyMoment, service: ServiceMoment,
};
