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
      <div className="prayer-art arch" aria-hidden="true">
        <svg viewBox="0 0 88 104">
          <path d="M14 104 V48 a30 30 0 0 1 60 0 V104" fill="none" stroke="var(--saffron)" strokeWidth="1.5" />
          <g transform="translate(44 54)" fill="none" stroke="var(--saffron)" strokeWidth="1.6">
            <rect x="-11" y="-11" width="22" height="22" /><rect x="-11" y="-11" width="22" height="22" transform="rotate(45)" />
          </g>
          <circle cx="44" cy="54" r="3" fill="var(--saffron)" />
          <path d="M26 104 V92 h36 V104" fill="var(--rose)" opacity=".85" />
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

type Officer = (typeof officers)[number];

/** The photo to show, or null when the officer has none or has chosen not to show one. */
export const photoOf = (o: Officer) => (o.showPhoto === false ? null : o.photo ?? null);

/** Designed artwork for officers without a photo: sage ground, gold star lattice, a crescent and star. */
function PatternArt({ o }: { o: Officer }) {
  return (
    <div className="pattern-art" role="img" aria-label={`${o.name}, ${o.role}`}>
      <span className="pa-lattice pattern" aria-hidden="true" />
      <span className="pa-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" className="pa-crescent">
          <path d="M30 8 A24 24 0 1 0 44 52 A19 19 0 1 1 30 8Z" fill="currentColor" />
          <path d="M46 24 L48.2 29.8 L54 32 L48.2 34.2 L46 40 L43.8 34.2 L38 32 L43.8 29.8Z" fill="currentColor" />
        </svg>
      </span>
    </div>
  );
}

/** Round portrait for the home strip, or the pattern artwork when there is no photo. */
function Avatar({ o, sizes }: { o: Officer; sizes: string }) {
  const photo = photoOf(o);
  if (!photo) {
    return <div className="avatar is-art"><PatternArt o={o} /></div>;
  }
  return (
    <div className="avatar">
      <Image src={photo} alt={`${o.name}, ${o.role}`} fill sizes={sizes} style={{ objectPosition: o.photoPos ?? "50% 30%" }} />
    </div>
  );
}


/** Tall mihrab-arch portrait with a double champagne frame and a soft film treatment. */
function ArchPortrait({ o, sizes }: { o: Officer; sizes: string }) {
  const photo = photoOf(o);
  return (
    <div className="arch-frame">
      <div className={`arch-photo ${photo ? "" : "is-empty"}`} tabIndex={o.askMe ? 0 : undefined}>
        {photo
          ? <Image src={photo} alt={`${o.name}, ${o.role}`} fill sizes={sizes} style={{ objectPosition: o.photoPos ?? "50% 30%" }} />
          : <PatternArt o={o} />}
        {o.askMe && <p className="ask-me"><span>Ask me about</span> {o.askMe}</p>}
      </div>
    </div>
  );
}

function SurahPill({ o }: { o: Officer }) {
  if (!o.surah) return null;
  return (
    <p className="surah-pill">
      <span>Favorite surah</span><span aria-hidden="true">·</span>
      <span className="arabic" lang="ar">{o.surah.ar}</span> {o.surah.en}
    </p>
  );
}

/** Team page: every officer gets the same card in one even grid. */
export function Officers() {
  return (
    <>
    <h2 className="sr-only">Officers</h2>
    <div className="officers">
      {officers.map((o) => (
        <article key={o.role} className="officer reveal">
          <ArchPortrait o={o} sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 260px" />
          <p className="role">{o.role}</p>
          <h3>{o.name}</h3>
          {o.major && <p className="major">{o.major}</p>}
          <p className="blurb">{o.blurb}</p>
          <SurahPill o={o} />
        </article>
      ))}
    </div>
    </>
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
