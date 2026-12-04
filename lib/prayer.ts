// Daily prayer times for De Anza College, calculated in the browser (no outside service).
// Method: ISNA (Fajr and Isha at 15° below the horizon), the common choice in North America.
// Based on the standard formulas from praytimes.org.

export const LOCATION = { name: "Cupertino, CA", lat: 37.3195, lng: -122.0447, tz: "America/Los_Angeles" };
export const METHOD = { name: "ISNA", fajr: 15, isha: 15 };

export type AsrMethod = "standard" | "hanafi";
export type PrayerName = "Fajr" | "Sunrise" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";
export type Prayer = { name: PrayerName; label: string; arabic: string; time: Date };

/** MSA Jumu'ah starts at 1:00 PM on Fridays (see PRAYER_ROOM in lib/data.ts). It replaces Dhuhr that day. */
export const JUMUAH_START_MINUTES = 13 * 60;

const ARABIC: Record<PrayerName, string> = {
  Fajr: "الفجر", Sunrise: "الشروق", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء",
};

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const fix = (a: number, b: number) => ((a % b) + b) % b;

/** Sun declination and equation of time for a Julian date. */
function sun(jd: number) {
  const D = jd - 2451545.0;
  const g = fix(357.529 + 0.98560028 * D, 360);
  const q = fix(280.459 + 0.98564736 * D, 360);
  const L = fix(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g)), 360);
  const e = 23.439 - 0.00000036 * D;
  const ra = fix(deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15, 24);
  return { decl: deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L)))), eqt: q / 15 - ra };
}

/** Minutes since local midnight in Cupertino. */
function minutesOfDay(d: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: LOCATION.tz, hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(d).map((x) => [x.type, x.value])
  );
  return Number(p.hour) * 60 + Number(p.minute);
}

/** Today's year, month and day in Cupertino. */
export function localDay(now: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: LOCATION.tz, year: "numeric", month: "numeric", day: "numeric" })
      .formatToParts(now).map((x) => [x.type, x.value])
  );
  return { y: Number(p.year), m: Number(p.month), d: Number(p.day) };
}

/** Prayer times for one calendar day in Cupertino. `dayOffset` 1 gives tomorrow. */
export function prayerTimes(now: Date, asr: AsrMethod = "standard", dayOffset = 0): Prayer[] {
  const { y, m, d } = localDay(now);
  const midnightUtc = Date.UTC(y, m - 1, d + dayOffset);
  const jd = midnightUtc / 86400000 + 2440587.5;
  const { lat, lng } = LOCATION;

  // Hours (UTC, from midnight UTC of this date) when the sun is `angle` degrees below the horizon.
  const timeAt = (hoursUtc: number, angle: number, before: boolean) => {
    const s = sun(jd + hoursUtc / 24);
    const noon = 12 - s.eqt - lng / 15;
    const t = deg(Math.acos((-Math.sin(rad(angle)) - Math.sin(rad(s.decl)) * Math.sin(rad(lat))) /
      (Math.cos(rad(s.decl)) * Math.cos(rad(lat))))) / 15;
    return before ? noon - t : noon + t;
  };
  const asrAt = (hoursUtc: number) => {
    const s = sun(jd + hoursUtc / 24);
    const noon = 12 - s.eqt - lng / 15;
    const factor = asr === "hanafi" ? 2 : 1;
    const alt = deg(Math.atan(1 / (factor + Math.tan(rad(Math.abs(lat - s.decl))))));
    const t = deg(Math.acos((Math.sin(rad(alt)) - Math.sin(rad(s.decl)) * Math.sin(rad(lat))) /
      (Math.cos(rad(s.decl)) * Math.cos(rad(lat))))) / 15;
    return noon + t;
  };

  // First guess near the usual hour, then refine once with the sun's position at that time.
  const guess = (h: number) => h - lng / 15; // local solar hour -> UTC hour
  const refine = (f: (h: number) => number, h: number) => f(f(guess(h)));
  const s0 = sun(jd + guess(12) / 24);
  const zenith = 12 - s0.eqt - lng / 15;

  const hours: [PrayerName, number][] = [
    ["Fajr", refine((h) => timeAt(h, METHOD.fajr, true), 5)],
    ["Sunrise", refine((h) => timeAt(h, 0.833, true), 6)],
    ["Dhuhr", zenith + 1 / 60], // a minute after the sun's zenith
    ["Asr", refine(asrAt, 15)],
    ["Maghrib", refine((h) => timeAt(h, 0.833, false), 18)],
    ["Isha", refine((h) => timeAt(h, METHOD.isha, false), 19)],
  ];

  const list: Prayer[] = hours.map(([name, h]) => ({
    name,
    label: name,
    arabic: ARABIC[name],
    // Round up to the next minute so a listed time is never early.
    time: new Date(Math.ceil((midnightUtc + h * 3600000) / 60000) * 60000),
  }));

  const dhuhr = list[2];
  if (new Intl.DateTimeFormat("en-US", { timeZone: LOCATION.tz, weekday: "short" }).format(dhuhr.time) === "Fri") {
    dhuhr.label = "Jumu'ah";
    dhuhr.arabic = "الجمعة";
    dhuhr.time = new Date(dhuhr.time.getTime() + (JUMUAH_START_MINUTES - minutesOfDay(dhuhr.time)) * 60000);
  }
  return list;
}

/** The next prayer from `now` (skips Sunrise), rolling over to tomorrow's Fajr after Isha. */
export function nextPrayer(now: Date, asr: AsrMethod = "standard"): Prayer {
  const today = prayerTimes(now, asr).filter((p) => p.name !== "Sunrise");
  return today.find((p) => p.time > now) ?? prayerTimes(now, asr, 1)[0];
}

export const formatTime = (d: Date) =>
  new Intl.DateTimeFormat("en-US", { timeZone: LOCATION.tz, hour: "numeric", minute: "2-digit" }).format(d);

export function formatUntil(ms: number) {
  const mins = Math.max(0, Math.round(ms / 60000));
  const h = Math.floor(mins / 60);
  return h > 0 ? `${h}h ${mins % 60}m` : `${mins}m`;
}
