/** The MSA mark: a small mihrab arch in champagne gold with a crescent inside. Used in the nav, footer and 404. */
export function Mark({ className = "brand-mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 40" aria-hidden="true" focusable="false">
      <path d="M3 39V17C3 9 9 3 16 1c7 2 13 8 13 16v22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M6.5 39V18c0-6 4-10.5 9.5-12.5 5.5 2 9.5 6.5 9.5 12.5v21" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".6" />
      <path d="M17.6 16.2a6 6 0 1 0 3.6 9.6 4.8 4.8 0 1 1-3.6-9.6Z" fill="currentColor" />
    </svg>
  );
}

/** Wordmark: the arch plus "De Anza MSA" in Newsreader. */
export function Wordmark() {
  return (
    <>
      <Mark />
      <span className="brand-name">De Anza MSA</span>
    </>
  );
}
