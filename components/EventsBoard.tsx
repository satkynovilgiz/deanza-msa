"use client";

import { useEffect, useMemo, useState } from "react";
import { events as allEvents, INSTAGRAM, type Event } from "@/lib/data";
import { icsFileName, icsFor } from "@/lib/ics";
import { EventIcon, Rosette } from "./Ornaments";

const BUILT_AT = Number(process.env.NEXT_PUBLIC_BUILT_AT) || null;

/** Each kind of event has a category in one of three related tones: emerald, sage or gold. */
const CATEGORY: Record<Event["icon"], { label: string; tone: "emerald" | "sage" | "gold" }> = {
  jumuah: { label: "Prayer", tone: "emerald" },
  halaqa: { label: "Learning", tone: "sage" },
  heritage: { label: "Learning", tone: "sage" },
  iftar: { label: "Ramadan", tone: "gold" },
  games: { label: "Social", tone: "gold" },
  bingo: { label: "Social", tone: "gold" },
};
const Pin = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 18s6-5.2 6-10a6 6 0 0 0-12 0c0 4.8 6 10 6 10Z" /><circle cx="10" cy="8" r="2.2" /></svg>;

/** Event with its tag recomputed from the clock: dated events flip to "Past" once they end. */
export const withLiveTag = (e: Event, now: number | null): Event =>
  now !== null && e.end && e.tag !== "Weekly" && Date.parse(e.end) < now ? { ...e, tag: "Past", featured: false } : e;

/** Downloads an .ics file for the event, which every calendar app can open. */
function addToCalendar(e: Event) {
  if (!e.start) return;
  const blob = new Blob([icsFor({ ...e, start: e.start, url: INSTAGRAM })], { type: "text/calendar;charset=utf-8" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: icsFileName(e.title) });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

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

/** Date badge, or "Date coming soon" for upcoming events without one. */
function DateBadge({ e }: { e: Event }) {
  if (e.tile) return <div className="ec-date" aria-hidden="true"><span>{e.tile[0]}</span><b>{e.tile[1]}</b></div>;
  return e.tag === "Past" ? null : <p className="ec-soon">Date coming soon</p>;
}

function Actions({ e }: { e: Event }) {
  return (
    <div className="ec-actions">
      {e.start && <button type="button" className="btn btn-primary btn-sm" onClick={() => addToCalendar(e)}>Add to calendar</button>}
      <a className="arrow-link" href={INSTAGRAM} target="_blank" rel="noreferrer">Details on Instagram <span aria-hidden="true">↗</span></a>
    </div>
  );
}

function EventCard({ e, size }: { e: Event; size: "large" | "medium" | "small" }) {
  const cat = CATEGORY[e.icon];
  return (
    <li className={`event-card is-${size}`} data-tone={cat.tone}>
      <DateBadge e={e} />
      <div className="ec-body">
        <p className="ec-cat"><EventIcon kind={e.icon} />{cat.label}</p>
        <h3>{e.title}</h3>
        {size !== "small" && <p className="ec-blurb">{e.blurb}</p>}
        <dl className="ec-meta">
          <div><dt className="sr-only">When</dt><dd>{e.when}</dd></div>
          <div><dt className="sr-only">Where</dt><dd><Pin />{e.where}</dd></div>
          {e.collab && e.collab.length > 1 && <div><dt className="sr-only">With</dt><dd className="ec-collab">With {e.collab.filter((c) => c !== "De Anza").join(", ")}</dd></div>}
        </dl>
        {size !== "small" && <Actions e={e} />}
      </div>
    </li>
  );
}

/** Home: up to three upcoming or weekly events as a clean list. */
function Preview({ list }: { list: Event[] }) {
  return (
    <ol className="event-list">
      {list.map((e) => (
        <li key={e.title} className="el-row" data-tone={CATEGORY[e.icon].tone}>
          <DateBadge e={e} />
          <div>
            <h3>{e.title}</h3>
            <p>{e.when} · {e.where}</p>
          </div>
          <span className="el-cat">{CATEGORY[e.icon].label}</span>
        </li>
      ))}
    </ol>
  );
}

/** `preview` is the short list for the home page; the full board splits coming up, every week and past. */
export default function EventsBoard({ preview = false }: { preview?: boolean }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // Until the clock starts in the browser, sort events by the build time so the static HTML matches.
  const tagTime = now ?? BUILT_AT;
  const list = useMemo(() => allEvents.map((e) => withLiveTag(e, tagTime)), [tagTime]);
  const spotlight = list.find((e) => e.featured && e.tag === "Upcoming" && e.start);
  const upcoming = list.filter((e) => e.tag === "Upcoming" && e !== spotlight);
  const weekly = list.filter((e) => e.tag === "Weekly");
  const past = list.filter((e) => e.tag === "Past");

  if (preview) return <Preview list={[...(spotlight ? [spotlight] : []), ...upcoming, ...weekly].slice(0, 3)} />;

  return (
    <div className="board">
      {spotlight && (
        <article className="spotlight reveal">
          <Rosette className="spot-rosette" />
          <div className="spot-body">
            <p className="spot-kicker">Next up · {spotlight.when}</p>
            <h2 className="spot-title">{spotlight.title}</h2>
            {spotlight.collab && (
              <ul className="collab" aria-label="Hosted together by">
                {spotlight.collab.map((c) => <li key={c}>{c}</li>)}
              </ul>
            )}
            <p className="spot-blurb">{spotlight.blurb}</p>
            <div className="spot-meta"><span><Pin />{spotlight.where}</span></div>
            <div className="spot-actions">
              <button type="button" className="btn btn-cream" onClick={() => addToCalendar(spotlight)}>Add to calendar</button>
              <a className="btn btn-line" href={INSTAGRAM} target="_blank" rel="noreferrer">Details on Instagram ↗</a>
            </div>
          </div>
          <div className="spot-count">
            <p>{now !== null && Date.parse(spotlight.start!) <= now ? "Right now" : "Starts in"}</p>
            <Countdown start={spotlight.start!} end={spotlight.end} now={now} />
          </div>
        </article>
      )}

      <section aria-labelledby="ev-upcoming">
        <h2 id="ev-upcoming" className="board-h">Coming up</h2>
        {upcoming.length
          ? <ol className="event-stack">{upcoming.map((e) => <EventCard key={e.title} e={e} size="large" />)}</ol>
          : <p className="ec-empty">Nothing dated yet. Follow @deanzamsa for what&apos;s next.</p>}
      </section>

      <section aria-labelledby="ev-weekly">
        <h2 id="ev-weekly" className="board-h">Every week</h2>
        <ol className="event-grid">{weekly.map((e) => <EventCard key={e.title} e={e} size="medium" />)}</ol>
      </section>

      {past.length > 0 && (
        <details className="past">
          <summary><h2 className="board-h">Past events</h2><span className="past-count">{past.length}</span></summary>
          <ol className="event-grid is-past">{past.map((e) => <EventCard key={e.title} e={e} size="small" />)}</ol>
        </details>
      )}
    </div>
  );
}
