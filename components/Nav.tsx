"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { Wordmark } from "./Mark";

export const pages = [
  { href: "/", label: "Home", arabic: "الرئيسية" },
  { href: "/about", label: "About", arabic: "عنّا" },
  { href: "/events", label: "Events", arabic: "الفعاليات" },
  { href: "/team", label: "Team", arabic: "الفريق" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // While the menu is open: no page scroll behind it, Escape closes it, and Tab stays inside it.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    overlay.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); menuBtn.current?.focus(); return; }
      if (e.key !== "Tab" || !overlay.current) return;
      const items = [menuBtn.current, ...overlay.current.querySelectorAll<HTMLElement>("a, button")].filter(Boolean) as HTMLElement[];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i === items.length - 1 ? 0 : i + 1);
      e.preventDefault();
      items[next].focus();
    };
    document.addEventListener("keydown", onKey);
    return () => { root.classList.remove("menu-open"); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <>
      <header className={`nav ${scrolled || open ? "scrolled" : ""} ${open ? "is-open" : ""}`}>
        <div className="wrap nav-inner">
          <Link href="/" className="brand" aria-label="De Anza MSA, home">
            <Wordmark />
          </Link>
          <nav className="nav-links" aria-label="Main">
            {pages.map((l) => <Link key={l.href} href={l.href} aria-current={current(l.href)}>{l.label}</Link>)}
            <Link href="/join" className="btn btn-primary" aria-current={current("/join")}>Join us</Link>
          </nav>
          <div className="nav-tools">
            <ThemeToggle />
            <button ref={menuBtn} type="button" className="menu-btn" aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
              <span className="menu-lines" aria-hidden="true"><span /><span /></span>
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" ref={overlay} className={`menu-overlay ${open ? "open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Menu" className="wrap menu-links">
          {pages.map((l, i) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)} style={{ "--i": i } as React.CSSProperties}>
              <span>{l.label}</span>
              <span className="arabic" lang="ar" aria-hidden="true">{l.arabic}</span>
            </Link>
          ))}
          <Link href="/join" className="btn btn-primary menu-join" style={{ "--i": pages.length } as React.CSSProperties}>Join us</Link>
        </nav>
      </div>
    </>
  );
}
