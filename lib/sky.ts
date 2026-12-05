// What the hero sky should look like right now, and today's Hijri date, both for Cupertino.
import { LOCATION, prayerTimes } from "./prayer.ts";

export type Sky = "night" | "dawn" | "day" | "sunset";
export const SKIES: Sky[] = ["night", "dawn", "day", "sunset"];

const MIN = 60000;

/**
 * Night before Fajr and after Isha, dawn from Fajr until half an hour after sunrise,
 * day until 45 minutes before Maghrib, then sunset until Isha.
 */
export function skyPhase(now: Date): Sky {
  const [fajr, sunrise, , , maghrib, isha] = prayerTimes(now).map((p) => p.time.getTime());
  const t = now.getTime();
  if (t < fajr || t >= isha) return "night";
  if (t < sunrise + 30 * MIN) return "dawn";
  if (t < maghrib - 45 * MIN) return "day";
  return "sunset";
}

const hijri = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { timeZone: LOCATION.tz, day: "numeric", month: "long", year: "numeric" });

/** Hijri date (Umm al-Qura), e.g. "25 Jumada II 1448". The Islamic day begins at Maghrib, so evenings show tomorrow's date. */
export function hijriDate(now: Date): string {
  const maghrib = prayerTimes(now)[4].time.getTime();
  const day = now.getTime() >= maghrib ? new Date(now.getTime() + 24 * 60 * MIN) : now;
  const p = Object.fromEntries(hijri.formatToParts(day).map((x) => [x.type, x.value]));
  return `${p.day} ${p.month} ${p.year}`;
}
