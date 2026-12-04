// Prayer-time checks. Run with `npm test` (Node 22.6+ strips the TypeScript types itself).
import { test } from "node:test";
import assert from "node:assert/strict";
import { formatTime, formatUntil, nextPrayer, prayerTimes } from "../lib/prayer.ts";

const at = (iso: string) => new Date(iso);
const times = (iso: string, asr: "standard" | "hanafi" = "standard") =>
  Object.fromEntries(prayerTimes(at(iso), asr).map((p) => [p.label, formatTime(p.time)]));

test("Thursday Dec 3 2026 in Cupertino matches the ISNA reference times", () => {
  assert.deepEqual(times("2026-12-03T09:00:00-08:00"), {
    Fajr: "5:49 AM", Sunrise: "7:06 AM", Dhuhr: "12:00 PM", Asr: "2:33 PM", Maghrib: "4:51 PM", Isha: "6:08 PM",
  });
});

test("Hanafi Asr is later than standard Asr", () => {
  assert.equal(times("2026-12-03T09:00:00-08:00", "hanafi").Asr, "3:12 PM");
});

test("On Fridays Dhuhr becomes Jumu'ah at 1:00 PM", () => {
  const fri = prayerTimes(at("2026-12-04T09:00:00-08:00"));
  const jumuah = fri[2];
  assert.equal(jumuah.name, "Dhuhr");
  assert.equal(jumuah.label, "Jumu'ah");
  assert.equal(jumuah.arabic, "الجمعة");
  assert.equal(formatTime(jumuah.time), "1:00 PM");
});

test("Next prayer skips Sunrise", () => {
  const n = nextPrayer(at("2026-12-03T06:00:00-08:00"));
  assert.equal(n.name, "Dhuhr");
});

test("Friday countdown targets Jumu'ah, not solar Dhuhr", () => {
  const n = nextPrayer(at("2026-12-04T12:30:00-08:00"));
  assert.equal(n.label, "Jumu'ah");
  assert.equal(formatTime(n.time), "1:00 PM");
});

test("After Isha the next prayer is tomorrow's Fajr", () => {
  const n = nextPrayer(at("2026-12-03T21:00:00-08:00"));
  assert.equal(n.name, "Fajr");
  assert.ok(n.time > at("2026-12-04T00:00:00-08:00"));
});

test("Times follow Pacific daylight saving time in summer", () => {
  const t = times("2026-06-21T09:00:00-07:00");
  assert.match(t.Dhuhr, /^1:\d\d PM$/);
  assert.match(t.Maghrib, /^8:\d\d PM$/);
});

test("formatUntil reads in hours and minutes", () => {
  assert.equal(formatUntil(45 * 60000), "45m");
  assert.equal(formatUntil(100 * 60000), "1h 40m");
  assert.equal(formatUntil(-5000), "0m");
});
