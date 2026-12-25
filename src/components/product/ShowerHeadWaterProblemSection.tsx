import Image from "next/image";
import { showerHeadCartProduct } from "@/data/buudyShowerHead";
import { market, type StoreCurrency } from "@/lib/market";

const REGION_BY_CURRENCY: Record<StoreCurrency, string> = {
  GBP: "UK",
  USD: "US",
};

const activeCurrency: StoreCurrency =
  showerHeadCartProduct.currency ?? market.currency;
const regionLabel = REGION_BY_CURRENCY[activeCurrency] ?? "UK";

interface WaterProblemStat {
  value: string;
  prefix: string;
  highlight: string;
  suffix: string;
}

const WATER_PROBLEM_STATS: WaterProblemStat[] = [
  {
    value: "95%",
    prefix: "of ",
    highlight: `${regionLabel} tested water sources`,
    suffix: " surpassed safe thresholds for at least one carcinogen",
  },
  {
    value: "80%",
    prefix: "of ",
    highlight: `${regionLabel} homes`,
    suffix:
      " have detectable levels of chlorine and heavy metals in their tap water",
  },
  {
    value: "45%",
    prefix: "of ",
    highlight: `${regionLabel} tap water`,
    suffix: " systems contain PFAS (Forever Chemicals) that never break down",
  },
];

interface WaterCauseCard {
  image: string;
  alt: string;
  prefix: string;
  highlight: string;
  suffix: string;
}

const WATER_CAUSE_CARDS: readonly WaterCauseCard[] = [
  {
    image: "/images/products/buudy-shower-head/water-cause-skin-breakouts.webp",
    alt: "Close-up of skin breakouts triggered by hard shower water",
    prefix: "Hard water is known to trigger ",
    highlight: "skin breakouts",
    suffix: "",
  },
  {
    image: "/images/products/buudy-shower-head/water-cause-brittle-hair.webp",
    alt: "Thinning and brittle hair affected by unfiltered hard water",
    prefix: "Hard water causes hair to become ",
    highlight: "brittle and thin",
    suffix: "",
  },
  {
    image: "/images/products/buudy-shower-head/water-cause-itchy-skin.webp",
    alt: "Dry, red, itchy skin texture after chlorine exposure",
    prefix: "Chlorine exposure is known to cause ",
    highlight: "dry, red, itchy skin",
    suffix: "",
  },
  {
    image: "/images/products/buudy-shower-head/water-cause-weakens-hair.webp",
    alt: "Dry damaged hair strands weakened by chemical buildup",
    prefix: "Chemical buildup ",
    highlight: "weakens hair",
    suffix: " and strips natural oils",
  },
];

export function ShowerHeadWaterProblemSection() {
  return (
    <section
      id="water-problem"
      className="bg-[var(--cream)] py-10 md:py-12"
      aria-labelledby="water-problem-title"
    >
      <div className="buudy-wrap">
        <div className="text-center">
          <p className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            The Problem
          </p>
          <h2
            id="water-problem-title"
            className="buudy-display mt-3 text-[2.15rem] leading-[1.08] md:text-5xl text-[var(--plum)]"
          >
            Your water <em className="buudy-italic">isn&apos;t safe</em>
          </h2>
        </div>

        <div className="mt-8 sm:mt-10 grid gap-8 lg:grid-cols-2 lg:items-center xl:gap-12">
          <div className="relative aspect-[4/3] lg:aspect-square w-full overflow-hidden rounded-2xl bg-[var(--card)]">
            <Image
              src="/images/products/buudy-shower-head/rusted-pipe-problem.webp"
              alt="Corroded old plumbing pipe filled with rust, scale, and sediment buildup"
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm sm:text-base font-medium leading-relaxed text-[var(--plum)]">
              Millions of homes rely on old plumbing lined with rust, scale, and
              bacteria buildup, affecting skin and hair health with every wash
            </p>

            <ul className="mt-6 space-y-5 border-t border-[var(--border)] pt-6">
              {WATER_PROBLEM_STATS.map((stat) => (
                <li key={stat.value} className="flex items-start gap-4">
                  <span className="font-playfair text-3xl sm:text-4xl font-bold text-[var(--plum)] tabular-nums shrink-0 w-20 sm:w-24">
                    {stat.value}
                  </span>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                    {stat.prefix}
                    <span className="font-semibold text-[var(--plum)]">
                      {stat.highlight}
                    </span>
                    {stat.suffix}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4 Square Water-Cause Images */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {WATER_CAUSE_CARDS.map(({ image, alt, prefix, highlight, suffix }) => (
            <div key={highlight} className="flex flex-col">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[var(--card)]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 260px, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                {prefix}
                <strong className="font-semibold text-[var(--plum)]">
                  {highlight}
                </strong>
                {suffix}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
