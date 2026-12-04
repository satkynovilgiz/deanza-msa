"use client";

import { useEffect, useMemo, useState } from "react";
import { events as allEvents, INSTAGRAM, type Event } from "@/lib/data";
import { EventIcon, Rosette } from "./Ornaments";

const BUILT_AT = Number(process.env.NEXT_PUBLIC_BUILT_AT) || null;

type Filter = "All" | "Weekly" | "Upcoming" | "Past";
const FILTERS: Filter[] = ["All", "Weekly", "Upcoming", "Past"];

/** Each kind of event has a category and a jewel tone, shown as the card's top border. */
const CATEGORY: Record<Event["icon"], { label: string; accent: string }> = {
  jumuah: { label: "Prayer", accent: "emerald" },
  halaqa: { label: "Learning", accent: "lapis" },
  heritage: { label: "Learning", accent: "lapis" },
  iftar: { label: "Ramadan", accent: "saffron" },
  games: { label: "Social", accent: "rose" },
  bingo: { label: "Social", accent: "rose" },
};
const Pin = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 18s6-5.2 6-10a6 6 0 0 0-12 0c0 4.8 6 10 6 10Z" /><circle cx="10" cy="8" r="2.2" /></svg>;

/** Event with its tag recomputed from the clock: dated events flip to "Past" once they end. */
export const withLiveTag = (e: Event, now: number | null): Event =>
  now !== null && e.end && e.tag !== "Weekly" && Date.parse(e.end) < now ? { ...e, tag: "Past", featured: false } : e;

const gcalLink = (e: Event) => {
  if (!e.start || !e.end) return null;
  const fmt = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `${e.title} · De Anza MSA`,
    dates: `${fmt(e.start)}/${fmt(e.end)}`,
    details: `${e.blurb}\n\nUpdates: ${INSTAGRAM}`,
    location: e.where,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
};

function Countdown({ start, end, now }: { start: string; end?: string; now: number | null }) {
  if (now === null) return <div className="cd" aria-hidden="true">{["Days", "Hours", "Min", "Sec"].map((l) => <div key={l} className="cd-tile"><b>--</b><span>{l}</span></div>)}</div>;
  const s = Date.parse(start), e = end ? Date.parse(end) : s;
  if (now >= s && now < e) return <div className="cd-live"><span className="status-dot" aria-hidden="true" />Happening now</div>;
  const left = Math.max(0, s - now);
  const parts: [number, string][] = [
    [Math.floor(left / 86400000), "Days"],
    [Math.floor(left / 3600000) % 24, "Hours"],
    [Math.floor(left / 60000) % 60, "Min"],
    [Math.floor(left / 1000) % 60, "Sec"],
  ];
  return (
    <div className="cd" role="timer" aria-label={`Starts in ${parts[0][0]} days ${parts[1][0]} hours`}>
      {parts.map(([v, l]) => (
        <div key={l} className="cd-tile">
          <b key={v}>{String(v).padStart(2, "0")}</b>
          <span>{l}</span>
        </div>
      ))}
    </div>
  );
}

/** Game pieces drawn behind the spotlight card. */

/** `preview` shows only what is coming up (no filter tabs, at most three items) for the home page. */
export default function EventsBoard({ preview = false }: { preview?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>("All");

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // Until the clock starts in the browser, sort events by the build time so the static HTML matches.
  const tagTime = now ?? BUILT_AT;
  const list = useMemo(() => allEvents.map((e) => withLiveTag(e, tagTime)), [tagTime]);
  const spotlight = list.find((e) => e.featured && e.tag === "Upcoming" && e.start);
  const counts = useMemo(() => {
    const c: Record<Filter, number> = { All: list.length, Weekly: 0, Upcoming: 0, Past: 0 };
    list.forEach((e) => c[e.tag]++);
    return c;
  }, [list]);
  const order: Record<Event["tag"], number> = { Upcoming: 0, Weekly: 1, Past: 2 };
  const shown = list
    .filter((e) => (preview ? e.tag !== "Past" && e !== spotlight : filter === "All" || e.tag === filter))
    .sort((a, b) => order[a.tag] - order[b.tag])
    .slice(0, preview ? 3 : undefined);

  const gcal = spotlight ? gcalLink(spotlight) : null;

  return (
    <div className="board">
      {spotlight && (
        <article className="spotlight reveal">
          <Rosette className="spot-rosette" />
          <div className="spot-body">
            <p className="spot-kicker">Next up · {spotlight.when}</p>
            <h3 className="spot-title">{spotlight.title}</h3>
            {spotlight.collab && (
              <ul className="collab" aria-label="Hosted together by">
                {spotlight.collab.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            )}
            <p className="spot-blurb">{spotlight.blurb}</p>
            <div className="spot-meta">
              <span><Pin />{spotlight.where}</span>
            </div>
            <div className="spot-actions">
              {gcal && <a className="btn btn-cream" href={gcal} target="_blank" rel="noreferrer">Add to Google Calendar</a>}
              <a className="btn btn-line" href={INSTAGRAM} target="_blank" rel="noreferrer">Details on Instagram ↗</a>
            </div>
          </div>
          <div className="spot-count">
            <p>{now !== null && Date.parse(spotlight.start!) <= now ? "Right now" : "Starts in"}</p>
            <Countdown start={spotlight.start!} end={spotlight.end} now={now} />
          </div>
        </article>
      )}

      {!preview && <div className="board-bar">
        <div className="tabs" role="tablist" aria-label="Filter events">
          {FILTERS.map((f) => (
            <button key={f} type="button" role="tab" data-f={f} aria-selected={filter === f} className={filter === f ? "is-active" : ""} onClick={() => setFilter(f)}>
              {f}<span className="count">{counts[f]}</span>
            </button>
          ))}
        </div>
      </div>}

      <ol className={`event-grid ${preview ? "is-preview" : ""}`} key={filter}>
        {shown.map((e, i) => {
          const cat = CATEGORY[e.icon];
          return (
            <li key={e.title} className={`event-card tone-${e.tag}`} data-accent={cat.accent} style={{ "--i": i } as React.CSSProperties}>
              <div className="ec-top">
                <div className="ec-date" aria-hidden="true"><span>{e.tile[0]}</span><b>{e.tile[1]}</b></div>
                <div className="ec-tags">
                  <span className="ec-cat"><EventIcon kind={e.icon} />{cat.label}</span>
                  <span className={`tag tag-${e.tag}`}>{e.tag}</span>
                </div>
              </div>
              <h3>{e.title}</h3>
              <p className="ec-blurb">{e.blurb}</p>
              <dl className="ec-meta">
                <div><dt className="sr-only">When</dt><dd>{e.when}</dd></div>
                <div><dt className="sr-only">Where</dt><dd><Pin />{e.where}</dd></div>
                {e.collab && e.collab.length > 1 && <div><dt className="sr-only">With</dt><dd className="ec-collab">With {e.collab.filter((c) => c !== "De Anza").join(", ")}</dd></div>}
              </dl>
            </li>
          );
        })}
        {shown.length === 0 && <li className="ec-empty">Nothing here yet. Follow @deanzamsa for what&apos;s next.</li>}
      </ol>
    </div>
  );
}
