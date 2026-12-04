import type { Metadata } from "next";
import Link from "next/link";
import { HalaqaScene } from "@/components/Illustrations";
import { Officers, PageHeader } from "@/components/Sections";
import { INTERN_OPEN } from "@/lib/data";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the 2026–27 De Anza College MSA board.",
};

export default function Team() {
  return (
    <>
      <PageHeader
        kicker="2026–27 board"
        title="Meet the officers"
        lede="The students who keep MSA running. Have an idea for an event? Any of us would love to hear it."
        art={<HalaqaScene />}
      />

      <section className="section band-dark">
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
    </>
  );
}
