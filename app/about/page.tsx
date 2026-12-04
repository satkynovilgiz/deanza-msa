import type { Metadata } from "next";
import Link from "next/link";
import LogoHero from "@/components/LogoHero";
import PrayerTimes from "@/components/PrayerTimes";
import { Gallery, PageHeader, Pillars, PrayerRoom, SectionHead } from "@/components/Sections";
import { INSTAGRAM, PRAYER_ROOM } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "What the De Anza College MSA does, where to pray on campus, and what to expect at your first event.",
};

// Every answer here repeats something already stated elsewhere on the site.
const faq: { q: string; a: React.ReactNode }[] = [
  { q: "Do I have to be Muslim to join?", a: "No. MSA is open to students of every background. You don't have to be Muslim to belong here, and everyone is welcome to come and observe Jumu'ah." },
  { q: "Does it cost anything?", a: "No. There's no sign-up fee and no commitment. Come to one event and see how it feels." },
  { q: "Where can I pray on campus?", a: `In the ${PRAYER_ROOM.name}, ${PRAYER_ROOM.room} inside the ${PRAYER_ROOM.building}, ${PRAYER_ROOM.landmark}.` },
  { q: "When is Jumu'ah?", a: `${PRAYER_ROOM.jumuah}, in ${PRAYER_ROOM.building} ${PRAYER_ROOM.room}.` },
  { q: "How do I hear about events?", a: <>Exact times and rooms go up on Instagram first. Follow <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="text-link">@deanzamsa</a> and join the WhatsApp community from the <Link href="/join" className="text-link">Join page</Link>.</> },
];

export default function About() {
  return (
    <>
      <PageHeader
        kicker="About MSA"
        title="A student-run club for faith, friends and service"
        lede="MSA is De Anza's Muslim Student Association. We plan prayer, study circles, socials and service, and we welcome students of every background."
        art={<div className="arch-emblem"><LogoHero /></div>}
      />

      <section className="section">
        <div className="wrap">
          <SectionHead kicker="What we do" title="Three things we care about" />
          <Pillars />
        </div>
      </section>

      <section className="section" id="prayer-room">
        <div className="wrap">
          <SectionHead kicker="On campus" title="A quiet place to pray" text="Between classes, before an exam or for Jumu'ah on Friday." />
          <PrayerTimes />
          <PrayerRoom />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            kicker="Moments"
            title="What MSA feels like"
            text="Iftars, study nights, Friday prayer and everything in between. Tag @deanzamsa in your photos and we may feature them here."
          />
          <Gallery />
        </div>
      </section>

      <section className="section">
        <div className="wrap faq-grid">
          <div className="reveal">
            <p className="kicker">Questions</p>
            <h2 className="faq-title">Before your first event</h2>
          </div>
          <div className="faq reveal">
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
