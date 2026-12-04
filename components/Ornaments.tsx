// Small ornaments drawn from Islamic geometry. No figures, only shapes.

/** Eight-point star (Rub el Hizb): two squares, one turned 45°. */
export function Star8({ className, filled = false, stroke = 5 }: { className?: string; filled?: boolean; stroke?: number }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={stroke} strokeLinejoin="round">
        <rect x="21" y="21" width="58" height="58" />
        <rect x="21" y="21" width="58" height="58" transform="rotate(45 50 50)" />
      </g>
      {!filled && <circle cx="50" cy="50" r={stroke * 1.6} fill="currentColor" />}
    </svg>
  );
}

/**
 * A hanging lantern (fanous). `len` is the cord length in px of the 60×120 drawing.
 * The .lantern class gives it a slow sway; it stops for reduced-motion users.
 */
export function Lantern({ len = 40, delay = 0, className = "" }: { len?: number; delay?: number; className?: string }) {
  const h = len + 96;
  return (
    <svg viewBox={`0 0 60 ${h}`} className={`lantern ${className}`} style={{ animationDelay: `${delay}s` }} aria-hidden="true">
      <line x1="30" y1="0" x2="30" y2={len} stroke="var(--saffron)" strokeWidth="1.2" />
      <g transform={`translate(0 ${len})`}>
        <circle cx="30" cy="4" r="3.5" fill="none" stroke="var(--saffron)" strokeWidth="1.5" />
        <path d="M20 16 L30 7 L40 16Z" fill="var(--saffron)" />
        <rect x="16" y="16" width="28" height="5" rx="1.5" fill="var(--saffron)" />
        <path d="M18 21 H42 L46 40 L42 64 H18 L14 40Z" fill="var(--lantern-glass)" stroke="var(--saffron)" strokeWidth="1.5" />
        <path d="M30 21 V64 M14 40 H46 M22 21 L18 40 L22 64 M38 21 L42 40 L38 64" fill="none" stroke="var(--saffron)" strokeWidth="1" opacity=".7" />
        <path d="M30 31 L33 37 L39 40 L33 43 L30 49 L27 43 L21 40 L27 37Z" fill="var(--saffron)" opacity=".9" />
        <rect x="16" y="64" width="28" height="5" rx="1.5" fill="var(--saffron)" />
        <path d="M20 69 H40 L30 82Z" fill="var(--saffron)" />
        <line x1="30" y1="82" x2="30" y2="92" stroke="var(--saffron)" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/** Crescent moon. */
export function Crescent({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M62 10 A42 42 0 1 0 62 90 A34 34 0 0 1 62 10Z" fill="currentColor" />
    </svg>
  );
}

/** Layered rosette: three eight-point stars in fine line, for large decorative use. */
export function Rosette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
        {[86, 62, 38].map((r) => {
          const a = r / Math.SQRT2;
          return (
            <g key={r}>
              <rect x={100 - a} y={100 - a} width={a * 2} height={a * 2} />
              <rect x={100 - a} y={100 - a} width={a * 2} height={a * 2} transform="rotate(45 100 100)" />
            </g>
          );
        })}
        <circle cx="100" cy="100" r="94" />
        <circle cx="100" cy="100" r="14" />
      </g>
      <circle cx="100" cy="100" r="4" fill="currentColor" />
    </svg>
  );
}

/** Icons for the three pillars: a star for faith, interlaced arches for community, an olive branch for service. */
export function PillarIcon({ kind }: { kind: "faith" | "community" | "service" }) {
  const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {kind === "faith" && (
        <g {...line}>
          <rect x="12" y="12" width="24" height="24" />
          <rect x="12" y="12" width="24" height="24" transform="rotate(45 24 24)" />
          <circle cx="24" cy="24" r="4" fill="currentColor" stroke="none" />
        </g>
      )}
      {kind === "community" && (
        <g {...line}>
          <path d="M6 40 V24 a8 8 0 0 1 16 0 V40" />
          <path d="M16 40 V20 a8 8 0 0 1 16 0 V40" />
          <path d="M26 40 V24 a8 8 0 0 1 16 0 V40" />
          <path d="M4 40 H44" />
        </g>
      )}
      {kind === "service" && (
        <g {...line}>
          <path d="M10 40 C18 32 26 20 38 8" />
          {[[16, 32, -40], [21, 26, -40], [26, 20, -40], [31, 14, -40]].map(([x, y, a], i) => (
            <g key={i}>
              <ellipse cx={x - 4} cy={y - 3} rx="5" ry="2.4" transform={`rotate(${a + 80} ${x - 4} ${y - 3})`} />
              <ellipse cx={x + 3} cy={y + 3} rx="5" ry="2.4" transform={`rotate(${a + 10} ${x + 3} ${y + 3})`} />
            </g>
          ))}
          <circle cx="36" cy="16" r="3" fill="currentColor" stroke="none" />
        </g>
      )}
    </svg>
  );
}

/** Line icons for event types. */
export function EventIcon({ kind }: { kind: "jumuah" | "halaqa" | "iftar" | "heritage" | "bingo" | "games" }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {kind === "jumuah" && <g {...common}><path d="M10 40 V26 A14 12 0 0 1 38 26 V40Z" /><path d="M24 8 V13" /><path d="M6 40 H42" /><path d="M20 40 V32 a4 4 0 0 1 8 0 V40" /></g>}
      {kind === "halaqa" && <g {...common}><path d="M24 14 Q16 9 7 11 V36 Q16 34 24 39 Q32 34 41 36 V11 Q32 9 24 14Z" /><path d="M24 14 V39" /></g>}
      {kind === "iftar" && <g {...common}><path d="M30 8 A14 14 0 1 0 40 30 A11 11 0 0 1 30 8Z" /><path d="M8 40 H26" /><ellipse cx="17" cy="35" rx="6" ry="3.5" /></g>}
      {kind === "heritage" && <g {...common}><rect x="12" y="12" width="24" height="24" /><rect x="12" y="12" width="24" height="24" transform="rotate(45 24 24)" /><circle cx="24" cy="24" r="3" fill="currentColor" /></g>}
      {kind === "games" && <g {...common}><path d="M14 16 H34 a8 8 0 0 1 8 8 v6 a6 6 0 0 1 -10.5 4 L28 30 H20 l-3.5 4 A6 6 0 0 1 6 30 v-6 a8 8 0 0 1 8 -8Z" /><path d="M15 20 v6 M12 23 h6" /><circle cx="31" cy="21.5" r="1.6" fill="currentColor" /><circle cx="35" cy="25.5" r="1.6" fill="currentColor" /></g>}
      {kind === "bingo" && <g {...common}><rect x="8" y="8" width="32" height="32" rx="4" /><path d="M8 18.7 H40 M8 29.3 H40 M18.7 8 V40 M29.3 8 V40" /><circle cx="24" cy="24" r="3" fill="currentColor" /><circle cx="13.4" cy="13.4" r="2.4" fill="currentColor" /><circle cx="34.6" cy="34.6" r="2.4" fill="currentColor" /></g>}
    </svg>
  );
}
