"use client";

import { useEffect, useState } from "react";
import { useNextPrayer } from "./PrayerTimes";
import { hijriDate, skyPhase, SKIES, type Sky } from "@/lib/sky";

const BUILT_AT = Number(process.env.NEXT_PUBLIC_BUILT_AT) || Date.now();

/**
 * Wraps the hero arch: sets data-sky from today's prayer times (checked every 30 seconds) and writes
 * the caption and Hijri date underneath. Add ?sky=night (or dawn, day, sunset) to the URL to preview a sky.
 */
export default function HeroSky({ children }: { children: React.ReactNode }) {
  const [sky, setSky] = useState<Sky | null>(null);
  const [live, setLive] = useState(false);
  const [hijri, setHijri] = useState(() => hijriDate(new Date(BUILT_AT)));
  const next = useNextPrayer();

  useEffect(() => {
    const forced = new URLSearchParams(location.search).get("sky") as Sky | null;
    const tick = () => {
      const now = new Date();
      setSky(forced && SKIES.includes(forced) ? forced : skyPhase(now));
      setHijri(hijriDate(now));
    };
    tick();
    // Cross-fades only once the first sky is on screen, so the page never animates in from the wrong one.
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setLive(true)));
    const id = setInterval(tick, 30000);
    return () => { cancelAnimationFrame(raf); clearInterval(id); };
  }, []);

  return (
    <div className={`hero-sky ${live ? "is-live" : ""}`} data-sky={sky ?? undefined}>
      {children}
      <p className="sky-caption">
        <span className="sky-hijri">{hijri}</span>
        <span>Cupertino sky{next ? ` · ${next.name} in ${next.until}` : ""}</span>
      </p>
    </div>
  );
}
