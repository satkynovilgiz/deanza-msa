// Builds an .ics calendar file for an event, in Cupertino time, so "Add to calendar" works in
// Apple Calendar, Google Calendar and Outlook alike. Weekly events repeat every week.
import { LOCATION } from "./prayer.ts";

export type CalendarEvent = { title: string; start: string; end?: string; where: string; blurb: string; weekly?: boolean; url?: string };

/** Local wall-clock time in Cupertino as 20261204T130000. */
function local(iso: string) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: LOCATION.tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date(iso)).map((x) => [x.type, x.value])
  );
  return `${p.year}${p.month}${p.day}T${p.hour}${p.minute}${p.second}`;
}

const utc = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Folds lines longer than 75 characters, as the calendar format requires. */
const fold = (line: string) => line.match(/.{1,74}/g)!.join("\r\n ");

// Pacific time rules, so recurring events keep their local time across daylight saving changes.
const VTIMEZONE = [
  "BEGIN:VTIMEZONE", `TZID:${LOCATION.tz}`,
  "BEGIN:DAYLIGHT", "TZOFFSETFROM:-0800", "TZOFFSETTO:-0700", "TZNAME:PDT", "DTSTART:19700308T020000", "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU", "END:DAYLIGHT",
  "BEGIN:STANDARD", "TZOFFSETFROM:-0700", "TZOFFSETTO:-0800", "TZNAME:PST", "DTSTART:19701101T020000", "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU", "END:STANDARD",
  "END:VTIMEZONE",
];

export function icsFor(e: CalendarEvent, now = new Date()): string {
  const end = e.end ?? new Date(Date.parse(e.start) + 60 * 60000).toISOString();
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//De Anza MSA//Events//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    ...VTIMEZONE,
    "BEGIN:VEVENT",
    `UID:${slug(e.title)}-${local(e.start)}@deanzamsa`,
    `DTSTAMP:${utc(now)}`,
    `DTSTART;TZID=${LOCATION.tz}:${local(e.start)}`,
    `DTEND;TZID=${LOCATION.tz}:${local(end)}`,
    ...(e.weekly ? ["RRULE:FREQ=WEEKLY"] : []),
    `SUMMARY:${esc(`${e.title} · De Anza MSA`)}`,
    `LOCATION:${esc(e.where)}`,
    `DESCRIPTION:${esc(e.url ? `${e.blurb}\n\nUpdates: ${e.url}` : e.blurb)}`,
    "END:VEVENT", "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

export const icsFileName = (title: string) => `${slug(title)}.ics`;
