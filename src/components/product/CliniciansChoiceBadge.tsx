function LaurelBranch({ className }: { className?: string }) {
  return (
    <g className={className} fill="currentColor">
      {/* Main curved stem shifted outward for clean text breathing room */}
      <path
        d="M61 50C47 49 33 44 25 33.5C18.5 24.5 20.5 13 30 6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Bottom stem crossover */}
      <path
        d="M60 50.5C63.5 51 66.5 52 69 53"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* Outer leaves (bottom to top) */}
      <path d="M49 49C46 53 39.5 53 36.5 50C40.5 47 46 47 49 49Z" />
      <path d="M39 45C34 48 27.5 46 25.5 42C30.5 40 36 42 39 45Z" />
      <path d="M30 39C24 40 18.5 37 17.5 32C22.5 32 28 35 30 39Z" />
      <path d="M23.5 31C17.5 30 13 26 13 21C18 22 22.5 26 23.5 31Z" />
      <path d="M21 22C15 19 13 14 15 9C19 12 21 17 21 22Z" />
      <path d="M24 13.5C20 9.5 20 4.5 23 1.5C26 4.5 26 9.5 24 13.5Z" />

      {/* Inner leaves (bottom to top, kept clear of center label) */}
      <path d="M46 47C46 42 42 39 38 40C40 44 43 47 46 47Z" />
      <path d="M36 42C36.5 37.5 34 34 30 34C31 38.5 33.5 41 36 42Z" />
      <path d="M28 34.5C29.5 30 28 26 24.5 25.5C24.5 30 26 33 28 34.5Z" />
      <path d="M23.5 26.5C26 22.5 25.5 18 22.5 16.5C21 20.5 21.5 24 23.5 26.5Z" />
      <path d="M23.5 17.5C27 14.5 27.5 10.5 25.5 8C23 11 22.5 14.5 23.5 17.5Z" />

      {/* Tip leaf */}
      <path d="M30 6.5C32.5 3 35.5 2 37.5 4C35.5 7 32.5 7.5 30 6.5Z" />
    </g>
  );
}

export function CliniciansChoiceBadge() {
  return (
    <div
      className="mt-6 flex items-center gap-3 rounded-2xl border border-[rgba(58,31,61,.15)] bg-[var(--card)] px-3.5 py-3 shadow-[0_2px_10px_rgba(58,31,61,0.04)] sm:gap-5 sm:px-5 sm:py-4"
      data-testid="clinicians-choice-badge"
    >
      {/* Left: Symmetrical Laurel Wreath + Clinicians' Choice */}
      <div className="relative inline-flex h-[54px] w-[124px] shrink-0 items-center justify-center text-[var(--plum)] sm:h-[58px] sm:w-[136px]">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 144 58"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <LaurelBranch />
          <g transform="translate(144, 0) scale(-1, 1)">
            <LaurelBranch />
          </g>
        </svg>
        <span className="relative z-10 text-center font-playfair text-[11.5px] font-semibold leading-[1.12] tracking-[-0.01em] text-[var(--plum)] sm:text-[12.5px]">
          Clinicians&apos;
          <br />
          Choice
        </span>
      </div>

      {/* Right: Clinician Recommendation Copy (Buudy-only, clean) */}
      <p className="m-0 min-w-0 flex-1 font-sans text-[13px] leading-snug text-[var(--plum)]/90 sm:text-[14.5px]">
        <strong className="font-semibold text-[var(--plum)]">285 clinicians</strong>,
        including dermatologists, recommend{" "}
        <em className="font-playfair font-semibold italic text-[var(--plum)]">
          Buudy
        </em>
        .
      </p>
    </div>
  );
}
