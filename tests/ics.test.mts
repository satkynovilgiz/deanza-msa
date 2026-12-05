import { test } from "node:test";
import assert from "node:assert/strict";
import { icsFor, icsFileName } from "../lib/ics.ts";

const now = new Date("2026-12-05T20:00:00Z");

test("one-off event in Cupertino time", () => {
  const ics = icsFor({ title: "Game Night", start: "2026-11-19T16:00:00-08:00", end: "2026-11-19T18:00:00-08:00", where: "Location TBA, check Instagram", blurb: "Board games; snacks" }, now);
  assert.match(ics, /DTSTART;TZID=America\/Los_Angeles:20261119T160000\r\n/);
  assert.match(ics, /DTEND;TZID=America\/Los_Angeles:20261119T180000\r\n/);
  assert.match(ics, /LOCATION:Location TBA\\, check Instagram\r\n/);
  assert.match(ics, /DESCRIPTION:Board games\; snacks\r\n/);
  assert.doesNotMatch(ics, /RRULE:FREQ=WEEKLY/);
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n") && ics.endsWith("END:VCALENDAR\r\n"));
});

test("weekly Jumu'ah repeats and keeps 1:00 PM local time", () => {
  const ics = icsFor({ title: "Jumu'ah Prayer", start: "2026-12-04T13:00:00-08:00", end: "2026-12-04T14:30:00-08:00", where: "Campus Center, Room 223", blurb: "Friday prayer", weekly: true }, now);
  assert.match(ics, /RRULE:FREQ=WEEKLY\r\n/);
  assert.match(ics, /DTSTART;TZID=America\/Los_Angeles:20261204T130000/);
  assert.match(ics, /BEGIN:VTIMEZONE/);
});

test("long lines are folded and file names are tidy", () => {
  const ics = icsFor({ title: "X", start: "2026-12-04T13:00:00-08:00", where: "Y", blurb: "a".repeat(200) }, now);
  for (const line of ics.split("\r\n")) assert.ok(line.length <= 75, line);
  assert.equal(icsFileName("Jumu'ah Prayer"), "jumu-ah-prayer.ics");
});
