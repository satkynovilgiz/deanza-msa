"use client";

import { useEffect, useState } from "react";
import { PRAYER_ROOM } from "@/lib/data";
import { Star8 } from "./Ornaments";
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

/** Today's six times for Cupertino, with the next prayer highlighted. */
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
          <p className="kicker"><Star8 filled />Prayer times</p>
          <h3>{dateLabel}</h3>
          <p>{LOCATION.name}</p>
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

      <ol className="pt-grid">
        {(times ?? SKELETON.map((name) => ({ name, label: name, arabic: "", time: null }))).map((p) => {
          const isNext = next?.name === p.name && p.time !== null && next.time.getTime() === p.time.getTime();
          const isPast = p.time !== null && now !== null && p.time <= now && !isNext;
          const jumuah = p.label === "Jumu'ah";
          return (
            <li key={p.name} className={`pt-cell ${isNext ? "is-next" : ""} ${isPast ? "is-past" : ""} ${p.name === "Sunrise" ? "is-sunrise" : ""}`}>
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
