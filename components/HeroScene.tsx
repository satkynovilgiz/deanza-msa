// Home hero picture: Maghrib over the Santa Cruz foothills behind De Anza.
// The sun sets behind a mosque dome, lanterns hang over the campus and friends walk over together.
// Colors come from --hs-* variables in globals.css, so the scene turns to night in dark mode.
import { Lantern, Person } from "./Illustrations";

const STARS: [number, number, number][] = [
  [1010, 60, 1.6], [1080, 150, 1.2], [1170, 40, 1.4], [1240, 210, 1], [1330, 120, 1.6], [1400, 260, 1.2],
  [1470, 50, 1.4], [1560, 150, 1.1], [1120, 300, 1], [1590, 320, 1.3], [960, 230, 1.1], [1500, 360, 1],
];

const lit = { fill: "var(--hs-light)" };

export default function HeroScene() {
  return (
    <svg viewBox="0 0 1600 800" preserveAspectRatio="xMaxYMax slice" role="img"
      aria-label="Illustration: sunset over the Santa Cruz foothills, with a mosque, campus buildings and lanterns">
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--hs-sky-0)" }} />
          <stop offset=".36" style={{ stopColor: "var(--hs-sky-0)" }} />
          <stop offset=".68" style={{ stopColor: "var(--hs-sky-1)" }} />
          <stop offset="1" style={{ stopColor: "var(--hs-sky-2)" }} />
        </linearGradient>
        <radialGradient id="hs-halo">
          <stop offset="0" style={{ stopColor: "var(--hs-halo)", stopOpacity: 0.85 }} />
          <stop offset="1" style={{ stopColor: "var(--hs-halo)", stopOpacity: 0 }} />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect width="1600" height="800" fill="url(#hs-sky)" />
      <g className="hs-stars" style={{ fill: "var(--hs-moon)" }}>
        {STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}
      </g>

      {/* Setting sun */}
      <g className="hs-sun">
        <circle cx="1180" cy="600" r="300" fill="url(#hs-halo)" />
        <circle cx="1180" cy="600" r="112" style={{ fill: "var(--hs-sun)" }} />
      </g>

      {/* Crescent */}
      <path transform="translate(1470 236)" d="M14 -24 A28 28 0 1 0 14 24 A24 24 0 0 1 14 -24Z" style={{ fill: "var(--hs-moon)" }} />

      {/* Lantern string */}
      <g className="hs-lanterns">
        <path d="M980 0 Q1290 150 1600 60" fill="none" stroke="#b7832a" strokeWidth="1.5" opacity=".7" />
        <Lantern x={1135} y={60 + 36} s={0.8} len={36} />
        <Lantern x={1290} y={90 + 70} s={0.95} len={70} />
        <Lantern x={1445} y={90 + 28} s={0.75} len={28} />
      </g>

      {/* Santa Cruz foothills, far */}
      <path style={{ fill: "var(--hs-far)" }}
        d="M0 700 C200 690 380 655 540 650 C700 645 800 610 940 606 C1080 602 1160 590 1300 596 C1440 602 1520 585 1600 588 V800 H0Z" />

      {/* Campus + mosque */}
      <g style={{ fill: "var(--hs-city)" }}>
        <rect x="760" y="690" width="840" height="110" />
        {/* campus blocks */}
        <rect x="780" y="644" width="118" height="60" />
        <rect x="900" y="612" width="88" height="92" />
        <rect x="990" y="656" width="64" height="48" />
        {/* left minaret */}
        <rect x="1054" y="476" width="18" height="226" />
        <path d="M1050 478 L1063 432 L1076 478Z" />
        <rect x="1048" y="544" width="30" height="8" rx="2" />
        {/* right minaret */}
        <rect x="1288" y="476" width="18" height="226" />
        <path d="M1284 478 L1297 432 L1310 478Z" />
        <rect x="1282" y="544" width="30" height="8" rx="2" />
        {/* prayer hall + dome */}
        <rect x="1080" y="600" width="200" height="102" />
        <rect x="1104" y="578" width="152" height="26" />
        <path d="M1110 582 C1110 522 1148 498 1180 488 C1212 498 1250 522 1250 582Z" />
        <rect x="1178" y="456" width="4" height="34" />
        <path transform="translate(1180 450)" d="M4 -8 A9 9 0 1 0 4 8 A7.4 7.4 0 0 1 4 -8Z" />
        {/* right of mosque */}
        <rect x="1320" y="632" width="108" height="70" />
        <rect x="1430" y="602" width="78" height="100" />
        <rect x="1512" y="646" width="88" height="56" />
        <path d="M1522 648 A34 34 0 0 1 1590 648Z" />
      </g>

      {/* Lit windows and door */}
      <g style={lit}>
        <path d="M1166 702 V672 a14 14 0 0 1 28 0 V702Z" />
        <path d="M1108 664 V648 a8 8 0 0 1 16 0 V664Z" /><path d="M1236 664 V648 a8 8 0 0 1 16 0 V664Z" />
        {[[796, 660], [820, 660], [868, 660], [916, 628], [948, 628], [916, 660], [1006, 670], [1338, 648], [1386, 648], [1448, 620], [1480, 652], [1530, 664]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="9" height="13" rx="1.5" opacity={i % 3 === 1 ? 0.55 : 1} />
        ))}
      </g>

      {/* Near foothills */}
      <path style={{ fill: "var(--hs-mid)" }}
        d="M0 742 C200 730 380 704 560 708 C700 711 800 694 900 706 C960 714 990 728 1040 748 V800 H0Z" />

      {/* Trees */}
      <g style={{ fill: "var(--hs-ground)" }}>
        <circle cx="300" cy="724" r="26" /><circle cx="330" cy="708" r="32" /><circle cx="366" cy="726" r="22" />
        <circle cx="612" cy="730" r="20" /><circle cx="640" cy="716" r="26" />
        <circle cx="1470" cy="726" r="26" /><circle cx="1504" cy="712" r="30" /><circle cx="1540" cy="730" r="20" />
      </g>

      {/* Ground */}
      <path style={{ fill: "var(--hs-ground)" }} d="M0 760 C300 748 600 756 900 748 C1200 740 1400 752 1600 744 V800 H0Z" />

      {/* Friends walking over */}
      <g style={{ fill: "var(--hs-ground)" }}>
        <Person x={690} y={714} s={1.05} body="var(--hs-ground)" skin="var(--hs-ground)" hijab="var(--hs-ground)" />
        <Person x={726} y={713} s={1.12} body="var(--hs-ground)" skin="var(--hs-ground)" kufi back />
        <Person x={762} y={712} s={0.98} body="var(--hs-ground)" skin="var(--hs-ground)" />
      </g>
    </svg>
  );
}
