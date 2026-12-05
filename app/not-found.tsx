import type { Metadata } from "next";
import Link from "next/link";
import MosqueArch from "@/components/MosqueArch";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page wandered off. Head back home or see what's on at the De Anza MSA.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="lost">
      <div className="wrap lost-grid">
        <div className="lost-art rise d1" aria-hidden="true">
          <div className="hero-sky" data-sky="night"><MosqueArch /></div>
        </div>
        <div className="lost-text">
          <p className="lost-code rise d2">404</p>
          <h1 className="rise d3">This page wandered off</h1>
          <p className="lost-lede rise d4">
            The link might be old, or the page moved when the site was redesigned.
            Everything is still here: prayer times, events and the team.
          </p>
          <div className="lost-cta rise d5">
            <Link href="/" className="btn btn-primary">Back to home</Link>
            <Link href="/events" className="btn btn-ghost">See what&apos;s on</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
