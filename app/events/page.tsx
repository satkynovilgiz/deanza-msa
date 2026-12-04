import type { Metadata } from "next";
import EventsBoard from "@/components/EventsBoard";
import { IftarScene } from "@/components/Illustrations";
import { PageHeader, PrayerRoom, SectionHead } from "@/components/Sections";
import { INSTAGRAM, WHATSAPP } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events",
  description: "Jumu'ah, halaqas, iftars and socials from the De Anza College MSA.",
};

export default function Events() {
  return (
    <>
      <PageHeader
        kicker="Events"
        title="What's happening at MSA"
        lede="Weekly prayer and study circles, Ramadan iftars and nights out with other MSAs. Exact times and rooms go up on Instagram first."
        art={<IftarScene />}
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
          <SectionHead kicker="Every Friday" title="Jumu'ah on campus" text="Friday congregational prayer and khutbah. Everyone is welcome to come and observe." />
          <PrayerRoom />
        </div>
      </section>
    </>
  );
}
