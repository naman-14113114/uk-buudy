import Image from "next/image";

interface ExperienceCard {
  image: string;
  alt: string;
  title: string;
  copy: string;
}

const EXPERIENCE_CARDS: readonly ExperienceCard[] = [
  {
    image: "/images/products/buudy-shower-head/experience-clearer-skin.webp",
    alt: "Woman with clearer, hydrated skin enjoying filtered shower water",
    title: "Clearer Skin",
    copy: "Smoother, more hydrated skin with fewer breakouts, irritation and flare-ups",
  },
  {
    image: "/images/products/buudy-shower-head/experience-stronger-hair.webp",
    alt: "Healthy, smooth, stronger hair protected from hard water and chlorine",
    title: "Stronger Hair",
    copy: "Protects hair’s natural moisture and color with less shedding and breakage",
  },
  {
    image:
      "/images/products/shower-head/kiierr/ada78cfc-a1d4-4764-850e-8e881c778f3a.webp",
    alt: "Buudy filtered showerhead delivering strong high-flow water pressure",
    title: "High-Flow Water Pressure",
    copy: "Powerful water pressure without sacrificing filtration performance",
  },
];

interface ExperienceStat {
  value: string;
  description: string;
}

const EXPERIENCE_STATS: readonly ExperienceStat[] = [
  {
    value: "93%",
    description: "felt less dryness in their face and skin in 30 days",
  },
  {
    value: "94%",
    description: "saw less hair shedding and breaking in 30 days",
  },
  {
    value: "100%",
    description: "better shower experience every day",
  },
];

export function ShowerHeadExperienceSection() {
  return (
    <section
      aria-labelledby="youll-experience-title"
      className="bg-white py-10 md:py-12"
    >
      <div className="buudy-wrap">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <span className="inline-block rounded-full border border-[var(--gold)]/40 bg-[var(--card)] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            A Healthier You
          </span>
          <h2
            id="youll-experience-title"
            className="buudy-display mt-3 text-[2.15rem] leading-[1.08] md:text-5xl text-[var(--plum)]"
          >
            You&apos;ll <em className="buudy-italic">Experience</em>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCE_CARDS.map(({ image, alt, title, copy }, idx) => (
            <article
              key={title}
              className={`rounded-[24px] overflow-hidden border border-[var(--border)] bg-[var(--card)] shadow-sm transition-transform hover:-translate-y-1 duration-200 flex flex-col ${
                idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[var(--cream)]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-playfair text-lg sm:text-xl font-bold text-[var(--plum)]">
                  {title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  {copy}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* 3 Percentage Stat Containers */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {EXPERIENCE_STATS.map(({ value, description }) => (
            <div
              key={value}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-7 shadow-sm"
            >
              <p className="font-playfair text-4xl sm:text-5xl font-bold leading-none tracking-tight text-[var(--plum)] tabular-nums">
                {value}
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                {description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-right text-xs leading-relaxed text-[var(--muted)]">
          *based on external consumer perception study
          <br />
          100 participants over 30 days. Results may vary
        </p>
      </div>
    </section>
  );
}
