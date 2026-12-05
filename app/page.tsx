import Link from "next/link";
import PrayerTimes, { NextPrayerBadge } from "@/components/PrayerTimes";
import { Lantern } from "@/components/Ornaments";
import MosqueArch from "@/components/MosqueArch";
import HeroSky from "@/components/HeroSky";
import RamadanCard from "@/components/RamadanCard";
import EventsBoard from "@/components/EventsBoard";
import { Gallery, OfficerStrip, SectionHead } from "@/components/Sections";
import { INTERN_OPEN } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="hero" data-accent="emerald">
        <div className="hero-bg" aria-hidden="true"><div className="hero-pattern pattern" /></div>
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow rise d1"><span className="arabic bismillah" lang="ar">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span><span>Muslim Student Association · De Anza College</span></p>
            <h1 className="rise d3">A home on campus, for everyone</h1>
            <p className="hero-lede rise d4">
              Come pray, learn, eat and serve with De Anza&apos;s Muslim students and friends.
              You don&apos;t have to be Muslim to belong here.
            </p>
            <div className="hero-cta rise d5">
              <Link href="/events" className="btn btn-primary">See what&apos;s on</Link>
              {INTERN_OPEN
                ? <Link href="/join#apply" className="btn btn-ghost">Become an intern</Link>
                : <Link href="/about" className="btn btn-ghost">About MSA</Link>}
            </div>
            <div className="rise d5"><NextPrayerBadge /></div>
          </div>
          <div className="hero-art">
            <HeroSky><MosqueArch /></HeroSky>
          </div>
        </div>
        {/* Lanterns hang on long cords from the very top of the window, either side of the arch */}
        <div className="hero-lanterns" aria-hidden="true">
          <div className="wrap hero-grid">
            <div className="hl-pair">
              <Lantern len={150} />
              <Lantern len={250} delay={-2.3} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="wrap"><PrayerTimes /><RamadanCard /></div>
      </section>

      <section className="section" data-accent="rose">
        <div className="wrap">
          <SectionHead
            title="What's happening"
            text="Times and rooms get posted on Instagram first."
            link={{ href: "/events", label: "All events" }}
          />
          <EventsBoard preview />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            title="What MSA feels like"
            text="Iftars, study nights, Friday prayer and everything in between. Tag @deanzamsa in your photos and we might put them up here."
          />
          <Gallery />
        </div>
      </section>

      <section className="section" data-accent="saffron">
        <div className="wrap">
          <SectionHead
            center
            title="The people behind MSA"
            text="Got an idea for an event? Come find any of us."
            link={{ href: "/team", label: "Meet the team" }}
          />
          <OfficerStrip />
        </div>
      </section>

      <section className="section home-cta">
        <div className="wrap cta-line reveal">
          <p>New here? Come to one event. That&apos;s honestly all it takes.</p>
          <Link href="/join" className="btn btn-primary">How to join</Link>
        </div>
      </section>
    </>
  );
}
