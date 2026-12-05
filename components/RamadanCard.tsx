"use client";

import { useEffect, useState } from "react";
import { formatTime, LOCATION, prayerTimes } from "@/lib/prayer";
import { ramadan } from "@/lib/sky";

const BUILT_AT = Number(process.env.NEXT_PUBLIC_BUILT_AT) || Date.now();
const longDate = new Intl.DateTimeFormat("en-US", { timeZone: LOCATION.tz, weekday: "long", month: "long", day: "numeric" });

/** Days until Ramadan with a crescent; during Ramadan it turns into "Ramadan Mubarak" with today's iftar time. */
export default function RamadanCard() {
  const [now, setNow] = useState(() => new Date(BUILT_AT));
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 60 * 60 * 1000);
    return () => clearInterval(id);
  }, []);
  const r = ramadan(now);

  return (
    <aside className="ramadan reveal" aria-label="Ramadan">
      <svg className="ramadan-moon" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M30 6 A26 26 0 1 0 46 54 A21 21 0 1 1 30 6Z" />
        <path d="M48 20 L50.2 25.8 L56 28 L50.2 30.2 L48 36 L45.8 30.2 L40 28 L45.8 25.8Z" />
      </svg>
      {r.during ? (
        <div>
          <p className="ramadan-big">Ramadan Mubarak</p>
          <p className="ramadan-sub">Day {r.day} of Ramadan {r.year} · iftar today at {formatTime(prayerTimes(now)[4].time)}</p>
        </div>
      ) : (
        <div>
          <p className="ramadan-big"><span className="ramadan-n">{r.daysUntil}</span> {r.daysUntil === 1 ? "day" : "days"} until Ramadan</p>
          <p className="ramadan-sub">1 Ramadan {r.year} is expected on {longDate.format(r.start)}. The moon sighting can move it by a day.</p>
        </div>
      )}
    </aside>
  );
}
