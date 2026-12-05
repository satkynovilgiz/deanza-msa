"use client";

import { useEffect, useState } from "react";
import { skyPhase, SKIES, type Sky } from "@/lib/sky";

/**
 * Wraps the hero arch: sets data-sky from today's prayer times (checked every 30 seconds). Add ?sky=night (or dawn, day, sunset) to the URL to preview a sky.
 */
export default function HeroSky({ children }: { children: React.ReactNode }) {
  const [sky, setSky] = useState<Sky | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const forced = new URLSearchParams(location.search).get("sky") as Sky | null;
    const tick = () => {
      const now = new Date();
      setSky(forced && SKIES.includes(forced) ? forced : skyPhase(now));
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
    </div>
  );
}
