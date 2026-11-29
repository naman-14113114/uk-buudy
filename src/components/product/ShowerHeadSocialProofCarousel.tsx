"use client";

import Image from "next/image";

interface ProofPhoto {
  id: string;
  src: string;
  alt: string;
}

const proofImages: ProofPhoto[] = [
  {
    id: "photo-1",
    src: "/images/products/shower-head/kiierr/34a89ddd-910d-42ab-9f1c-0fd58797c444.webp",
    alt: "Buudy Filtered Showerhead mounted on chrome shower arm",
  },
  {
    id: "photo-2",
    src: "/images/products/shower-head/kiierr/8164dfc6-5cb3-4ebb-87bc-5493f144ce66.webp",
    alt: "Buudy showerhead active spray pattern demonstration",
  },
  {
    id: "photo-3",
    src: "/images/products/shower-head/kiierr/93dada15-3346-41ca-b392-4066194920e5.webp",
    alt: "High pressure water stream from filtered showerhead",
  },
  {
    id: "photo-4",
    src: "/images/products/shower-head/kiierr/28bb7c76-c3fb-4cfa-82ca-b019654a85c1.webp",
    alt: "Customer holding filtered showerhead showing micro-nozzle face",
  },
  {
    id: "photo-5",
    src: "/images/products/shower-head/kiierr/ab41311b-eee5-47fa-bb19-ed6fea2b34af.webp",
    alt: "Easy DIY screw-on installation onto wall shower arm",
  },
  {
    id: "photo-6",
    src: "/images/products/shower-head/kiierr/bc2d11e0-9f08-4d72-ac02-c9682bd0c860.webp",
    alt: "Adjustable brass swivel ball joint for optimal spray angle",
  },
  {
    id: "photo-7",
    src: "/images/products/shower-head/kiierr/e4de71e6-8c37-4d18-878c-58007d247dad.webp",
    alt: "Customer enjoying clean filtered water shower stream",
  },
];

export function ShowerHeadSocialProofCarousel() {
  return (
    <div className="w-full mt-3">
      {/* Trust & Guarantee indicator matching Kiierr */}
      <div className="flex items-center justify-center gap-3 py-2 text-xs sm:text-[13px] text-[var(--plum)]/80 font-medium">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
          <span>Ships Today</span>
        </div>
        <span className="text-[var(--border)] font-normal" aria-hidden="true">|</span>
        <span>90-Day Money Back Guarantee</span>
      </div>

      {/* Horizontal Customer Photo Carousel / Marquee */}
      <div className="relative w-full overflow-hidden pt-2 pb-3.5 border-y border-[var(--border)]/70">
        {/* Left Gradient Fade */}
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-6 sm:w-10 bg-gradient-to-r from-[var(--cream)] to-transparent"
          aria-hidden="true"
        />
        {/* Right Gradient Fade */}
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-6 sm:w-10 bg-gradient-to-l from-[var(--cream)] to-transparent"
          aria-hidden="true"
        />

        {/* Marquee Track with 2 identical sets for seamless continuous looping */}
        <div className="flex w-max gap-2 sm:gap-2.5 animate-[buudy-marquee_24s_linear_infinite] hover:[animation-play-state:paused]">
          {[...proofImages, ...proofImages].map((img, idx) => (
            <div
              key={`${img.id}-${idx}`}
              className="relative w-[70px] sm:w-[78px] aspect-[312/552] shrink-0 overflow-hidden rounded-[12px] border border-[var(--border)]/70 bg-[var(--card)] shadow-xs transition-transform duration-200 hover:scale-[1.03]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="80px"
                className="object-cover"
                loading="eager"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
