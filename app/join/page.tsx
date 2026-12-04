import type { Metadata } from "next";
import InternForm from "@/components/InternForm";
import { JoinSteps, PageHeader, SectionHead } from "@/components/Sections";
import { DISCORD, INSTAGRAM, INTERN_OPEN, WHATSAPP } from "@/lib/data";

export const metadata: Metadata = {
  title: "Join us",
  description: "Join the De Anza College MSA: WhatsApp, Instagram, Discord and the intern application.",
};

const channels = [
  { name: "WhatsApp community", text: "The group chat. Announcements, reminders and the easiest way to say salaam.", href: WHATSAPP, cta: "Join on WhatsApp", accent: "emerald" },
  { name: "Instagram", text: "Exact times and rooms for every event go up here first.", href: INSTAGRAM, cta: "Follow @deanzamsa", accent: "rose" },
  { name: "Discord", text: "The shared Foothill–De Anza MSA server.", href: DISCORD, cta: "Open Discord", accent: "lapis" },
];

export default function Join() {
  return (
    <div data-accent="emerald">
      <PageHeader
        kicker="Join us"
        title="Come to one event. That's all it takes."
        lede="No sign-up fee, no commitment. Hop in the group chat, follow along on Instagram, or just walk in. Bring a friend."
      />

      <section className="section">
        <div className="wrap join-grid">
          <div className="reveal">
            <p className="kicker">Three steps</p>
            <h2 className="faq-title">How to get started</h2>
          </div>
          <div className="reveal"><JoinSteps /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead kicker="Stay in touch" title="Where MSA talks" />
          <div className="channels">
            {channels.map((c) => (
              <a key={c.name} href={c.href} target="_blank" rel="noreferrer" className="channel reveal" data-accent={c.accent}>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <span className="arrow-link">{c.cta} <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {INTERN_OPEN && (
        <section id="apply" className="section">
          <div className="wrap apply-grid">
            <div className="apply-intro reveal">
              <p className="kicker">Intern application</p>
              <h2>Help build MSA this year</h2>
              <p>We&apos;re looking for interns to help with Muslim Heritage Month and our other events. You&apos;ll work alongside the board, learn how events come together and see if an officer role is right for you.</p>
              <ul className="apply-perks">
                <li><b>01</b>Takes about 5 minutes</li>
                <li><b>02</b>A quick 15-minute chat with an officer after you apply</li>
                <li><b>03</b>Weekly MSA meetings are part of the role</li>
              </ul>
            </div>
            <div className="reveal"><InternForm /></div>
          </div>
        </section>
      )}
    </div>
  );
}
