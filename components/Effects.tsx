"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Page motion, kept small on purpose:
 * - adds `.js` to <html> and fades `.reveal` elements in once as they scroll into view
 * - shows the back-to-top button after the first screen (.past-hero)
 * Re-runs on every route change so new pages reveal too.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll<HTMLElement>(".reveal:not(.in)").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
      else io.observe(el);
    });

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        root.classList.toggle("past-hero", window.scrollY > window.innerHeight * 0.8);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [pathname]);

  return (
    <a href="#top" className="to-top" aria-label="Back to top">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 14V4M4 9l5-5 5 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </a>
  );
}

/** Today's date in the Hijri (Umm al-Qura) calendar, computed in the visitor's browser. */
export function HijriDate() {
  const [text, setText] = useState("Hijri date");
  useEffect(() => {
    try {
      const d = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", {
        day: "numeric", month: "long", year: "numeric",
      }).format(new Date());
      setText(d.replace(" AH", "") + " AH");
    } catch { /* keep fallback */ }
  }, []);
  return <span>Today is {text}</span>;
}

type JumuahStatus = { label: string; short: string; live: boolean };

/**
 * Live Jumu'ah status in Pacific time: "happening now", "today at 1:00 PM" or a countdown.
 * Jumu'ah is every Friday 1:00–2:30 PM (see PRAYER_ROOM in lib/data.ts).
 */
export function useJumuahStatus(): JumuahStatus | null {
  const [status, setStatus] = useState<JumuahStatus | null>(null);
  useEffect(() => {
    const compute = (): JumuahStatus => {
      const parts = Object.fromEntries(
        new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" })
          .formatToParts(new Date()).map((p) => [p.type, p.value])
      );
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const dow = days.indexOf(parts.weekday);
      const mins = Number(parts.hour) * 60 + Number(parts.minute);
      const start = 13 * 60, end = 14 * 60 + 30;
      if (dow === 5 && mins >= start && mins < end) return { label: "Jumu'ah is happening now", short: "Happening now", live: true };
      if (dow === 5 && mins < start) {
        const left = start - mins;
        const inText = `${left >= 60 ? `${Math.floor(left / 60)}h ` : ""}${left % 60}m`;
        return { label: `Jumu'ah today at 1:00 PM · in ${inText}`, short: `Today, 1:00 PM · in ${inText}`, live: false };
      }
      let d = (5 - dow + 7) % 7;
      if (d === 0) d = 7;
      return d === 1
        ? { label: "Next Jumu'ah: tomorrow, 1:00 PM", short: "Tomorrow, 1:00 PM", live: false }
        : { label: `Next Jumu'ah: Friday 1:00 PM · in ${d} days`, short: `Friday, 1:00 PM · in ${d} days`, live: false };
    };
    setStatus(compute());
    const id = setInterval(() => setStatus(compute()), 30000);
    return () => clearInterval(id);
  }, []);
  return status;
}
