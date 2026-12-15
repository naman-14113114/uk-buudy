const MARQUEE_BENEFITS = [
  "Smooth Skin",
  "Less Acne",
  "Few Flares Up",
  "Less Tangled Hair",
  "Softer Hair",
] as const;

const HALF_REPEATS = [0, 1] as const;

function MarqueeTrackHalf({
  halfKey,
  decorative = false,
}: {
  halfKey: string;
  decorative?: boolean;
}) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={decorative ? "true" : undefined}
    >
      {HALF_REPEATS.map((repeatIndex) =>
        MARQUEE_BENEFITS.map((benefit) => {
          const isDuplicate = decorative || repeatIndex > 0;

          return (
            <div
              key={`${halfKey}-${repeatIndex}-${benefit}`}
              className="flex shrink-0 items-center"
              aria-hidden={!decorative && isDuplicate ? "true" : undefined}
            >
              <span className="whitespace-nowrap px-6 sm:px-8 font-playfair text-lg sm:text-xl md:text-2xl font-medium tracking-tight text-[var(--plum)]">
                {benefit}
              </span>
              <span
                className="h-6 w-px shrink-0 bg-[var(--gold)]/45"
                aria-hidden="true"
              />
            </div>
          );
        })
      )}
    </div>
  );
}

export function ShowerHeadBenefitsMarquee() {
  return (
    <section
      aria-label="Key Filtered Shower Benefits"
      className="bg-[var(--cream)] border-y border-[var(--border)] py-4 sm:py-5 overflow-hidden"
    >
      <div className="buudy-marquee gap-0" style={{ gap: 0 }}>
        <MarqueeTrackHalf halfKey="primary" />
        <MarqueeTrackHalf halfKey="clone" decorative />
      </div>
    </section>
  );
}
