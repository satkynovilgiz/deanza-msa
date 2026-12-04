import type { Metadata } from "next";
import EventsBoard from "@/components/EventsBoard";
import { PageHeader, PrayerRoom, SectionHead } from "@/components/Sections";
import { INSTAGRAM, WHATSAPP } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events",
  description: "Jumu'ah, halaqas, iftars and socials from the De Anza College MSA.",
};

export default function Events() {
  return (
    <div data-accent="rose">
      <PageHeader
        kicker="Events"
        title="What's happening at MSA"
        lede="Jumu'ah and halaqas every week, iftars in Ramadan, and game nights with other MSAs. We post exact times and rooms on Instagram first."
      >
        <div className="hero-cta">
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="btn btn-primary">Follow @deanzamsa</a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-ghost">WhatsApp community</a>
        </div>
      </PageHeader>

      <section className="section">
        <div className="wrap">
          <EventsBoard />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead kicker="Every Friday" title="Jumu'ah on campus" text="Friday prayer with a khutbah. Not Muslim? You're still welcome to come and watch." />
          <PrayerRoom />
        </div>
      </section>
    </div>
  );
}
