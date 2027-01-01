"use client";

import { useRef, useState } from "react";

const SHOWER_HEAD_EXPERT_VIDEO = {
  src: "/videos/shower-head/buudy-filtered-showerhead-dermatology-expert-review-uk.mp4",
  poster: "/videos/shower-head/buudy-filtered-showerhead-dermatology-expert-review-uk-poster.jpg?v=2",
  alt: "Doctor and dermatology researcher reviewing how the Buudy 25-stage filtered showerhead reduces chlorine for healthier skin and hair in the UK",
};

export function ShowerHeadExpertSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      className="buudy-section bg-[var(--cream)] py-10 md:py-12"
      id="expert"
      aria-labelledby="shower-expert-title"
    >
      <div className="buudy-wrap grid items-center gap-6 md:gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div className="relative order-1 mx-auto w-full max-w-[360px] lg:order-1 lg:max-w-[400px]">
          <div className="relative overflow-hidden rounded-[18px] border border-[rgba(58,31,61,.12)] bg-[var(--ink)]">
            <video
              aria-label={SHOWER_HEAD_EXPERT_VIDEO.alt}
              className="block aspect-[9/16] w-full object-cover object-center"
              playsInline
              poster={SHOWER_HEAD_EXPERT_VIDEO.poster}
              preload="none"
              ref={videoRef}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onClick={togglePlay}
            >
              <source src={SHOWER_HEAD_EXPERT_VIDEO.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Play/Pause Overlay Button */}
            <button
              type="button"
              onClick={togglePlay}
              className={`absolute inset-0 flex cursor-pointer items-center justify-center bg-transparent transition-all duration-300 ${
                isPlaying ? "opacity-0 hover:opacity-100" : "opacity-100"
              }`}
              aria-label={isPlaying ? "Pause Buudy expert review video" : "Play Buudy expert review video"}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-[var(--plum)] shadow-lg transition-transform hover:scale-110 active:scale-95">
                {isPlaying ? (
                  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6 translate-x-0.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </div>
            </button>
          </div>
        </div>

        <div className="order-2 lg:order-2">
          <p className="buudy-eyebrow">Expert</p>
          <h2
            id="shower-expert-title"
            className="buudy-display mt-2 text-[2.15rem] leading-tight text-[var(--plum)] md:text-5xl"
          >
            Is a Filtered Showerhead{" "}
            <em className="buudy-italic">Worth It?</em>
          </h2>
          <p className="buudy-display mt-2 text-xl italic text-[var(--plum-soft)]">
            Doctor &amp; Dermatology Researcher Breakdown
          </p>
          <div className="buudy-copy mt-4 space-y-3 text-sm sm:text-base">
            <p>
              Chlorine is added to UK tap water to keep it safe — yet in a hot
              daily shower, chlorine and dissolved minerals can contribute to
              dryness, scalp irritation, and stripped natural moisture.
            </p>
            <p>
              In this breakdown, a doctor and dermatology researcher looks at
              how filtered showerheads are designed to reduce chlorine at the
              source, and why shower water quality deserves a place alongside
              your everyday cleanser, serum, and moisturiser.
            </p>
            <p>
              Engineered with a 25-stage Vitamin C and Alkaline Ion core, the
              Buudy Filtered Showerhead fits any standard G 1/2&quot; UK shower
              arm in two minutes — making cleaner shower water the simplest
              first step in your routine.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
