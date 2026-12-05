"use client";

import { useEffect, useState } from "react";
import { PRAYER_ROOM } from "@/lib/data";
import { formatTime, formatUntil, LOCATION, METHOD, nextPrayer, prayerTimes, type AsrMethod } from "@/lib/prayer";

const ASR_KEY = "msa-asr";
const SKELETON = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];

/** Remembers the visitor's Asr choice between visits and keeps every widget on the page in sync. */
function useAsrMethod() {
  const [asr, setAsr] = useState<AsrMethod>("standard");
  useEffect(() => {
    const read = () => setAsr(localStorage.getItem(ASR_KEY) === "hanafi" ? "hanafi" : "standard");
    read();
    window.addEventListener(ASR_KEY, read);
    return () => window.removeEventListener(ASR_KEY, read);
  }, []);
  const set = (m: AsrMethod) => { localStorage.setItem(ASR_KEY, m); window.dispatchEvent(new Event(ASR_KEY)); };
  return [asr, set] as const;
}

function useNow(everyMs = 30000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), everyMs);
    return () => clearInterval(id);
  }, [everyMs]);
  return now;
}

/**
 * Where "now" sits on the timeline, from 0 to 1 along the line. Stops are evenly spaced, so the marker moves
 * proportionally between the two stops around it; before Fajr and after Isha it waits just past the ends.
 */
function nowPosition(now: Date, times: { time: Date }[]) {
  const n = times.length, t = now.getTime();
  const at = (k: number) => (k + 0.5) / n;
  const i = times.findIndex((p) => p.time.getTime() > t);
  if (i === 0) return at(-0.35);
  if (i === -1) return at(n - 0.65);
  const a = times[i - 1].time.getTime(), b = times[i].time.getTime();
  return at(i - 1 + (t - a) / (b - a));
}

function NowMarker({ now, times }: { now: Date; times: { name: string; time: Date }[] }) {
  const day = now >= times[1].time && now < times[4].time; // between sunrise and Maghrib
  return (
    <span className={`pt-now ${day ? "is-sun" : "is-moon"}`} style={{ "--pos": nowPosition(now, times) } as React.CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        {day
          ? <><circle cx="12" cy="12" r="4.5" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>
          : <path d="M15 4a8.5 8.5 0 1 0 5 13.5A7 7 0 0 1 15 4Z" />}
      </svg>
    </span>
  );
}

/** Today's six times for Cupertino on a gold timeline, with "now" marked and the next prayer highlighted. */
export default function PrayerTimes() {
  const now = useNow();
  const [asr, setAsr] = useAsrMethod();

  const times = now ? prayerTimes(now, asr) : null;
  const next = now ? nextPrayer(now, asr) : null;
  const dateLabel = now
    ? new Intl.DateTimeFormat("en-US", { timeZone: LOCATION.tz, weekday: "long", month: "long", day: "numeric" }).format(now)
    : "Today";

  return (
    <div className="prayer-times reveal" id="prayer-times">
      <div className="pt-band" aria-hidden="true" />
      <div className="pt-head">
        <div>
          <h2>Prayer times</h2>
          <p>{dateLabel} · {LOCATION.name}</p>
        </div>
        <div className="pt-toggle" role="group" aria-label="Asr calculation">
          <span>Asr</span>
          {(["standard", "hanafi"] as const).map((m) => (
            <button key={m} type="button" aria-pressed={asr === m} className={asr === m ? "is-active" : ""} onClick={() => setAsr(m)}>
              {m === "standard" ? "Standard" : "Hanafi"}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-line-wrap">
        <ol className="pt-line">
          {(times ?? SKELETON.map((name) => ({ name, label: name, arabic: "", time: null }))).map((p) => {
            const isNext = next?.name === p.name && p.time !== null && next.time.getTime() === p.time.getTime();
            const isPast = p.time !== null && now !== null && p.time <= now && !isNext;
            const jumuah = p.label === "Jumu'ah";
            return (
              <li key={p.name} className={`pt-stop ${isNext ? "is-next" : ""} ${isPast ? "is-past" : ""} ${p.name === "Sunrise" ? "is-sunrise" : ""}`}>
                <span className="pt-dot" aria-hidden="true" />
                <span className="pt-name">
                  {p.label}
                  {p.arabic && <span className="arabic" lang="ar">{p.arabic}</span>}
                </span>
                <strong>{p.time ? formatTime(p.time) : "--:--"}</strong>
                <span className="pt-note">
                  {isNext && now && p.time ? `in ${formatUntil(p.time.getTime() - now.getTime())}`
                    : jumuah ? `${PRAYER_ROOM.building} ${PRAYER_ROOM.room}`
                    : p.name === "Sunrise" ? "End of Fajr" : ""}
                </span>
              </li>
            );
          })}
        </ol>
        {now && times && <NowMarker now={now} times={times} />}
      </div>

      {next && now && times && next.time > times[times.length - 1].time && (
        <p className="pt-tomorrow">Next up: Fajr tomorrow at {formatTime(next.time)}, in {formatUntil(next.time.getTime() - now.getTime())}</p>
      )}

      <p className="pt-foot">
        Calculated for {LOCATION.name} using the {METHOD.name} method (Fajr and Isha at {METHOD.fajr}°).
        Your local masjid&apos;s times may differ by a few minutes. Jumu&apos;ah at De Anza is {PRAYER_ROOM.jumuah.replace("Every ", "every ")}.
      </p>
    </div>
  );
}

/** One line for small spaces: "Asr · 2:33 PM · in 1h 12m". */
export function useNextPrayer() {
  const now = useNow();
  const [asr] = useAsrMethod();
  if (!now) return null;
  const p = nextPrayer(now, asr);
  return { name: p.label, time: formatTime(p.time), until: formatUntil(p.time.getTime() - now.getTime()) };
}

/** Compact "next prayer" line for the home hero, linking to the full times. */
export function NextPrayerBadge() {
  const next = useNextPrayer();
  return (
    <a href="#prayer-times" className="next-prayer" aria-live="polite">
      <span className="np-dot" aria-hidden="true" />
      <span className="np-label">Next prayer</span>
      <strong>{next ? `${next.name} · ${next.time}` : "Today's prayer times"}</strong>
      {next && <span className="np-until">in {next.until}</span>}
    </a>
  );
}
