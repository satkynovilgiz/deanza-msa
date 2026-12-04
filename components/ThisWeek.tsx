"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { events, PRAYER_ROOM } from "@/lib/data";
import { useJumuahStatus } from "./Effects";
import { withLiveTag } from "./EventsBoard";
import { useNextPrayer } from "./PrayerTimes";

/** Three quick facts under the home hero: Jumu'ah, the next event and the next prayer. */
export default function ThisWeek() {
  const jumuah = useJumuahStatus();
  const prayer = useNextPrayer();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);

  const upcoming = events.map((e) => withLiveTag(e, now)).filter((e) => e.tag === "Upcoming");
  const next = upcoming.filter((e) => e.start).sort((a, b) => Date.parse(a.start!) - Date.parse(b.start!))[0] ?? upcoming[0];

  return (
    <div className="wrap this-week-wrap">
      <div className="this-week rise d5">
        <Link href="/events" className={`tw-cell ${jumuah?.live ? "is-live" : ""}`}>
          <span className="tw-label"><span className="status-dot" aria-hidden="true" />Jumu&apos;ah</span>
          <strong>{jumuah ? jumuah.short : "Fridays, 1:00 PM"}</strong>
          <span className="tw-sub">{PRAYER_ROOM.building}, {PRAYER_ROOM.room}</span>
        </Link>
        <Link href="/events" className="tw-cell">
          <span className="tw-label">Next event</span>
          <strong>{next ? next.title : "Follow @deanzamsa"}</strong>
          <span className="tw-sub">{next ? next.when : "New dates go up on Instagram"}</span>
        </Link>
        <a href="#prayer-times" className="tw-cell">
          <span className="tw-label">Next prayer</span>
          <strong>{prayer ? `${prayer.name} · ${prayer.time}` : "Prayer times"}</strong>
          <span className="tw-sub">{prayer ? `In ${prayer.until} · ${PRAYER_ROOM.building} ${PRAYER_ROOM.room}` : `${PRAYER_ROOM.building}, ${PRAYER_ROOM.room}`}</span>
        </a>
      </div>
    </div>
  );
}
