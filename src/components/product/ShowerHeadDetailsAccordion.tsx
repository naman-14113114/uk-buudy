"use client";

import { useState } from "react";
import {
  ChevronDown,
  Ruler,
  Wrench,
  ShieldCheck,
  Package,
  Truck,
  RotateCcw,
} from "lucide-react";

interface AccordionItem {
  id: string;
  eyebrow: string;
  title: string;
  content: React.ReactNode;
}

const items: AccordionItem[] = [
  {
    id: "in-the-box",
    eyebrow: "IN THE BOX",
    title: "Everything you need",
    content: (
      <ul className="grid gap-2 text-sm text-[var(--plum)]">
        {[
          { quantity: "1", label: "Buudy Filtered Showerhead (polished chrome)" },
          { quantity: "1", label: "20-Stage Filter Cartridge (already installed inside)" },
          { quantity: "2", label: "Replacement Filter Cartridges (24h Cyber Monday Extended bundle)" },
          { quantity: "1", label: "Roll of Plumber's Teflon Thread-Seal Tape" },
          { quantity: "1", label: "Quick-Start Installation Card & Rubber O-Ring Seal" },
        ].map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-white px-4 py-2.5"
          >
            <span className="font-mono font-bold text-[var(--gold)]">{item.quantity}</span>
            <span className="font-medium">{item.label}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "specs-and-fit",
    eyebrow: "SPECIFICATIONS",
    title: "Specs & fit",
    content: (
      <dl className="grid gap-2.5 text-sm">
        {[
          { label: "Connection fit", value: "Universal standard ½\" (G 1/2) UK fixed shower arm", icon: Wrench },
          { label: "Spray face diameter", value: "152 mm wide overhead rain coverage", icon: Ruler },
          { label: "Hardware finish", value: "Mirror-polished chrome", icon: ShieldCheck },
          { label: "Filter cartridge life", value: "90 days / ~10,000 gallons per cartridge", icon: Package },
          { label: "Flow velocity", value: "1.8 GPM pressure-balanced micro-nozzle array", icon: Ruler },
        ].map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-1.5 border-b border-[var(--border)]/50 last:border-b-0"
          >
            <dt className="flex items-center gap-2 text-[var(--muted)]">
              <Icon size={14} className="text-[var(--gold)] shrink-0" />
              <span>{label}</span>
            </dt>
            <dd className="font-semibold text-[var(--plum)] sm:text-right">{value}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: "shipping-and-returns",
    eyebrow: "DELIVERY & GUARANTEE",
    title: "Shipping & returns",
    content: (
      <div className="space-y-3 text-sm leading-relaxed text-[var(--muted)]">
        <div className="flex items-start gap-2.5">
          <Truck size={16} className="text-[var(--gold)] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[var(--plum)] font-semibold">Free UK Tracked Delivery:</strong> Orders are dispatched within 24 hours. Delivery transit arrives in 2–3 business days.
          </p>
        </div>
        <div className="flex items-start gap-2.5">
          <RotateCcw size={16} className="text-[var(--gold)] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[var(--plum)] font-semibold">30-Day Satisfaction Guarantee:</strong> Try the Buudy Filtered Showerhead in your shower for 30 days. If your hair and skin don't feel noticeably softer and healthier, return it for a hassle-free refund.
          </p>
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
          <div key={item.id} className="border-b border-[var(--border)] last:border-b-0">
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
                <span className="font-playfair mt-1 block text-xl text-[var(--plum)] font-normal">
                  {item.title}
                </span>
              </span>
              <ChevronDown
                className={`flex-none text-[var(--plum)] transition-transform duration-300 ease-out ${
                  isOpen ? "rotate-180" : ""
                }`}
                size={19}
              />
            </div>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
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
