import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import PrayerTimes from "@/components/PrayerTimes";
import { PageHeader, Pillars, PrayerRoom, SectionHead } from "@/components/Sections";
import { INSTAGRAM, PRAYER_ROOM } from "@/lib/data";

export const metadata: Metadata = pageMeta("About", "What the De Anza College MSA does, where to pray on campus, and what to expect at your first event.", "/about");

const faq: { q: string; a: React.ReactNode }[] = [
  { q: "Do I have to be Muslim?", a: "No. MSA is open to everyone, and you're welcome to come and watch Jumu'ah too." },
  { q: "Where's the prayer room?", a: `${PRAYER_ROOM.room}, the ${PRAYER_ROOM.name}, inside the ${PRAYER_ROOM.building}, ${PRAYER_ROOM.landmark}. It's a quiet space to pray between classes, and Jumu'ah is there ${PRAYER_ROOM.jumuah.replace("Every ", "every ")}.` },
  { q: "How do I join?", a: <>Just come to something. There&apos;s no sign-up fee and no commitment. The <Link href="/join" className="text-link">Join page</Link> has the WhatsApp community, our Instagram <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="text-link">@deanzamsa</a> and Discord.</> },
  { q: "Is there wudu space?", a: `Ask any officer at Jumu'ah or in the WhatsApp group and they'll show you where to make wudu near ${PRAYER_ROOM.room}.` },
];

export default function About() {
  return (
    <div data-accent="lapis">
      <PageHeader
        title="Muslim students at De Anza, and anyone who wants to join us"
        lede="We're De Anza's Muslim Student Association. We set up Friday prayer, halaqas, socials and volunteering, and you're welcome whatever your background."
      />

      <section className="section about-intro">
        <div className="wrap">
          <h2 className="statement reveal">
            Between classes, finals and long commutes, MSA is where we pray, eat and learn together.
            Muslim or not, you&apos;ll find a <span className="gold-word arabic" lang="ar">بيت</span> here, a home.
          </h2>
          <Pillars />
        </div>
      </section>

      <section className="section" id="prayer-room">
        <div className="wrap">
          <SectionHead title="A quiet place to pray" text="Between classes, before an exam or for Jumu'ah on Friday." />
          <PrayerTimes />
          <PrayerRoom />
        </div>
      </section>


      <section className="section">
        <div className="wrap faq-grid">
          <div className="reveal">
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
    </div>
  );
}
