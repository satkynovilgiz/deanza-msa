import type { Metadata } from "next";
import Link from "next/link";
import { Officers, PageHeader } from "@/components/Sections";
import { INTERN_OPEN } from "@/lib/data";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the 2026–27 De Anza College MSA board.",
};

export default function Team() {
  return (
    <div data-accent="saffron" className="team-page">
      <PageHeader
        kicker="2026–27 board"
        title="Meet the officers"
        lede="The students who keep MSA running. Have an idea for an event? Any of us would love to hear it."
      />

      <section className="section">
        <div className="wrap">
          <Officers />
          {INTERN_OPEN && (
            <div className="intern reveal">
              <div>
                <p className="kicker">Applications open</p>
                <h3>Become an MSA intern</h3>
                <p>Help plan Muslim Heritage Month and our other events, work alongside the board, and see if an officer role is for you. Interns join the weekly MSA meetings.</p>
              </div>
              <Link href="/join#apply" className="btn">Apply to be an intern</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
