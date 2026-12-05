// Sections shared across pages. Content comes from lib/data.ts.
import Image from "next/image";
import Link from "next/link";
import { officers, pillars, moments, PRAYER_ROOM, WHATSAPP, INSTAGRAM, DISCORD } from "@/lib/data";

/** Title block for inner pages: title and intro on the left, a small patterned arch on the right, then a thin girih band. */
export function PageHeader({ title, lede, children }: {
  title: string; lede: string; children?: React.ReactNode;
}) {
  return (
    <section className="page-head">
      <div className="wrap page-head-grid">
        <div>
          <h1 className="rise d2">{title}</h1>
          <p className="page-lede rise d3">{lede}</p>
          {children && <div className="rise d4">{children}</div>}
        </div>
        <div className="ph-arch rise d3" aria-hidden="true">
          <div className="ph-arch-in"><span className="pattern" /></div>
        </div>
      </div>
      <div className="pattern pattern-band" aria-hidden="true" />
    </section>
  );
}

/** Section heading: title with an optional line under it and an optional link. `center` stacks it all in the middle. */
export function SectionHead({ title, text, link, center = false }: {
  title: string; text?: React.ReactNode; link?: { href: string; label: string }; center?: boolean;
}) {
  return (
    <div className={`section-head reveal ${center ? "is-center" : ""}`}>
      <div>
        <h2>{title}</h2>
        {text && <p className="section-text">{text}</p>}
      </div>
      {link && <Link href={link.href} className="arrow-link">{link.label} <span aria-hidden="true">→</span></Link>}
    </div>
  );
}

/** Faith, community, service: one quiet row, three columns split by fine gold rules. */
export function Pillars() {
  return (
    <div className="pillars reveal">
      {pillars.map((p) => (
        <div key={p.title} className="pillar">
          <p className="arabic" lang="ar">{p.arabic}</p>
          <h3>{p.title}</h3>
          <p className="pillar-text">{p.text}</p>
        </div>
      ))}
    </div>
  );
}

const MAPS = "https://www.google.com/maps/search/?api=1&query=De%20Anza%20College%20Campus%20Center";

/** The prayer room: where it is and when Jumu'ah is, next to a small directions card with a sketch map. */
export function PrayerRoom() {
  return (
    <div className="prayer-room reveal">
      <div className="prayer-info">
        <h3>{PRAYER_ROOM.room} <span>· {PRAYER_ROOM.name}</span></h3>
        <p>Inside the {PRAYER_ROOM.building}, {PRAYER_ROOM.landmark}. A quiet space on campus to pray between classes.</p>
        <dl className="prayer-facts">
          <div><dt>Jumu&apos;ah</dt><dd>{PRAYER_ROOM.jumuah}</dd></div>
          <div><dt>Where</dt><dd>{PRAYER_ROOM.building}, {PRAYER_ROOM.room}</dd></div>
        </dl>
      </div>
      <div className="directions">
        <svg className="dir-map" viewBox="0 0 280 150" role="img" aria-label={`Sketch: ${PRAYER_ROOM.room} inside the ${PRAYER_ROOM.building}, next to Conference Rooms A and B. Not to scale.`}>
          <rect x="10" y="8" width="260" height="132" rx="14" className="dm-building" />
          <path d="M10 102 H270" className="dm-hall" />
          <rect x="34" y="48" width="62" height="40" rx="6" className="dm-room" />
          <rect x="106" y="48" width="62" height="40" rx="6" className="dm-room" />
          <rect x="182" y="48" width="70" height="40" rx="6" className="dm-target" />
          <text x="65" y="73" className="dm-label">Conf. A</text>
          <text x="137" y="73" className="dm-label">Conf. B</text>
          <text x="217" y="73" className="dm-label dm-strong">{PRAYER_ROOM.room.replace("Room ", "")}</text>
          <path d="M217 46 C211 38 205 32 205 26 a12 12 0 0 1 24 0 C229 32 223 38 217 46Z" className="dm-pin" />
          <circle cx="217" cy="26" r="4" className="dm-pin-dot" />
          <text x="140" y="126" className="dm-label dm-small">{PRAYER_ROOM.building} · not to scale</text>
        </svg>
        <ol className="dir-steps">
          <li>Head to the {PRAYER_ROOM.building}.</li>
          <li>Find Conference Rooms A &amp; B.</li>
          <li>{PRAYER_ROOM.room}, the {PRAYER_ROOM.name}, is near them.</li>
        </ol>
        <a className="arrow-link" href={MAPS} target="_blank" rel="noreferrer">Open in Google Maps <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  );
}

/** Moments: a masonry of event photos with one soft film look; hover or focus brings back full colour and the caption. */
export function Gallery() {
  return (
    <div className="gallery">
      {moments.map((m) => (
        <figure key={m.title} className="shot reveal" tabIndex={0}>
          <Image src={m.photo} alt={`${m.title}: ${m.caption}`} width={m.width} height={m.height}
            sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 360px" />
          <figcaption>
            <strong>{m.title}</strong>
            <span>{m.caption}</span>
          </figcaption>
        </figure>
      ))}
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
function ArchPortrait({ o, sizes, first = false }: { o: Officer; sizes: string; first?: boolean }) {
  const photo = photoOf(o);
  return (
    <div className="arch-frame">
      <div className={`arch-photo ${photo ? "" : "is-empty"}`} tabIndex={o.askMe ? 0 : undefined}>
        {photo
          ? <Image src={photo} alt={`${o.name}, ${o.role}`} fill sizes={sizes} priority={first} style={{ objectPosition: o.photoPos ?? "50% 30%" }} />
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
      {officers.map((o, i) => (
        <article key={o.role} className="officer reveal">
          {/* The first portrait is the largest thing on screen, so it loads right away */}
          <ArchPortrait o={o} first={i === 0} sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 260px" />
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

/** Join: three large numbered steps, with the group chat, Instagram and Discord right inside step one. */
export function JoinSteps() {
  return (
    <ol className="steps">
      <li className="step reveal">
        <span className="step-n" aria-hidden="true">1</span>
        <div>
          <h3>Get in the group chat</h3>
          <p>The WhatsApp community is where announcements and reminders go, and the easiest way to say salaam. Exact times and rooms go up on Instagram first, and Discord is the shared Foothill–De Anza MSA server.</p>
          <div className="step-links">
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-primary">Join on WhatsApp</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="btn btn-ghost">Follow @deanzamsa</a>
            <a href={DISCORD} target="_blank" rel="noreferrer" className="btn btn-ghost">Open Discord</a>
          </div>
        </div>
      </li>
      <li className="step reveal">
        <span className="step-n" aria-hidden="true">2</span>
        <div>
          <h3>Show up to something</h3>
          <p>Jumu&apos;ah, a halaqa or a social. Come on your own or bring a friend; nobody checks a list.</p>
          <Link href="/events" className="arrow-link">See what&apos;s coming up <span aria-hidden="true">→</span></Link>
        </div>
      </li>
      <li className="step reveal">
        <span className="step-n" aria-hidden="true">3</span>
        <div>
          <h3>Say salaam to an officer</h3>
          <p>Tell us what you&apos;d like to see or help with, and get involved as much or as little as you want.</p>
          <Link href="/team" className="arrow-link">Meet the board <span aria-hidden="true">→</span></Link>
        </div>
      </li>
    </ol>
  );
}
