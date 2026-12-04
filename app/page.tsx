import Link from "next/link";
import ThisWeek from "@/components/ThisWeek";
import PrayerTimes, { NextPrayerBadge } from "@/components/PrayerTimes";
import { Lantern, Rosette } from "@/components/Ornaments";
import EventsBoard from "@/components/EventsBoard";
import { JoinCard, OfficerStrip, Pillars, SectionHead } from "@/components/Sections";
import { INTERN_OPEN } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="hero" data-accent="emerald">
        <div className="hero-bg" aria-hidden="true"><div className="hero-pattern pattern" /></div>
        <div className="wrap hero-grid">
          <div>
            <p className="arabic bismillah rise d1" lang="ar">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
            <p className="kicker rise d2">Muslim Student Association at De Anza College</p>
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
          <div className="hero-art" aria-hidden="true">
            <Rosette className="hero-star" />
            <div className="hero-lanterns">
              <Lantern len={56} />
              <Lantern len={120} delay={-2.3} />
              <Lantern len={30} delay={-4.1} />
            </div>
          </div>
        </div>
      </section>

      <ThisWeek />

      <section className="section section-tight">
        <div className="wrap"><PrayerTimes /></div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            kicker="What we're about"
            title="Faith, friends and showing up for each other"
            text="MSA is a student-run club at De Anza. We plan prayer, study circles, socials and service, and we welcome students of every background."
            link={{ href: "/about", label: "More about MSA" }}
          />
          <Pillars />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            kicker="Coming up"
            title="What's happening"
            text="Exact times and rooms go up on Instagram first."
            link={{ href: "/events", label: "All events" }}
          />
          <EventsBoard preview />
        </div>
      </section>

      <section className="section band-dark">
        <div className="wrap">
          <SectionHead
            kicker="2026–27 board"
            title="The people behind MSA"
            text="Have an idea for an event? Any of us would love to hear it."
            link={{ href: "/team", label: "Meet the team" }}
          />
          <OfficerStrip />
        </div>
      </section>

      <section className="section">
        <div className="wrap"><JoinCard /></div>
      </section>
    </>
  );
}
