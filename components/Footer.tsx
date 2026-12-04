import Image from "next/image";
import Link from "next/link";
import { DISCORD, INSTAGRAM, PRAYER_ROOM, WHATSAPP } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="pattern pattern-band footer-band" aria-hidden="true" />
      <div className="wrap footer-grid">
        <div className="footer-about">
          <Link href="/" className="brand">
            <Image src="/logo.png" alt="" width={36} height={36} className="brand-logo" />
            De Anza MSA
          </Link>
          <p>The Muslim Student Association at De Anza College. Faith, community and service, open to every student.</p>
        </div>
        <nav className="footer-col" aria-label="Pages">
          <h2>Pages</h2>
          <Link href="/about">About</Link>
          <Link href="/events">Events</Link>
          <Link href="/team">Team</Link>
          <Link href="/join">Join us</Link>
        </nav>
        <div className="footer-col">
          <h2>Find us</h2>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href={DISCORD} target="_blank" rel="noreferrer">Discord ↗</a>
        </div>
        <div className="footer-col">
          <h2>Prayer room</h2>
          <p>{PRAYER_ROOM.building}, {PRAYER_ROOM.room}</p>
          <p>Jumu&apos;ah: {PRAYER_ROOM.jumuah}</p>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© 2026 De Anza College Muslim Student Association</span>
        <span>Cupertino, CA</span>
      </div>
    </footer>
  );
}
