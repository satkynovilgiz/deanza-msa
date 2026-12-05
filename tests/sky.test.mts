import { test } from "node:test";
import assert from "node:assert/strict";
import { hijriDate, skyPhase } from "../lib/sky.ts";
import { prayerTimes } from "../lib/prayer.ts";

const at = (iso: string) => new Date(iso);
const day = at("2026-12-05T12:00:00-08:00");
const t = Object.fromEntries(prayerTimes(day).map((p) => [p.name, p.time.getTime()]));
const plus = (ms: number, min: number) => new Date(ms + min * 60000);

test("night before Fajr and after Isha", () => {
  assert.equal(skyPhase(plus(t.Fajr, -1)), "night");
  assert.equal(skyPhase(plus(t.Isha, 1)), "night");
});

test("dawn from Fajr until half an hour after sunrise", () => {
  assert.equal(skyPhase(plus(t.Fajr, 1)), "dawn");
  assert.equal(skyPhase(plus(t.Sunrise, 20)), "dawn");
  assert.equal(skyPhase(plus(t.Sunrise, 40)), "day");
});

test("day through Dhuhr and Asr, sunset from shortly before Maghrib until Isha", () => {
  assert.equal(skyPhase(plus(t.Dhuhr, 0)), "day");
  assert.equal(skyPhase(plus(t.Asr, 10)), "day");
  assert.equal(skyPhase(plus(t.Maghrib, -30)), "sunset");
  assert.equal(skyPhase(plus(t.Isha, -1)), "sunset");
});

test("Hijri date, rolling over at Maghrib", () => {
  assert.equal(hijriDate(day), "25 Jumada II 1448");
  assert.equal(hijriDate(plus(t.Maghrib, -1)), "25 Jumada II 1448");
  assert.equal(hijriDate(plus(t.Maghrib, 1)), "26 Jumada II 1448");
});

test("first of Ramadan 1448 falls on 8 February 2027", () => {
  assert.equal(hijriDate(at("2027-02-08T12:00:00-08:00")), "1 Ramadan 1448");
});

test("Ramadan countdown and Ramadan days", async () => {
  const { ramadan } = await import("../lib/sky.ts");
  const before = ramadan(at("2026-12-05T12:00:00-08:00"));
  assert.equal(before.during, false);
  if (!before.during) { assert.equal(before.daysUntil, 65); assert.equal(before.year, "1448"); }
  assert.deepEqual(ramadan(at("2027-02-07T12:00:00-08:00")), { during: false, daysUntil: 1, start: at("2027-02-08T12:00:00-08:00"), year: "1448" });
  assert.deepEqual(ramadan(at("2027-02-19T09:00:00-08:00")), { during: true, day: 12, year: "1448" });
});
