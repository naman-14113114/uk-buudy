import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Droplets, ShieldCheck, Sparkles, Star } from "lucide-react";
import {
  IconDroplets,
  IconRefresh,
  IconShieldCheck,
} from "@tabler/icons-react";
import { FAQSection } from "@/components/product/FAQSection";
import { OmniluxProductGallery } from "@/components/product/OmniluxProductGallery";
import { ProductReviewsSection } from "@/components/product/ProductReviewsSection";
import {
  ReplacementFilterBuyBox,
  ReplacementFilterOfferProvider,
  ReplacementFilterStickyAddToCart,
} from "@/components/product/ReplacementFilterBuyBox";
import { ShowerHeadBenefitsMarquee } from "@/components/product/ShowerHeadBenefitsMarquee";
import { ShowerHeadExperienceSection } from "@/components/product/ShowerHeadExperienceSection";
import { ShowerHeadFiltration } from "@/components/product/ShowerHeadFiltration";
import { ShowerHeadSocialProofCarousel } from "@/components/product/ShowerHeadSocialProofCarousel";
import { ShowerHeadWaterProblemSection } from "@/components/product/ShowerHeadWaterProblemSection";
import {
  buudyReplacementFilter,
  filterAsset,
  replacementFilterGallery,
} from "@/data/buudyReplacementFilter";
import { kiierrAsset, showerHeadAsset } from "@/data/buudyShowerHead";
import { getProductReviewSummary } from "@/data/reviews";
import { market } from "@/lib/market";

export const metadata: Metadata = {
  title: "Buudy 25-Stage Replacement Filter Cartridge | Buudy UK",
  description:
    "25-stage white replacement filter cartridge engineered with KDF-55, Calcium Sulfite, Vitamin C, and activated carbon for the Buudy Filtered Showerhead. Swaps in 30 seconds.",
  alternates: {
    canonical: `${market.siteUrl}/products/buudy-replacement-filter`,
  },
  openGraph: {
    title: "Buudy 25-Stage Replacement Filter | Softer Hair & Clearer Skin",
    description: buudyReplacementFilter.description,
    url: `${market.siteUrl}/products/buudy-replacement-filter`,
    images: [{ url: replacementFilterGallery[0].src }],
  },
};

const { gallery, name } = buudyReplacementFilter;
const filterReviewSummary = getProductReviewSummary("buudy-shower-head");
const totalReviewsDisplay = (filterReviewSummary?.total ?? 2612).toLocaleString("en-GB");
const avgRatingDisplay = (filterReviewSummary?.averageRating ?? 4.86).toFixed(1);
const fiveStarCount = filterReviewSummary?.ratingDistribution?.["5"] ?? 2299;
const fiveStarPercentDisplay = filterReviewSummary?.total
  ? Math.round((fiveStarCount / filterReviewSummary.total) * 100)
  : 88;

const replacementSteps = [
  {
    image: showerHeadAsset("buudy-filtered-showerhead-routine.webp"),
    alt: "Hands unscrewing the polished chrome Buudy showerhead face collar",
    step: "1",
    title: "Twist open the chrome housing",
    description:
      "Unscrew the polished-chrome front housing by hand — no tools or wrench required. Lift out the spent white filter cartridge.",
  },
  {
    image: filterAsset("06-filter-chrome-chamber.webp"),
    alt: "Exploded view of chrome housing holding fresh unbranded white filter cartridge",
    step: "2",
    title: "Drop in your fresh white filter",
    description:
      "Place the unbranded white 25-stage cartridge straight inside the chrome chamber with the stainless mesh screen facing upright.",
  },
  {
    image: kiierrAsset("22d27025-f5c2-4473-80fb-d4786e094e77"),
    alt: "Hands tightening the polished chrome showerhead back closed",
    step: "3",
    title: "Hand-tighten the chrome cap",
    description:
      "Thread the chrome housing back together and turn until snug against the inner O-ring seal.",
  },
  {
    image: kiierrAsset("cbbb66b3-073d-43b5-9258-7a9c2f81c151"),
    alt: "Pure filtered water streaming smoothly from the chrome Buudy showerhead",
    step: "4",
    title: "Flush for 60 seconds & enjoy",
    description:
      "Run warm water for 30–60 seconds to activate the fresh KDF-55 & Vitamin C media core, then step into clean, low-chlorine water.",
  },
];

const cutawayHighlights = [
  {
    stage: "Stages 1–7",
    title: "304 Stainless Mesh + KDF-55 + PP Cotton",
    detail:
      "Captures suspended pipe rust and sediment while high-purity copper-zinc KDF-55 converts up to 99% of harsh free chlorine and soluble heavy metals—even in hot steam.",
  },
  {
    stage: "Stages 8–13",
    title: "Calcium Sulfite + Activated Coconut Carbon",
    detail:
      "Fast-acting calcium sulfite dechlorinates hot shower water in seconds while microporous carbon adsorbs chloramines, VOCs, and stale tap odour.",
  },
  {
    stage: "Stages 14–19",
    title: "Vitamin C + Alkaline Ion Conditioning",
    detail:
      "Gently buffers aggressive water chemistry toward skin-friendly balance so shampoo lathers richer and post-rinse tightness fades.",
  },
  {
    stage: "Stages 20–25",
    title: "Tourmaline, Maifan & Micro-Mesh Seal",
    detail:
      "Conditions dissolved calcium & magnesium scale while polishing water flow cleanly with zero nozzle clogging.",
  },
];

const issuesAddressed = [
  {
    icon: Droplets,
    eyebrow: "Hair & Scalp",
    title: "Color fade, dry brassiness & excess shedding",
    description:
      "Chlorine and copper ions oxidize dye molecules and lift the hair cuticle. Fresh filter media removes contaminants before they coat every strand.",
  },
  {
    icon: Sparkles,
    eyebrow: "Skin Barrier",
    title: "Post-shower tightness, flakiness & breakouts",
    description:
      "Steam opens pores while unfiltered tap water strips natural lipids. Replacing cartridges every 45–90 days keeps your daily rinse calm and gentle.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Hard Water & Scale",
    title: "Limescale buildup on glass, tile & hair",
    description:
      "Tired carbon lets dissolved minerals rebound. Swapping on schedule keeps tourmaline and ion-exchange stages active without lowering pressure.",
  },
];

const ugcCards = [
  {
    image: kiierrAsset("ada78cfc-a1d4-4764-850e-8e881c778f3a"),
    quote:
      "Swapping in a fresh filter takes literally twenty seconds and keeps my hair feeling salon-soft all quarter.",
    author: "Maya R.",
    badge: "Verified Subscriber",
  },
  {
    image: kiierrAsset("64afdf32-f6e6-427f-b9c2-8bdd7034a3b6"),
    quote:
      "Having refills show up every 90 days means I never forget until my scalp starts itching again.",
    author: "Daniel K.",
    badge: "Verified Subscriber",
  },
  {
    image: kiierrAsset("28bb7c76-c3fb-4cfa-82ca-b019654a85c1"),
    quote:
      "Bought the 3-pack for my spare bathroom and home. Blonde tone stays cool without purple shampoo every wash.",
    author: "Priya S.",
    badge: "Verified Buyer",
  },
  {
    image: kiierrAsset("bc2d11e0-9f08-4d72-ac02-c9682bd0c860"),
    quote:
      "Zero pressure drop even on month three. Easiest maintenance routine I subscribe to.",
    author: "Tom W.",
    badge: "Verified Subscriber",
  },
];

const faqs = [
  {
    question: "How often should I replace my white filter cartridge?",
    answer:
      "Every 90 days (roughly 10,000 gallons) for a single-person household, or every 45 days for households with 2 or more people showering daily. Our Subscribe & Save plan ships fresh filters automatically at £35/delivery so you never miss a swap.",
  },
  {
    question: "Will replacing the filter lower my shower pressure?",
    answer:
      "Never — swapping in a clean cartridge actually restores peak flow velocity by clearing trapped pipe sediment, rust, and limescale fines from the inlet stainless mesh.",
  },
  {
    question: "Which showerheads does this cartridge fit?",
    answer:
      "This unbranded matte-white 25-stage cartridge is precision-sized for the Buudy Filtered Showerhead (polished chrome housing). Need the full chrome showerhead? It already comes with 1 pre-installed filter plus 2 extra filters.",
  },
  {
    question: "Can I pause, skip, or cancel my filter subscription?",
    answer:
      "Yes. You can skip an upcoming shipment, adjust between 45 and 90 days, or cancel anytime directly through your Whop member portal with zero fees or lock-in.",
  },
  {
    question: "Should I run the water after dropping in a new cartridge?",
    answer:
      "Yes — run warm water for 30 to 60 seconds after inserting a brand-new cartridge to flush fine carbon dust and saturate the 25-stage KDF-55 & Vitamin C bed before stepping under the spray.",
  },
];

export default function BuudyReplacementFilterPage() {
  return (
    <ReplacementFilterOfferProvider>
      <article className="bg-[var(--cream)]">
        {/* SECTION 1: Hero Gallery + BuyBox */}
        <section
          id="product-hero"
          className="buudy-section bg-[var(--cream)] [overflow-anchor:none] pt-3 pb-8 sm:pt-6 sm:pb-10 lg:pb-12"
          style={{ overflowX: "clip", overflowY: "visible" }}
          aria-labelledby="filter-page-title"
        >
          <div className="buudy-glow -left-20 -top-24 h-[500px] w-[500px] bg-[#f4a17b] pointer-events-none" />
          <div className="buudy-glow -right-24 top-52 h-[560px] w-[560px] bg-[#a05080] pointer-events-none" />

          <div className="buudy-wrap relative z-10 grid gap-8 [overflow-anchor:none] lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[1.02fr_1fr] xl:gap-12">
            {/* Sticky Gallery Column */}
            <div className="lg:sticky lg:top-6 lg:self-start w-full">
              <OmniluxProductGallery
                images={gallery}
                hasGifts={false}
                isMask={false}
                preloadGallery
              />
            </div>

            {/* Buy Box Column */}
            <div className="w-full [overflow-anchor:none] pb-2 lg:pt-1">
              <p className="font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
                {name}
              </p>

              <h1
                id="filter-page-title"
                className="buudy-heading mt-2 !text-[clamp(1.65rem,2.75vw,2.45rem)] leading-[1.12]"
              >
                Keep every shower at{" "}
                <em className="buudy-italic">peak 25-stage purity.</em>
              </h1>

              <a
                href="#reviews"
                className="mt-3 inline-flex flex-wrap items-center gap-3 no-underline hover:no-underline cursor-pointer"
              >
                <div
                  className="text-xl sm:text-2xl leading-none text-[var(--gold)]"
                  aria-hidden="true"
                >
                  ★★★★★
                </div>
                <span className="font-sans text-xs sm:text-sm font-semibold tracking-wide text-[var(--plum)] bg-[rgba(184,149,86,.18)] px-2.5 py-1 rounded-md">
                  RATED {avgRatingDisplay}/5 BY {totalReviewsDisplay}+ CUSTOMERS
                </span>
              </a>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                Genuine white 25-stage replacement cartridge powered by KDF-55,
                Calcium Sulfite, Vitamin C, and activated carbon. Slips cleanly
                inside your chrome showerhead in 30 seconds for up to 10,000
                gallons of filtered water.
              </p>

              <ul className="mt-4 mb-5 flex flex-col gap-2.5 pl-0.5">
                {[
                  {
                    text: "Clean, unbranded matte-white cartridge · 30-second twist swap",
                    icon: IconRefresh,
                  },
                  {
                    text: "Filters chlorine, rust, heavy metals & harsh mineral residue",
                    icon: IconDroplets,
                  },
                  {
                    text: "Subscribe & save 22% (£35/delivery) or grab a 3-Pack for £99",
                    icon: IconShieldCheck,
                  },
                ].map(({ text, icon: Icon }) => (
                  <li
                    key={text}
                    className="flex items-center gap-3 text-sm sm:text-base font-normal leading-snug text-[var(--plum)] buudy-display"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center text-[var(--gold)]">
                      <Icon size={17} stroke={1.7} aria-hidden="true" />
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <ReplacementFilterBuyBox />

              <ShowerHeadSocialProofCarousel />
            </div>
          </div>
        </section>

        {/* SECTION 2: Benefits Marquee */}
        <ShowerHeadBenefitsMarquee />

        {/* SECTION 3: What Inside / Cutaway Breakdown (Jolie Inspired) */}
        <section
          id="whats-inside"
          className="buudy-wrap py-10 md:py-14"
          aria-labelledby="filter-cutaway-title"
        >
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center xl:gap-14">
            <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white shadow-lg">
              <Image
                src={filterAsset("02-filter-cutaway.webp")}
                alt="Cutaway of the unbranded white 25-stage replacement cartridge revealing golden KDF-55 and calcium sulfite beads"
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover"
              />
            </div>

            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
                Inside Every Cartridge
              </p>
              <h2
                id="filter-cutaway-title"
                className="buudy-display mt-2 text-[2.1rem] leading-[1.08] md:text-[2.7rem]"
              >
                Four active media zones in one{" "}
                <em className="buudy-italic">compact white core.</em>
              </h2>
              <p className="buudy-copy mt-3 text-sm sm:text-base leading-relaxed">
                Plain carbon filters break down in hot shower water. Our 25-stage
                bed combines redox copper-zinc KDF-55 and calcium sulfite so heavy
                metals and chlorine neutralize on contact without slowing pressure.
              </p>

              <div className="mt-6 space-y-3.5">
                {cutawayHighlights.map(({ stage, title, detail }) => (
                  <div
                    key={stage}
                    className="rounded-2xl border border-[var(--border)] bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-playfair text-base sm:text-lg font-bold text-[var(--plum)]">
                        {title}
                      </h3>
                      <span className="buudy-mono shrink-0 rounded-full bg-[rgba(184,149,86,0.16)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--plum)]">
                        {stage}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: 4-Step Chrome Replacement Guide */}
        <section
          id="how-to-replace"
          className="bg-white py-10 md:py-14 border-y border-[var(--border)]"
          aria-labelledby="replace-steps-title"
        >
          <div className="buudy-wrap">
            <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
              <p className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
                30-Second Maintenance
              </p>
              <h2
                id="replace-steps-title"
                className="buudy-display mt-2 text-[2.15rem] leading-[1.08] md:text-5xl"
              >
                How to replace your filter in{" "}
                <em className="buudy-italic">30 seconds.</em>
              </h2>
              <p className="buudy-copy mt-3 text-sm sm:text-base">
                Keep your polished-chrome showerhead right on the wall. Unscrew,
                swap the white cartridge, and twist closed — zero tools needed.
              </p>
            </div>

            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {replacementSteps.map(({ image, alt, step, title, description }) => (
                <li
                  key={step}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-white">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, calc(100vw - 32px)"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--plum)] font-sans text-xs font-bold text-[var(--cream)]">
                        {step}
                      </span>
                      <h3 className="buudy-display text-base sm:text-lg font-bold text-[var(--plum)] leading-snug">
                        {title}
                      </h3>
                    </div>
                    <p className="buudy-copy mt-2 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SECTION 5: Issues We Address (3 Cards) */}
        <section className="buudy-wrap py-10 md:py-12" aria-label="Issues Addressed">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
              Why Fresh Filters Matter
            </p>
            <h2 className="buudy-display mt-2 text-[2rem] leading-[1.1] md:text-4xl">
              Don&apos;t shower through an{" "}
              <em className="buudy-italic">expired cartridge.</em>
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {issuesAddressed.map(({ icon: Icon, eyebrow, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="buudy-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                    {eyebrow}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--card)] text-[var(--plum)]">
                    <Icon size={18} />
                  </span>
                </div>
                <h3 className="font-playfair mt-3 text-lg font-bold text-[var(--plum)] leading-snug">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: Results + Experience + Water Problem (Consistent Brand Modules) */}
        <ShowerHeadExperienceSection />
        <ShowerHeadWaterProblemSection />

        {/* SECTION 7: Customer Proof Cards */}
        <section
          className="bg-[var(--cream)] pt-7 pb-10 md:pt-9 md:pb-12"
          aria-label="Subscriber Feedback"
        >
          <div className="buudy-wrap">
            <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
              <p className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
                Verified Refill Subscribers
              </p>
              <h2 className="buudy-display mt-2 text-[2.1rem] leading-[1.08] md:text-5xl">
                Consistent water purity, <em className="buudy-italic">every single day.</em>
              </h2>
              <div className="mt-4 flex items-center justify-center gap-2">
                <div className="flex text-[var(--gold)]">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={18} fill="currentColor" stroke="none" />
                  ))}
                </div>
                <span className="font-bold text-[var(--plum)]">{avgRatingDisplay} / 5.0</span>
                <span className="text-[var(--muted)]">·</span>
                <span className="text-sm font-semibold text-[var(--muted)]">
                  {fiveStarPercentDisplay}% 5-star reviews ({totalReviewsDisplay})
                </span>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ugcCards.map(({ image, quote, author, badge }) => (
                <div
                  key={author}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
                    <Image
                      src={image}
                      alt={quote}
                      fill
                      sizes="(min-width: 1024px) 280px, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <p className="text-sm sm:text-base font-playfair italic leading-relaxed text-[var(--plum)]">
                      “{quote}”
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs">
                      <span className="font-bold text-[var(--plum)]">{author}</span>
                      <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 size={12} /> {badge}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: Interactive 25-Stage Filtration Explorer */}
        <ShowerHeadFiltration className="!py-10 md:!py-12" />

        {/* SECTION 9: Verified Reviews Grid */}
        <ProductReviewsSection
          productHandle="buudy-shower-head"
          className="py-10 md:py-12"
        />

        {/* SECTION 10: Hardware Cross-Sell Banner */}
        <section className="buudy-wrap pb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-[rgba(184,149,86,0.4)] bg-white p-6 sm:p-8 shadow-sm">
            <div>
              <p className="buudy-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                Complete Shower Upgrade
              </p>
              <h2 className="buudy-display mt-1 text-xl sm:text-2xl font-bold text-[var(--plum)]">
                Need the Buudy Filtered Showerhead itself?
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Includes mirror-polished chrome head, 1 pre-installed filter + 2 FREE extra cartridges with Subscribe &amp; Save.
              </p>
            </div>
            <Link
              href="/products/buudy-shower-head"
              className="shrink-0 rounded-full bg-[var(--plum)] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--cream)] hover:bg-[var(--plum-soft)] transition-colors"
            >
              View Showerhead →
            </Link>
          </div>
        </section>

        {/* SECTION 11: FAQs */}
        <FAQSection faqs={faqs} className="py-10 md:py-12" />

        {/* SECTION 12: Sticky CTA */}
        <ReplacementFilterStickyAddToCart />
      </article>
    </ReplacementFilterOfferProvider>
  );
}
