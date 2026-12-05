import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import InternForm from "@/components/InternForm";
import { JoinSteps, PageHeader, SectionHead } from "@/components/Sections";
import { INTERN_FORM, INTERN_OPEN } from "@/lib/data";

export const metadata: Metadata = pageMeta("Join us", "Join the De Anza College MSA: WhatsApp, Instagram, Discord and the intern application.", "/join");

export default function Join() {
  return (
    <div data-accent="emerald">
      <PageHeader
        title="Come to one event. That's all it takes."
        lede="No sign-up fee, no commitment. Hop in the group chat, follow along on Instagram, or just walk in. Bring a friend."
      />

      <section className="section">
        <div className="wrap">
          <SectionHead title="How to get started" />
          <JoinSteps />
        </div>
      </section>

      {INTERN_OPEN && (
        <section id="apply" className="section">
          <div className="wrap apply-grid">
            <div className="apply-intro reveal">
              <h2>Help build MSA this year</h2>
              <p>We need interns to help with Muslim Heritage Month and our other events. You&apos;ll work with the board, see how events actually come together and figure out if you&apos;d want to be an officer.</p>
              <ul className="apply-perks">
                <li><b>01</b>Takes about 5 minutes</li>
                <li><b>02</b>A quick 15-minute chat with an officer after you apply</li>
                <li><b>03</b>Weekly MSA meetings are part of the role</li>
              </ul>
            </div>
            <div className="reveal">
              <InternForm />
              <p className="apply-alt">Prefer Google Forms? <a href={INTERN_FORM} target="_blank" rel="noreferrer" className="text-link">Apply there instead ↗</a></p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
