// Sections shared across pages. Content comes from lib/data.ts.
import Image from "next/image";
import Link from "next/link";
import { momentArt } from "./Moments";
import { Lantern, PillarIcon } from "./Ornaments";
import { officers, pillars, moments, PRAYER_ROOM, WHATSAPP, INSTAGRAM, DISCORD } from "@/lib/data";

/** Compact title block for inner pages: eyebrow, title, one-line intro, then a thin girih band in the page accent. */
export function PageHeader({ kicker, title, lede, children }: {
  kicker: string; title: string; lede: string; children?: React.ReactNode;
}) {
  return (
    <section className="page-head">
      <div className="wrap">
        <p className="kicker rise d1">{kicker}</p>
        <h1 className="rise d2">{title}</h1>
        <p className="page-lede rise d3">{lede}</p>
        {children && <div className="rise d4">{children}</div>}
      </div>
      <div className="pattern pattern-band" aria-hidden="true" />
    </section>
  );
}

/** Heading row used inside sections, with an optional link on the right. */
export function SectionHead({ kicker, title, text, link }: {
  kicker: string; title: string; text?: React.ReactNode; link?: { href: string; label: string };
}) {
  return (
    <div className="section-head reveal">
      <div>
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      <div className="section-aside">
        {text && <p>{text}</p>}
        {link && <Link href={link.href} className="arrow-link">{link.label} <span aria-hidden="true">→</span></Link>}
      </div>
    </div>
  );
}

const PILLAR_ACCENT = { faith: "emerald", community: "lapis", service: "rose" } as const;

export function Pillars() {
  return (
    <div className="pillars">
      {pillars.map((p) => (
        <article key={p.title} className="pillar reveal" data-accent={PILLAR_ACCENT[p.art]}>
          <div className="pillar-top">
            <div className="pillar-icon"><PillarIcon kind={p.art} /></div>
            <p className="arabic" lang="ar">{p.arabic}</p>
          </div>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </article>
      ))}
    </div>
  );
}

export function PrayerRoom() {
  return (
    <div className="prayer-room reveal">
      <div className="prayer-art" aria-hidden="true">
        <svg viewBox="0 0 120 140">
          <path d="M14 136 V58 A46 46 0 0 1 106 58 V136Z" fill="var(--accent)" />
          <path d="M30 136 V64 A30 30 0 0 1 90 64 V136Z" fill="var(--raised)" />
          <g transform="translate(60 78) scale(.3)"><g fill="none" stroke="var(--brass)" strokeWidth="8"><rect x="-28" y="-28" width="56" height="56" /><rect x="-28" y="-28" width="56" height="56" transform="rotate(45)" /></g></g>
          <rect x="40" y="112" width="40" height="24" rx="3" fill="var(--brass)" />
          <path d="M40 118 H80 M40 130 H80" stroke="var(--surface)" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      </div>
      <div className="prayer-info">
        <p className="kicker">Prayer room</p>
        <h3>{PRAYER_ROOM.room} <span>· {PRAYER_ROOM.name}</span></h3>
        <p>Inside the {PRAYER_ROOM.building}, {PRAYER_ROOM.landmark}. A quiet space on campus to pray between classes.</p>
      </div>
      <div className="prayer-jumuah">
        <span>Jumu&apos;ah</span>
        <strong>{PRAYER_ROOM.jumuah}</strong>
        <em>{PRAYER_ROOM.building}, {PRAYER_ROOM.room}</em>
      </div>
    </div>
  );
}

export function Gallery() {
  return (
    <div className="gallery">
      {moments.map((m) => {
        const Scene = momentArt[m.scene];
        return (
          <figure key={m.title} className="shot reveal">
            <div className="shot-media">
              {m.photo
                ? <Image src={m.photo} alt={m.caption} fill sizes="(max-width: 760px) 50vw, 66vw" />
                : <Scene />}
            </div>
            <figcaption>
              <strong>{m.title}</strong>
              <span>{m.caption}</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

function Avatar({ o, sizes }: { o: (typeof officers)[number]; sizes: string }) {
  return (
    <div className={`avatar ${o.defaultPhoto ? "default-pfp" : ""}`}>
      {o.photo
        ? <Image src={o.photo} alt={`${o.name}, ${o.role}`} fill sizes={sizes} style={{ objectPosition: o.photoPos ?? "50% 30%" }} />
        : <svg viewBox="0 0 100 125" role="img" aria-label={`${o.name}, ${o.role}`}><circle cx="50" cy="56" r="18" /><path d="M14 125 Q14 86 50 86 Q86 86 86 125Z" /></svg>}
    </div>
  );
}

/** Full officer cards for the Team page. */
export function Officers() {
  return (
    <div className="officers">
      {officers.map((o) => (
        <article key={o.role} className="officer reveal">
          <Avatar o={o} sizes="(max-width: 760px) 45vw, 260px" />
          <p className="role">{o.role}</p>
          <h3>{o.name}</h3>
          {o.major && <p className="major">{o.major}</p>}
          <p className="blurb">{o.blurb}</p>
          {o.surah && (
            <p className="surah">
              <span className="surah-label">Favorite surah</span>
              <span className="surah-name">{o.surah.en} <span className="arabic" lang="ar">{o.surah.ar}</span></span>
            </p>
          )}
        </article>
      ))}
    </div>
  );
}

/** A row of small arched portraits for the home page. */
export function OfficerStrip() {
  return (
    <ul className="officer-strip reveal">
      {officers.map((o) => (
        <li key={o.role}>
          <Link href="/team">
            <Avatar o={o} sizes="160px" />
            <strong>{o.name}</strong>
            <span>{o.role}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The closing "come to one event" card. */
export function JoinCard() {
  return (
    <div className="join reveal">
      <div className="join-art pattern" aria-hidden="true" />
      <div className="join-lanterns" aria-hidden="true">
        <Lantern len={24} delay={-1.2} />
        <Lantern len={40} delay={-3.4} />
      </div>
      <div>
        <h2>Come to one event. <span>That&apos;s all it takes.</span></h2>
        <p>No sign-up fee, no commitment. Hop in the group chat, follow along on Instagram, or just walk in. Bring a friend.</p>
        <div className="hero-cta">
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-primary">WhatsApp community</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="btn btn-ghost">Instagram</a>
          <a href={DISCORD} target="_blank" rel="noreferrer" className="btn btn-ghost">Discord</a>
        </div>
      </div>
      <JoinSteps />
    </div>
  );
}

export function JoinSteps() {
  return (
    <ol className="join-list">
      <li><b>1</b>Join the WhatsApp community and follow @deanzamsa</li>
      <li><b>2</b>Show up to Jumu&apos;ah, a halaqa or a social</li>
      <li><b>3</b>Say salaam to an officer and get involved</li>
    </ol>
  );
}
