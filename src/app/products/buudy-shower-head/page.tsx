import type { Metadata } from "next";
import Image from "next/image";
import {
  Droplets,
  ShieldCheck,
  Sparkles,
  Star,
  CheckCircle2,
} from "lucide-react";
import { EarlyBlackFridaySaleBadge } from "@/components/product/EarlyBlackFridayElements";
import { FAQSection } from "@/components/product/FAQSection";
import { OmniluxProductGallery } from "@/components/product/OmniluxProductGallery";
import { ProductReviewsSection } from "@/components/product/ProductReviewsSection";
import { ShowerHeadAddToCart } from "@/components/product/ShowerHeadAddToCart";
import { ShowerHeadBenefitsMarquee } from "@/components/product/ShowerHeadBenefitsMarquee";
import { ShowerHeadDetailsAccordion } from "@/components/product/ShowerHeadDetailsAccordion";
import { ShowerHeadExperienceSection } from "@/components/product/ShowerHeadExperienceSection";
import { ShowerHeadFiltration } from "@/components/product/ShowerHeadFiltration";
import { ShowerHeadSocialProofCarousel } from "@/components/product/ShowerHeadSocialProofCarousel";
import { ShowerHeadWaterProblemSection } from "@/components/product/ShowerHeadWaterProblemSection";
import { StickyAddToCart } from "@/components/product/StickyAddToCart";
import { Price } from "@/components/ui/Price";
import {
  buudyShowerHead,
  showerHeadBundleDescription,
  showerHeadCartProduct,
  kiierrAsset,
} from "@/data/buudyShowerHead";
import { percentOff } from "@/lib/money";
import { getProductReviewSummary } from "@/data/reviews";

const { compareAtCents, gallery, href, name, priceCents } = buudyShowerHead;
const reviewSummary = getProductReviewSummary("buudy-shower-head");
const avgRatingDisplay = (reviewSummary?.averageRating ?? buudyShowerHead.rating).toFixed(1);
const totalReviewsDisplay = (reviewSummary?.total ?? buudyShowerHead.reviewCount).toLocaleString("en-GB");
const fiveStarPercentDisplay = reviewSummary?.total
  ? Math.round(((reviewSummary.ratingDistribution?.["5"] ?? 0) / reviewSummary.total) * 100)
  : 93;

export const metadata: Metadata = {
  title: `${name} | 20-Stage Filtered Showerhead for Healthier Hair & Skin`,
  description:
    "Transform your daily shower with the Buudy Filtered Showerhead. 20-stage filtration with Vitamin C and Alkaline Ion core removes chlorine, heavy metals, and hard water minerals for softer hair and glowing skin.",
  alternates: {
    canonical: href,
  },
};

const waterProblems = [
  {
    icon: Droplets,
    title: "Chlorine strips the scalp barrier",
    description:
      "Oxidizes the natural lipids that keep skin calm — causing the stubborn itch, flakes, and tightness you usually blame on shampoo.",
  },
  {
    icon: Sparkles,
    title: "Minerals and metals coat the strand",
    description:
      "Mineral buildup dulls shine, weighs fine hair down, and makes it snap at the brush instead of bending naturally.",
  },
  {
    icon: ShieldCheck,
    title: "An irritated scalp sheds more",
    description:
      "Inflammation shortens the follicular growth phase. Treating the water is the lowest-effort, highest-impact change you can make for it.",
  },
];

const installationSteps = [
  {
    image: kiierrAsset("71d77fc8-4b9b-47cd-89e1-df9ab64d6e4d"),
    alt: "Hand wrapping Teflon tape around exposed shower arm threads",
    step: "1",
    title: "Remove the old head, wrap the tape",
    description: "Twist off your existing showerhead by hand, then wrap two turns of the included Teflon tape around the exposed threads.",
  },
  {
    image: kiierrAsset("22d27025-f5c2-4473-80fb-d4786e094e77"),
    alt: "Threading the Buudy showerhead onto the shower arm",
    step: "2",
    title: "Screw on Buudy Filtered Showerhead",
    description: "Insert the leak-proof rubber O-ring seal, thread the showerhead onto the arm, and hand-tighten until snug. No wrench needed.",
  },
  {
    image: kiierrAsset("cbbb66b3-073d-43b5-9258-7a9c2f81c151"),
    alt: "Water streaming from the newly installed showerhead",
    step: "3",
    title: "Run it for 60 seconds",
    description: "Turn on the shower for 60 seconds to prime and activate the 20-stage filter media. Then shower like you always do.",
  },
];

const ugcCards = [
  {
    image: kiierrAsset("ada78cfc-a1d4-4764-850e-8e881c778f3a"),
    quote: "Less hair in the drain by week three. I was honestly not expecting that big of a difference.",
    author: "Maya R.",
    badge: "Verified Buyer",
  },
  {
    image: kiierrAsset("64afdf32-f6e6-427f-b9c2-8bdd7034a3b6"),
    quote: "Scalp stopped itching after the first week. Easiest upgrade I've made for my hair health.",
    author: "Daniel K.",
    badge: "Verified Buyer",
  },
  {
    image: kiierrAsset("28bb7c76-c3fb-4cfa-82ca-b019654a85c1"),
    quote: "My blonde color lasts so much longer between salon visits without turning brassy. Pressure is amazing.",
    author: "Priya S.",
    badge: "Verified Buyer",
  },
  {
    image: kiierrAsset("bc2d11e0-9f08-4d72-ac02-c9682bd0c860"),
    quote: "Two minutes, no tools. Easiest bathroom upgrade I've ever installed, and my skin feels completely hydrated.",
    author: "Tom W.",
    badge: "Verified Buyer",
  },
];

const featuredReviewQuotes = [
  {
    title: "Finally, a filter that doesn't kill water pressure",
    body: "Tried two other shower filters that turned my morning shower into a weak drizzle. This one feels stronger than my old standard head and my hair is noticeably softer within days.",
    author: "Lauren M.",
    location: "London, UK",
  },
  {
    title: "Part of my daily wellness routine now",
    body: "Adding this was the first thing that calmed the flaking and redness around my hairline. I wish I had started filtering my shower water years ago.",
    author: "Marcus D.",
    location: "Manchester, UK",
  },
  {
    title: "My hair colorist asked what I changed",
    body: "Six weeks in and my color hasn't gone brassy at all, my scalp stopped flaking, and I'm pulling way less hair out of the drain. Install took two minutes.",
    author: "Elena V.",
    location: "Edinburgh, UK",
  },
];

const faqs = [
  {
    question: "Will it lower my water pressure?",
    answer:
      "No — most customers report it actually feels stronger. The face features precision laser-cut micro-nozzles engineered to maintain strong, invigorating water velocity while ensuring water flows evenly through all 20 stages of filtration media without restriction.",
  },
  {
    question: "How often do I replace the filter cartridge?",
    answer:
      "Every 90 days, or about 10,000 gallons — sooner if your household showers multiple times a day. The Holiday Sale bundle includes 3 total cartridges (9 months of pure filtered water). Swapping a cartridge takes about 30 seconds: simply twist open the housing, pop in the fresh cartridge, and hand-tighten.",
  },
  {
    question: "Is it safe for color-treated or keratin-treated hair?",
    answer:
      "It is significantly better for it. Chlorine and heavy copper ions are the primary culprits behind color fading, brassiness, and keratin breakdown. Removing them keeps salon color vibrant, glossy, and prevents costly treatments from washing down the drain.",
  },
  {
    question: "Does it soften hard water?",
    answer:
      "Yes. While not a bulky whole-house salt softener, the 20-stage cartridge actively conditions hard water. Tourmaline, maifan stone, and magnetic softening ceramic balls condition calcium and magnesium minerals so water feels silky, lathers easily, and rinses completely clean from your skin and hair.",
  },
  {
    question: "Will it fit my shower?",
    answer:
      "Almost certainly. It is engineered with a standard G 1/2\" universal threaded connection that screws directly onto standard fixed shower arms across the UK and Europe. No tools or plumbing modifications required.",
  },
  {
    question: "What is included in the Holiday Sale bundle?",
    answer:
      "You receive the complete Buudy Filtered Showerhead in mirror-polished chrome, 1 pre-installed 20-stage filter cartridge, 2 additional replacement cartridges (9 months total supply), plumber's Teflon seal tape, and a leak-proof rubber O-ring.",
  },
];

export default function BuudyShowerHeadPage() {
  return (
    <article className="bg-[var(--cream)]">
      
      {/* SECTION 1: Product Hero Section */}
      <section
        id="product-hero"
        className="buudy-section bg-[var(--cream)] [overflow-anchor:none] pt-3 pb-8 sm:pt-6 sm:pb-10 lg:pb-12"
        style={{ overflowX: "clip", overflowY: "visible" }}
        aria-labelledby="shower-head-title"
      >
        <div className="buudy-glow -left-20 -top-24 h-[500px] w-[500px] bg-[#f4a17b] pointer-events-none" />
        <div className="buudy-glow -right-24 top-52 h-[560px] w-[560px] bg-[#a05080] pointer-events-none" />

        <div className="buudy-wrap relative z-10 grid gap-8 [overflow-anchor:none] lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[1.02fr_1fr] xl:gap-12">
          
          {/* Sticky Gallery Column */}
          <div className="lg:sticky lg:top-6 lg:self-start w-full">
            <OmniluxProductGallery images={gallery} hasGifts={false} isMask={false} />
          </div>

          {/* Scrolling Product Details Column */}
          <div className="w-full [overflow-anchor:none] pb-2 lg:pt-2">
            
            {/* Social Proof & Rating Bar */}
            <a
              href="#reviews"
              className="flex flex-wrap items-center gap-3 no-underline hover:no-underline cursor-pointer"
            >
              <div
                className="text-xl sm:text-2xl leading-none text-[var(--gold)]"
                aria-hidden
              >
                ★★★★★
              </div>
              <span className="font-sans text-sm sm:text-base font-medium text-[var(--plum)] bg-[rgba(184,149,86,.18)] px-2.5 py-0.5 rounded-md">
                4.9 · TRUSTED BY 10,000+ CUSTOMERS
              </span>
            </a>

            {/* Product Title */}
            <h1
              id="shower-head-title"
              className="buudy-heading mt-3 !text-[clamp(2.35rem,5vw,3.8rem)] leading-[1.08]"
            >
              {name}
            </h1>

            {/* Kiierr Sub-Headline */}
            <p className="mt-2 text-base sm:text-lg font-playfair font-medium text-[var(--plum)] leading-snug">
              Healthier hair & skin starts with cleaner water.
            </p>

            {/* Price & Early Black Friday Discount placed directly above bullets */}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Price priceCents={priceCents} compareAtCents={compareAtCents} hideDiscount />
              <EarlyBlackFridaySaleBadge
                discountText={`${percentOff(priceCents, compareAtCents)}% OFF`}
              />
            </div>

            {/* Benefit-Driven Feature Bullets (Kiierr style) */}
            <ul className="mt-4 mb-5 flex flex-col gap-2 pl-0.5">
              {[
                { text: "Reduces chlorine, rust and heavy metals in every rinse", icon: Droplets },
                { text: "Softer, shinier hair and a calmer, less itchy scalp", icon: Sparkles },
                { text: "Protects skin lipid barrier and restores skin-neutral pH", icon: ShieldCheck },
              ].map(({ text, icon: Icon }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 text-[14.5px] font-normal leading-normal text-[var(--plum)] buudy-display"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center text-[var(--gold)]">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            {/* Cyber Monday Bundle Presentation Card */}
            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3.5 sm:p-4 shadow-sm">
              <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-xl border border-[var(--border)]">
                <Image
                  src={kiierrAsset("5b1e0cf2-ae80-4de7-b67d-9cffbd07ea62")}
                  alt="Buudy Filtered Showerhead complete Holiday Sale bundle with extra cartridges"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="buudy-display text-lg leading-tight sm:text-xl text-[var(--plum)]">
                  Holiday Sale Bundle
                </p>
                <p className="mt-1 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                  {showerHeadBundleDescription}
                </p>
              </div>
            </div>

            {/* Delivery Countdown Timer + Add to Cart CTA */}
            <div className="mt-4">
              <ShowerHeadAddToCart />
            </div>

            {/* Social Proof Marquee Carousel (Kiierr style) */}
            <ShowerHeadSocialProofCarousel />

            {/* Product Details Accordion (What's in the box, Specs & fit, Shipping & returns) */}
            <ShowerHeadDetailsAccordion />

          </div>
        </div>
      </section>

      {/* SECTION 2: ColdLife-Inspired Benefits Marquee */}
      <ShowerHeadBenefitsMarquee />

      {/* SECTION 3: Full Interactive Product Reviews Grid */}
      <ProductReviewsSection
        productHandle="buudy-shower-head"
        className="pt-7 pb-10 md:pt-9 md:pb-12"
      />

      {/* SECTION 4: You'll Experience (3-Card Section) */}
      <ShowerHeadExperienceSection />

      {/* SECTION 5: Your Water Isn't Safe (Problem Only) */}
      <ShowerHeadWaterProblemSection />

      {/* SECTION 6: Installs in 2 Minutes */}
      <section
        id="installation"
        className="bg-white scroll-mt-28 py-10 md:py-12"
        aria-labelledby="shower-install-title"
      >
        <div className="buudy-wrap">
          <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
            <p className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
              Tool-Free Setup
            </p>
            <h2
              id="shower-install-title"
              className="buudy-display mt-2 text-[2.15rem] leading-[1.08] md:text-5xl"
            >
              Installs in 2 minutes.{" "}
              <em className="buudy-italic">No plumber, no tools.</em>
            </h2>
            <p className="buudy-copy mt-4 text-sm sm:text-base">
              Fits any standard ½" shower arm. Keep your old showerhead in a drawer — you won&apos;t need it.
            </p>
          </div>

          <ol className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {installationSteps.map(({ image, alt, step, title, description }) => (
              <li
                key={step}
                className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm"
              >
                <div className="relative aspect-4/3 w-full overflow-hidden bg-white">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 1280px) 376px, (min-width: 640px) 33vw, calc(100vw - 32px)"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--plum)] font-sans text-xs font-bold text-[var(--cream)]">
                      {step}
                    </span>
                    <h3 className="buudy-display text-lg font-bold text-[var(--plum)]">
                      {title}
                    </h3>
                  </div>
                  <p className="buudy-copy mt-2 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 7: The Pool Water Problem */}
      <section
        id="why-filter"
        className="buudy-wrap py-10 md:py-12"
        aria-labelledby="why-filter-title"
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch xl:gap-14">
          
          {/* Kiierr Pool Water Visual */}
          <div className="relative min-h-[360px] w-full overflow-hidden rounded-[2rem] border border-[var(--border)] shadow-lg lg:h-full lg:min-h-0">
            <Image
              src={kiierrAsset("18be0aa1-55ed-4f79-95bd-3ad1dbfa09f6")}
              alt="Person in swimming pool illustrating municipal water chlorine levels"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Right Column: Narrative & 3 Problem Cards */}
          <div>
            <p className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
              The Hidden Daily Cause
            </p>
            <h2
              id="why-filter-title"
              className="buudy-display mt-2 text-[2.15rem] leading-[1.1] md:text-[2.75rem]"
            >
              Most people spend 10 minutes a day{" "}
              <em className="buudy-italic">rinsing their scalp in pool water.</em>
            </h2>
            <p className="buudy-copy mt-4 text-sm sm:text-base leading-relaxed">
              Municipal water carries roughly the same chlorine as a swimming pool, plus rust, copper,
              and dissolved minerals. Hot water opens the hair cuticle and skin pores, and all of it goes straight in.
            </p>

            {/* 3 Problem Points */}
            <div className="mt-8 space-y-5">
              {waterProblems.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4 items-start">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--card)] text-[var(--gold)] border border-[var(--border)] shadow-2xs">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-[var(--plum)] sm:text-xl leading-snug">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 8: 20-Stage Vertical Capsule Interactive Section */}
      <ShowerHeadFiltration className="!py-10 md:!py-12" />

      {/* SECTION 9: Dermatologist Perspective (Dr. Debra Shelby) */}
      <section
        id="clinical-verdict"
        className="buudy-wrap py-10 md:py-12"
        aria-labelledby="dermatologist-verdict-title"
      >
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[var(--card)] p-8 sm:p-12 md:p-16 relative">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-full border-2 border-[var(--gold)]/40 shadow-md">
              <Image
                src={kiierrAsset("17c60628-f542-4388-a82e-b98e5af55194")}
                alt="Dr. Debra Shelby Board-Certified Dermatologist"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="font-serif text-5xl leading-none text-[var(--gold)]" aria-hidden="true">
                “
              </span>
              <blockquote
                id="dermatologist-verdict-title"
                className="text-lg sm:text-2xl font-playfair italic leading-relaxed text-[var(--plum)]"
              >
                Chlorine is an oxidant. Rinsing in it every day quietly strips the lipid barrier that keeps
                a scalp calm. For patients worried about shedding, filtering the shower is the easiest change
                I recommend — and the one they actually stick with.
              </blockquote>
              <div className="mt-6 border-t border-[var(--border)] pt-4">
                <p className="font-bold text-base sm:text-lg text-[var(--plum)]">Dr. Debra Shelby</p>
                <p className="text-sm sm:text-base text-[var(--muted)]">
                  Board-certified dermatologist
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Real Customer UGC & Testimonials */}
      <section
        id="customer-proof"
        className="bg-white py-10 md:py-12"
        aria-label="Customer Experiences"
      >
        <div className="buudy-wrap">
          <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
            <p className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
              Verified Daily Experiences
            </p>
            <h2 className="buudy-display mt-2 text-[2.15rem] leading-[1.08] md:text-5xl">
              See how real customers use it <em className="buudy-italic">every day.</em>
            </h2>
            <div className="mt-4 flex items-center justify-center gap-2">
              <div className="flex text-[var(--gold)]">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={18} fill="currentColor" stroke="none" />
                ))}
              </div>
              <span className="font-bold text-[var(--plum)]">{avgRatingDisplay} / 5.0</span>
              <span className="text-[var(--muted)]">·</span>
              <span className="text-sm sm:text-base font-semibold text-[var(--muted)]">
                {fiveStarPercentDisplay}% rate it 5 stars · {totalReviewsDisplay} reviews
              </span>
            </div>
          </div>

          {/* 4 UGC Photo Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ugcCards.map(({ image, quote, author, badge }) => (
              <div
                key={author}
                className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm transition-transform hover:-translate-y-1 duration-200"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--cream)]">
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

          {/* 3 Highlight In-Depth Review Quotes */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredReviewQuotes.map(({ title, body, author, location }) => (
              <div
                key={author}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex text-[var(--gold)] mb-3">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={15} fill="currentColor" stroke="none" />
                    ))}
                  </div>
                  <h4 className="font-playfair text-base sm:text-lg font-bold text-[var(--plum)] leading-snug">
                    {title}
                  </h4>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                    {body}
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)] flex justify-between">
                  <span className="font-bold text-[var(--plum)]">{author}</span>
                  <span>{location} · Verified Buyer</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: FAQ Section ("Before you decide") */}
      <FAQSection faqs={faqs} className="py-10 md:py-12" />

      {/* SECTION 12: Sticky Floating Add to Cart */}
      <StickyAddToCart product={showerHeadCartProduct} />

    </article>
  );
}
