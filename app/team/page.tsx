import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { Officers, PageHeader } from "@/components/Sections";
import { INTERN_OPEN } from "@/lib/data";

export const metadata: Metadata = pageMeta("Team", "Meet the 2026–27 De Anza College MSA board.", "/team");

export default function Team() {
  return (
    <div data-accent="saffron" className="team-page">
      <PageHeader
        title="Meet the 2026–27 board"
        lede="The students who keep MSA going this year. Got an idea for an event? Tell any of us."
      />

      <section className="section">
        <div className="wrap">
          <Officers />
          {INTERN_OPEN && (
            <div className="intern reveal">
              <div>
                <h3>Become an MSA intern</h3>
                <p className="intern-open">Applications are open now.</p>
                <p>Help plan Muslim Heritage Month and our other events with the board, and find out if being an officer is for you. Interns come to the weekly MSA meetings.</p>
              </div>
              <Link href="/join#apply" className="btn">Apply to be an intern</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
