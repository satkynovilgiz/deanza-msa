// All site content lives here so officers can update it without touching the layout.

export const INSTAGRAM = "https://www.instagram.com/deanzamsa";
// Prayer room shown in the Events section.
export const PRAYER_ROOM = {
  room: "Room 223",
  name: "Meditation Room",
  building: "Campus Center",
  landmark: "near Conference Rooms A & B",
  jumuah: "Every Friday · 1:00–2:30 PM",
};

export const WHATSAPP = "https://chat.whatsapp.com/HEqpLpMg5U7CRYatuVrDFF";
export const DISCORD = "https://discord.com/invite/2weyCZKHZT"; // shared Foothill–De Anza (FHDA) MSA server

// Intern application. Set INTERN_OPEN to false to hide the section when applications close.
export const INTERN_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdP9euvjz7ovwf4HqdUZiMnWqIlLjIIVJbScNk1spUzFCGY3g/viewform";
export const INTERN_OPEN = true;

export type Officer = {
  name: string;
  role: string;
  blurb: string;
  major?: string;
  surah?: { en: string; ar: string }; // favorite surah
  photo?: string | null; // e.g. "/officers/web/nabiha.webp"; null = no photo, show the pattern artwork
  photoPos?: string; // CSS object-position to keep the face in frame
  /** Set to false to hide a photo by choice; the card then shows the sage-and-gold pattern artwork. */
  showPhoto?: boolean;
  placeholder?: boolean; // true = still needs a real name/photo
  /** Optional one-liner shown on hover on the Team page, e.g. "the best chai spots near campus". Empty = hidden. */
  askMe?: string;
};

export const officers: Officer[] = [
  {
    name: "Nabiha Shahid",
    role: "President",
    major: "Computer Science",
    surah: { en: "Al-Baqarah", ar: "البقرة" },
    photo: "/officers/web/nabiha.webp",
    photoPos: "50% 30%",
    blurb: "Leads the board, sets the plan for the year and works with our partners on campus.",
    askMe: "",
  },
  {
    name: "Azlan Shafquat",
    role: "Internal VP",
    major: "Electrical Engineering",
    surah: { en: "Ar-Rahman", ar: "الرحمن" },
    photo: "/officers/web/azlan.webp",
    photoPos: "85% 75%",
    blurb: "Backs up the president and runs our board meetings and planning.",
    askMe: "",
  },
  {
    name: "Manahil",
    role: "External VP",
    major: "Mechanical Engineering",
    surah: { en: "Alam Nashrah", ar: "الشرح" },
    photo: "/officers/web/manahil.webp",
    photoPos: "50% 30%",
    blurb: "Our link off campus, from other MSAs to community partners. Sets up our joint events.",
    askMe: "",
  },
  {
    name: "Ilgiz Satkynov",
    role: "Secretary",
    major: "Math / Computer Science",
    surah: { en: "Al-Kahf", ar: "الكهف" },
    photo: "/officers/web/ilgiz.webp",
    photoPos: "50% 40%",
    blurb: "Keeps minutes, manages the member list and sends out weekly updates.",
    askMe: "",
  },
  {
    name: "Maryam Abdurahimova",
    role: "Events Coordinator",
    major: "Cognitive Science",
    surah: { en: "Ad-Duha", ar: "الضحى" },
    photo: "/officers/web/maryam.webp",
    photoPos: "50% 25%",
    blurb: "Plans halaqas, socials, iftars and joint events with other MSAs.",
    askMe: "",
  },
  {
    name: "Zaid",
    role: "ICC Rep",
    major: "Business",
    surah: { en: "Al-Fatihah", ar: "الفاتحة" },
    photo: null, // prefers not to share a photo
    blurb: "Speaks for MSA at De Anza's Inter-Club Council and keeps us in touch with other clubs.",
    askMe: "",
  },
  {
    name: "Salehah",
    role: "Historian",
    major: "Biology",
    surah: { en: "Ar-Rahman", ar: "الرحمن" },
    photo: "/officers/web/salehah.webp",
    photoPos: "50% 30%",
    blurb: "Takes photos at our events and keeps a record of MSA's year.",
    askMe: "",
  },
];

export type Event = {
  title: string;
  when: string;
  where: string;
  /** Weekly events stay "Weekly". Dated events become "Past" automatically once `end` has passed. */
  tag: "Weekly" | "Upcoming" | "Past";
  icon: "jumuah" | "halaqa" | "iftar" | "heritage" | "bingo" | "games";
  /** Date badge, e.g. ["Nov", "19"] or ["Every", "Fri"]. Leave it out when the date isn't known yet. */
  tile?: [string, string];
  /** Repeats every week from `start` (used for the calendar file). */
  weekly?: boolean;
  /** Exact times (ISO with Pacific offset) power the countdown, "Add to calendar" and auto-Past. */
  start?: string;
  end?: string;
  /** Spotlight this event at the top while it's upcoming. */
  featured?: boolean;
  /** Partner MSAs shown as badges. */
  collab?: string[];
  blurb: string;
};

export const events: Event[] = [
  {
    title: "Game Night",
    icon: "games",
    tile: ["Nov", "19"],
    when: "Thursday, Nov 19 · 4:00–6:00 PM",
    where: "Location TBA · check Instagram",
    start: "2026-11-19T16:00:00-08:00",
    end: "2026-11-19T18:00:00-08:00",
    tag: "Upcoming",
    featured: true,
    collab: ["De Anza", "Evergreen Valley", "Foothill", "Mission"],
    blurb: "Board games, card games and snacks with the MSAs from Evergreen Valley College, Foothill and Mission College. Bring a friend.",
  },
  {
    title: "Jumu'ah Prayer",
    icon: "jumuah",
    tile: ["Every", "Fri"],
    when: "Fridays · 1:00–2:30 PM",
    where: "Campus Center, Room 223",
    start: "2026-12-04T13:00:00-08:00",
    end: "2026-12-04T14:30:00-08:00",
    weekly: true,
    tag: "Weekly",
    blurb: "Friday prayer and khutbah on campus. Anyone can come and watch.",
  },
  {
    title: "Weekly Halaqa",
    icon: "halaqa",
    when: "Day & time TBA",
    where: "Location TBA",
    tag: "Weekly",
    blurb: "A chill study circle. Someone shares a short reflection, we talk it through, then snacks.",
  },
  {
    title: "Ramadan Iftars",
    icon: "iftar",
    tile: ["Feb–Mar", "2027"],
    when: "Ramadan 1448 · Feb–Mar 2027",
    where: "De Anza campus",
    tag: "Upcoming",
    blurb: "Break the fast with us. Come whether you're fasting or just curious.",
  },
  {
    title: "Muslim Heritage Month",
    icon: "heritage",
    when: "Spring quarter",
    where: "De Anza campus",
    tag: "Past",
    blurb: "We put this on with the Office of Equity and De Anza Student Government to celebrate Muslim history and culture.",
  },
  {
    title: "Islamic Bingo Night",
    icon: "bingo",
    tile: ["Apr", "26"],
    when: "April 26, 2024",
    where: "West Valley Muslim Association, Saratoga",
    tag: "Past",
    collab: ["De Anza", "Foothill"],
    blurb: "Bingo, prizes and a lot of laughs with Foothill MSA.",
  },
];

export const pillars: { title: string; arabic: string; art: "faith" | "community" | "service"; text: string }[] = [
  {
    title: "Faith",
    art: "faith",
    arabic: "إيمان",
    text: "A place to pray and keep learning, with Jumu'ah, halaqas and short reminders all quarter.",
  },
  {
    title: "Community",
    art: "community",
    arabic: "أخوة",
    text: "Find your people between classes, at socials, study nights and iftars.",
  },
  {
    title: "Service",
    art: "service",
    arabic: "خدمة",
    text: "Give back to Cupertino and the South Bay through donation drives and volunteering.",
  },
];

// "Moments" gallery on the home page. Photos live in public/moments/ (see the README there).
// To swap one, drop a new image in that folder, point `photo` at it and set its real width and height.
export type Moment = {
  title: string;
  caption: string;
  photo: string;
  width: number;
  height: number;
};

export const moments: Moment[] = [
  { title: "Nights on campus", caption: "Staying late and talking about everything", photo: "/moments/nights.webp", width: 1200, height: 1500 },
  { title: "Ramadan iftars", caption: "Breaking our fast together at Maghrib", photo: "/moments/iftar.webp", width: 1200, height: 1200 },
  { title: "Halaqa circles", caption: "Chai and honest questions", photo: "/moments/halaqa.webp", width: 1200, height: 1600 },
  { title: "Jumu'ah", caption: "Friday prayer, shoulder to shoulder", photo: "/moments/jumuah.webp", width: 1200, height: 900 },
  { title: "Study nights", caption: "Finals season is better with friends", photo: "/moments/study-nights.webp", width: 1200, height: 1500 },
  { title: "Service drives", caption: "Packing boxes for families in the South Bay", photo: "/moments/service-drive.webp", width: 1200, height: 800 },
];
