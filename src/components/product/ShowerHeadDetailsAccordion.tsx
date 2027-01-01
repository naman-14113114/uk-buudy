"use client";

import { useState, type ReactNode } from "react";
import {
  IconChevronDown,
  IconClock,
  IconDiamond,
  IconDroplets,
  IconFilter,
  IconFlask,
  IconGauge,
  IconHomeCheck,
  IconLayersLinked,
  IconPackage,
  IconRotate,
  IconRuler2,
  IconShieldCheck,
  IconShieldHeart,
  IconTool,
  IconTruck,
} from "@tabler/icons-react";

interface AccordionItem {
  id: "unique" | "specs" | "included" | "certifications";
  eyebrow: string;
  title: string;
  content: ReactNode;
}

const uniqueFeatures = [
  {
    title: "25-Stage Filtration Core",
    kicker: "KDF-55, Calcium Sulfite & Vitamin C",
    body: "Multi-layer filtration neutralizes chlorine, chloramines, heavy metals, and pipe sediment even in steaming hot shower water where plain carbon loses efficiency.",
    icon: IconFilter,
  },
  {
    title: "Alkaline Ion & Mineral Conditioning",
    kicker: "Tourmaline, Maifan & Ceramic Media",
    body: "Conditions dissolved calcium and magnesium while gently balancing harsh tap pH toward skin-neutral so hair lathers cleanly and rinses softer without residue.",
    icon: IconDroplets,
  },
  {
    title: "High-Pressure Micro-Nozzles",
    kicker: "1.8 GPM Pressure-Balanced Spray",
    body: "A precision laser-cut 152 mm spray face maintains crisp, invigorating water velocity across all 25 filtration stages with zero pressure drop.",
    icon: IconGauge,
  },
  {
    title: "Scalp & Colour Protection",
    kicker: "Calmer Skin & Longer-Lasting Tone",
    body: "Removing free chlorine and copper buildup helps preserve scalp moisture balance, calm post-shower tightness, and keep salon colour vibrant for longer.",
    icon: IconShieldHeart,
  },
  {
    title: "Mirror-Polished Hardware",
    kicker: "High-Impact ABS & Brass Swivel Joint",
    body: "Crafted with a corrosion-resistant chrome finish, solid directional swivel joint, and stainless mesh pre-screen built for daily humid bathrooms.",
    icon: IconDiamond,
  },
  {
    title: "2-Minute Tool-Free Setup",
    kicker: 'Universal Standard G 1/2" Fitting',
    body: "Twists straight onto standard UK and European fixed shower arms using only the included Teflon tape and leak-proof rubber O-ring — zero plumber or wrench needed.",
    icon: IconTool,
  },
] as const;

const specRows = [
  {
    label: "Filtration architecture",
    value: "25-stage multi-media cartridge",
    icon: IconLayersLinked,
  },
  {
    label: "Active filtration media",
    value: "KDF-55, Vitamin C, Calcium Sulfite & Ceramics",
    icon: IconFlask,
  },
  {
    label: "Spray face diameter",
    value: "152 mm wide rain coverage",
    icon: IconRuler2,
  },
  {
    label: "Flow velocity",
    value: "1.8 GPM high-velocity micro-nozzle array",
    icon: IconGauge,
  },
  {
    label: "Connection fit",
    value: 'Universal standard ½" (G 1/2) fixed arm',
    icon: IconTool,
  },
  {
    label: "Cartridge lifespan",
    value: "~90 days / ~37,850 litres per filter",
    icon: IconClock,
  },
  {
    label: "Finish & construction",
    value: "Mirror-polished chrome (high-impact ABS)",
    icon: IconDiamond,
  },
  {
    label: "New Year Sale bundle supply",
    value: "3 cartridges total (9 months supply)",
    icon: IconPackage,
  },
] as const;

const boxItems = [
  {
    quantity: "1x",
    label: "Buudy Filtered Showerhead (Polished Chrome, 152 mm face)",
  },
  {
    quantity: "1x",
    label: "25-Stage Filter Cartridge",
    tag: "Pre-installed",
  },
  {
    quantity: "1x",
    label: "Extra Replacement 25-Stage Filter Cartridge",
    tag: "Free gift",
  },
  {
    quantity: "1x",
    label: "Buudy Sensitive Scalp Shampoo (400 ml)",
    tag: "Free gift",
  },
  {
    quantity: "1x",
    label: "Buudy Sensitive Skin Face & Body Cleanser (390 ml)",
    tag: "One-time gift",
  },
  {
    quantity: "1x",
    label: "Roll of Plumber's Teflon Thread-Seal Tape",
  },
  {
    quantity: "1x",
    label: "Leak-Proof Rubber O-Ring Flow Seal",
  },
  {
    quantity: "1x",
    label: "Quick-Start 2-Minute Installation Guide",
  },
] as const;

const qualitySignals = [
  { label: "25-stage KDF-55 & Vitamin C media", icon: IconFilter },
  { label: "1.8 GPM pressure-balanced flow", icon: IconGauge },
  { label: 'Universal G 1/2" tool-free fit', icon: IconTool },
  { label: "Rental & home friendly install", icon: IconHomeCheck },
  { label: "Free UK tracked delivery", icon: IconTruck },
  { label: "14-day return & 30-day fault cover", icon: IconRotate },
] as const;

const items: AccordionItem[] = [
  {
    id: "unique",
    eyebrow: "Features",
    title: "What makes our showerhead unique?",
    content: (
      <ul className="grid gap-3">
        {uniqueFeatures.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <li
              key={feature.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[rgba(184,149,86,.12)] text-[var(--gold)]">
                    <Icon size={20} stroke={1.55} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-sans text-sm font-bold text-[var(--plum)]">
                      {feature.title}
                    </p>
                    <p className="font-sans mt-0.5 text-xs italic font-semibold text-[var(--gold)]">
                      {feature.kicker}
                    </p>
                  </div>
                </div>
                <span className="buudy-display text-sm text-[var(--gold)] font-medium self-start mt-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="font-sans mt-1 text-xs leading-5 text-[var(--muted)]">
                {feature.body}
              </p>
            </li>
          );
        })}
      </ul>
    ),
  },
  {
    id: "specs",
    eyebrow: "Specifications",
    title: "The numbers, in detail",
    content: (
      <dl className="grid gap-3">
        {specRows.map(({ label, value, icon: Icon }) => (
          <div
            className="grid grid-cols-[1fr_auto] gap-4 items-center"
            key={label}
          >
            <dt className="flex items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center text-[var(--gold)]">
                <Icon size={15} stroke={1.85} aria-hidden="true" />
              </span>
              <span className="font-sans text-sm font-medium text-[var(--muted)]">
                {label}
              </span>
            </dt>
            <dd className="font-sans text-right text-sm font-semibold leading-5 text-[var(--plum)]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: "included",
    eyebrow: "In the box",
    title: "Everything you need",
    content: (
      <ul className="grid gap-2">
        {boxItems.map((item) => (
          <li
            className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[rgba(247,241,232,.55)] px-4 py-3"
            key={item.label}
          >
            <span className="flex items-center gap-3">
              <span className="buudy-mono text-[var(--gold)]">
                {item.quantity}
              </span>
              <span className="text-sm font-semibold text-[var(--plum)]">
                {item.label}
              </span>
            </span>
            {"tag" in item && item.tag ? (
              <span className="buudy-mono rounded-full bg-[rgba(184,149,86,.18)] px-3 py-1 text-[var(--plum)] shrink-0">
                {item.tag}
              </span>
            ) : null}
          </li>
        ))}
        <li className="pt-1 text-right">
          <a
            href="/products/buudy-replacement-filter"
            className="text-xs font-bold text-[var(--plum)] underline decoration-[var(--gold)] underline-offset-4 hover:text-[var(--gold)]"
          >
            Order Spare 25-Stage Replacement Filters →
          </a>
        </li>
      </ul>
    ),
  },
  {
    id: "certifications",
    eyebrow: "Quality & delivery",
    title: "Standards, fit & shipping",
    content: (
      <div className="space-y-3">
        <ul className="grid gap-2.5 grid-cols-1 sm:grid-cols-2">
          {qualitySignals.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="flex items-center gap-2.5 rounded-xl border border-[rgba(58,31,61,0.08)] bg-[var(--card)] px-3.5 py-3 text-sm font-semibold leading-5 text-[var(--plum)] shadow-[0_1px_3px_rgba(58,31,61,0.02)] transition-all hover:border-[rgba(184,149,86,0.35)]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[rgba(184,149,86,0.12)] text-[var(--gold)]">
                <Icon size={16} stroke={1.85} aria-hidden="true" />
              </span>
              <span className="font-sans text-sm tracking-tight">{label}</span>
            </li>
          ))}
        </ul>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-xs leading-relaxed text-[var(--muted)]">
          <div className="flex items-start gap-2.5">
            <IconShieldCheck
              size={16}
              stroke={1.75}
              className="mt-0.5 shrink-0 text-[var(--gold)]"
              aria-hidden="true"
            />
            <p>
              Orders process within 1–3 business days with free tracked delivery
              across the UK. Unused items qualify for return requests within 14
              days of delivery; faulty or damaged items are covered within 30 days.
            </p>
          </div>
        </div>
      </div>
    ),
  },
];

export function ShowerHeadDetailsAccordion() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  function toggleItem(id: string) {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <section
      aria-label="Product details"
      className="mt-8 rounded-[18px] border border-[var(--border)] bg-[rgba(247,241,232,.64)] px-5"
    >
      {items.map((item) => {
        const isOpen = openItems.has(item.id);
        const contentId = `shower-detail-${item.id}`;

        return (
          <div
            key={item.id}
            className="border-b border-[var(--border)] last:border-b-0"
          >
            <div
              aria-controls={contentId}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-5 py-4 text-left cursor-pointer select-none"
              onClick={() => toggleItem(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleItem(item.id);
                }
              }}
            >
              <span>
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
                  {item.eyebrow}
                </span>
                <span className="font-playfair mt-1 block text-xl text-[var(--plum)]">
                  {item.title}
                </span>
              </span>
              <IconChevronDown
                className={`flex-none text-[var(--plum)] transition-transform duration-300 ease-out ${
                  isOpen ? "rotate-180" : ""
                }`}
                size={19}
                stroke={1.75}
                aria-hidden="true"
              />
            </div>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
              id={contentId}
            >
              <div className="overflow-hidden">
                <div className="pb-5">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
