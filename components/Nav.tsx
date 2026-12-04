"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export const pages = [
  { href: "/", label: "Home", accent: "emerald" },
  { href: "/about", label: "About", accent: "lapis" },
  { href: "/events", label: "Events", accent: "rose" },
  { href: "/team", label: "Team", accent: "saffron" },
];
const accentFor = (path: string) => pages.find((p) => p.href === path)?.accent ?? "emerald";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`nav ${scrolled || open ? "scrolled" : ""}`} data-accent={accentFor(pathname)}>
      <div className="wrap nav-inner">
        <Link href="/" className="brand">
          <Image src="/logo.png" alt="" width={36} height={36} className="brand-logo" priority />
          De Anza MSA
        </Link>
        <div className="nav-tools">
          <ThemeToggle />
          <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d={open ? "M3 3l12 12M15 3L3 15" : "M2 5h14M2 9h14M2 13h14"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          {pages.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link>
          ))}
          <Link href="/join" className="btn btn-primary" aria-current={pathname === "/join" ? "page" : undefined}>Join us</Link>
        </nav>
      </div>
    </header>
  );
}
