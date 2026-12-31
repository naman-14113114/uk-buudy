"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";

export type ShowerHeadReviewVideo = {
  id: string;
  src: string;
  fullSrc: string;
  poster: string;
  alt: string;
};

export const SHOWER_HEAD_REVIEW_VIDEOS: ShowerHeadReviewVideo[] = [
  {
    id: "chlorine-removal-review",
    src: "/videos/shower-head/buudy-chlorine-removal-showerhead-review-uk-preview.mp4",
    fullSrc: "/videos/shower-head/buudy-chlorine-removal-showerhead-review-uk.mp4",
    poster: "/videos/shower-head/buudy-chlorine-removal-showerhead-review-uk-poster.jpg",
    alt: "Customer showering under the Buudy filtered showerhead showing chlorine-free water spray in the UK",
  },
  {
    id: "hard-water-skin-hair-tip",
    src: "/videos/shower-head/buudy-shower-head-hard-water-skin-hair-tip-uk-preview.mp4",
    fullSrc: "/videos/shower-head/buudy-shower-head-hard-water-skin-hair-tip-uk.mp4",
    poster: "/videos/shower-head/buudy-shower-head-hard-water-skin-hair-tip-uk-poster.jpg",
    alt: "Close-up of the Buudy chrome filtered showerhead spray face and hard water shower upgrade",
  },
  {
    id: "25-stage-install-water-pressure",
    src: "/videos/shower-head/buudy-25-stage-showerhead-install-water-pressure-uk-preview.mp4",
    fullSrc: "/videos/shower-head/buudy-25-stage-showerhead-install-water-pressure-uk.mp4",
    poster: "/videos/shower-head/buudy-25-stage-showerhead-install-water-pressure-uk-poster.jpg",
    alt: "Installing the Buudy 25-stage filtered showerhead and testing high water pressure on curly hair",
  },
  {
    id: "scalp-hair-benefits",
    src: "/videos/shower-head/buudy-filtered-showerhead-scalp-hair-benefits-uk-preview.mp4",
    fullSrc: "/videos/shower-head/buudy-filtered-showerhead-scalp-hair-benefits-uk.mp4",
    poster: "/videos/shower-head/buudy-filtered-showerhead-scalp-hair-benefits-uk-poster.jpg",
    alt: "Buudy filtered showerhead spraying water showcasing smoother skin, shinier hair, and calmer scalp benefits",
  },
  {
    id: "tool-free-installation",
    src: "/videos/shower-head/buudy-tool-free-filtered-showerhead-installation-uk-preview.mp4",
    fullSrc: "/videos/shower-head/buudy-tool-free-filtered-showerhead-installation-uk.mp4",
    poster: "/videos/shower-head/buudy-tool-free-filtered-showerhead-installation-uk-poster.jpg",
    alt: "Two-minute tool-free installation of the Buudy chrome filtered showerhead onto a standard shower arm",
  },
  {
    id: "hair-wash-routine",
    src: "/videos/shower-head/buudy-shower-filter-hair-wash-routine-uk-preview.mp4",
    fullSrc: "/videos/shower-head/buudy-shower-filter-hair-wash-routine-uk.mp4",
    poster: "/videos/shower-head/buudy-shower-filter-hair-wash-routine-uk-poster.jpg",
    alt: "UK customer washing long hair beneath the Buudy filtered showerhead for softer, glossier strands",
  },
  {
    id: "high-pressure-experience",
    src: "/videos/shower-head/buudy-high-pressure-filtered-shower-experience-uk-preview.mp4",
    fullSrc: "/videos/shower-head/buudy-high-pressure-filtered-shower-experience-uk.mp4",
    poster: "/videos/shower-head/buudy-high-pressure-filtered-shower-experience-uk-poster.jpg",
    alt: "Overhead view of the Buudy high-pressure filtered showerhead rinse in a home bathroom",
  },
  {
    id: "real-results-uk",
    src: "/videos/shower-head/buudy-filtered-showerhead-real-results-uk-preview.mp4",
    fullSrc: "/videos/shower-head/buudy-filtered-showerhead-real-results-uk.mp4",
    poster: "/videos/shower-head/buudy-filtered-showerhead-real-results-uk-poster.jpg",
    alt: "Real customer daily shower rinse and review with the Buudy 25-stage filtered showerhead",
  },
];

const NUM_SETS = 2;
const LOOPED_VIDEOS = Array.from({ length: NUM_SETS }, () => SHOWER_HEAD_REVIEW_VIDEOS).flat();

const warmedFullVideos = new Set<string>();
const queuedFullVideos = new Set<string>();
const activeWarmers = new Map<string, HTMLVideoElement>();
const fullVideoQueue: string[] = [];
const previewVideoPromises = new Map<string, Promise<void>>();

type NavigatorWithConnection = Navigator & {
  connection?: {
    effectiveType?: string;
    saveData?: boolean;
  };
};

function canWarmFullVideo() {
  if (typeof navigator === "undefined") return false;
  const connection = (navigator as NavigatorWithConnection).connection;
  const effectiveType = connection?.effectiveType?.toLowerCase();

  return (
    !connection?.saveData &&
    effectiveType !== "slow-2g" &&
    effectiveType !== "2g"
  );
}

function drainFullVideoQueue() {
  if (typeof window === "undefined" || !canWarmFullVideo()) return;

  const concurrency = window.matchMedia("(max-width: 767px)").matches ? 1 : 2;
  while (activeWarmers.size < concurrency && fullVideoQueue.length > 0) {
    const src = fullVideoQueue.shift();
    if (!src) break;

    queuedFullVideos.delete(src);
    if (warmedFullVideos.has(src) || activeWarmers.has(src)) continue;

    const warmer = document.createElement("video");
    warmer.muted = true;
    warmer.playsInline = true;
    warmer.preload = "auto";
    warmer.src = src;
    activeWarmers.set(src, warmer);

    const finish = () => {
      warmedFullVideos.add(src);
      activeWarmers.delete(src);
      drainFullVideoQueue();
    };

    warmer.addEventListener("canplay", finish, { once: true });
    warmer.addEventListener("error", finish, { once: true });
    warmer.load();
  }
}

function warmFullVideo(src?: string, immediate = false) {
  if (
    !src ||
    !canWarmFullVideo() ||
    warmedFullVideos.has(src) ||
    activeWarmers.has(src) ||
    queuedFullVideos.has(src)
  ) {
    return;
  }

  queuedFullVideos.add(src);
  if (immediate) fullVideoQueue.unshift(src);
  else fullVideoQueue.push(src);
  drainFullVideoQueue();
}

function preparePreviewVideo(video: ShowerHeadReviewVideo) {
  if (typeof window === "undefined") return Promise.resolve();

  const cached = previewVideoPromises.get(video.src);
  if (cached) return cached;

  const promise = new Promise<void>((resolve) => {
    const preview = document.createElement("video");
    const settle = () => resolve();

    preview.muted = true;
    preview.playsInline = true;
    preview.preload = "auto";
    preview.addEventListener("loadeddata", settle, { once: true });
    preview.addEventListener("error", settle, { once: true });
    preview.src = video.src;
    preview.load();

    if (preview.readyState >= 2) settle();
  });

  previewVideoPromises.set(video.src, promise);
  return promise;
}

function ShowerHeadVideoCard({
  video,
  hasEnteredView,
  isInSectionView,
  onClick,
}: {
  video: ShowerHeadReviewVideo;
  hasEnteredView: boolean;
  isInSectionView: boolean;
  onClick: (video: ShowerHeadReviewVideo) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasPlayableFrame, setHasPlayableFrame] = useState(false);

  const playWhenReady = useCallback(() => {
    setHasPlayableFrame(true);
    if (isInSectionView) {
      videoRef.current?.play().catch(() => undefined);
    }
  }, [isInSectionView]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !hasEnteredView) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.playsInline = true;

    const startPlayback = () => {
      setHasPlayableFrame(true);
      if (isInSectionView) {
        videoEl.play().catch(() => undefined);
      } else {
        videoEl.pause();
      }
    };

    let retryTimer: number | undefined;
    if (videoEl.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      startPlayback();
    } else if (isInSectionView) {
      videoEl.addEventListener("canplay", startPlayback);
      videoEl.addEventListener("loadeddata", startPlayback);
      videoEl.load();
      retryTimer = window.setTimeout(() => {
        videoEl.play().catch(() => undefined);
      }, 0);
    }

    return () => {
      if (retryTimer !== undefined) window.clearTimeout(retryTimer);
      videoEl.removeEventListener("canplay", startPlayback);
      videoEl.removeEventListener("loadeddata", startPlayback);
    };
  }, [hasEnteredView, isInSectionView, video.src]);

  return (
    <article
      className="group relative aspect-[9/16] w-40 flex-none cursor-pointer overflow-hidden rounded-[18px] border border-[var(--border)]/70 bg-[var(--ink)] shadow-[0_14px_30px_-20px_rgba(45,19,44,0.42)] transition duration-200 hover:-translate-y-1 md:w-52 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
      onClick={() => onClick(video)}
      onFocus={() => warmFullVideo(video.fullSrc, true)}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onClick(video);
      }}
      onMouseEnter={() => {
        setIsHovered(true);
        warmFullVideo(video.fullSrc, true);
      }}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => warmFullVideo(video.fullSrc, true)}
      role="button"
      tabIndex={0}
      aria-label={`Play customer video: ${video.alt}`}
    >
      <video
        aria-label={video.alt}
        className="pointer-events-none h-full w-full object-cover"
        disablePictureInPicture
        loop
        autoPlay={isInSectionView}
        muted
        onCanPlay={playWhenReady}
        onLoadedData={playWhenReady}
        playsInline
        poster={video.poster}
        preload={hasEnteredView ? "auto" : "metadata"}
        ref={(el) => {
          if (el) {
            el.defaultMuted = true;
            el.muted = true;
          }
          videoRef.current = el;
        }}
        src={hasEnteredView ? video.src : undefined}
      >
        Your browser does not support the video tag.
      </video>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-300 ${
          hasPlayableFrame ? "opacity-0" : "opacity-100"
        }`}
        style={{ backgroundImage: `url("${video.poster}")` }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[rgba(45,19,44,0.42)] to-transparent"
      />

      {/* Hover Play Button Overlay (Muuhu interaction, Buudy theme) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(247,241,232,0.92)] text-[var(--plum)] shadow-[0_6px_18px_rgba(45,19,44,0.28)] ring-1 ring-[rgba(184,149,86,0.48)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 md:h-14 md:w-14">
          <Play className="ml-0.5 h-5 w-5 fill-current md:h-6 md:w-6" strokeWidth={1.6} />
        </div>
      </div>
    </article>
  );
}

export function ShowerHeadVideoCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isInSectionView, setIsInSectionView] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<ShowerHeadReviewVideo | null>(null);
  const [modalSrc, setModalSrc] = useState<string | null>(null);
  const navigationRequestRef = useRef(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInSectionView(entry.isIntersecting);
        if (entry.isIntersecting) setHasEnteredView(true);
      },
      { rootMargin: "500px 0px", threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const selectedIndex = selectedVideo
    ? SHOWER_HEAD_REVIEW_VIDEOS.findIndex((video) => video.id === selectedVideo.id)
    : -1;

  const openVideo = useCallback((video: ShowerHeadReviewVideo) => {
    const requestId = navigationRequestRef.current + 1;
    navigationRequestRef.current = requestId;
    warmFullVideo(video.fullSrc, true);
    setModalSrc(warmedFullVideos.has(video.fullSrc) ? video.fullSrc : video.src);
    setSelectedVideo(video);

    if (!warmedFullVideos.has(video.fullSrc)) {
      void preparePreviewVideo(video).then(() => {
        if (navigationRequestRef.current !== requestId) return;
        setModalSrc((current) => current ?? video.src);
      });
    }
  }, []);

  const closeModal = useCallback(() => {
    setSelectedVideo(null);
    setModalSrc(null);
  }, []);

  const handlePrev = useCallback(() => {
    if (selectedIndex === -1) return;
    const nextVideo =
      selectedIndex > 0
        ? SHOWER_HEAD_REVIEW_VIDEOS[selectedIndex - 1]
        : SHOWER_HEAD_REVIEW_VIDEOS[SHOWER_HEAD_REVIEW_VIDEOS.length - 1];
    openVideo(nextVideo);
  }, [openVideo, selectedIndex]);

  const handleNext = useCallback(() => {
    if (selectedIndex === -1) return;
    const nextVideo =
      selectedIndex < SHOWER_HEAD_REVIEW_VIDEOS.length - 1
        ? SHOWER_HEAD_REVIEW_VIDEOS[selectedIndex + 1]
        : SHOWER_HEAD_REVIEW_VIDEOS[0];
    openVideo(nextVideo);
  }, [openVideo, selectedIndex]);

  useEffect(() => {
    if (!selectedVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
      else if (event.key === "ArrowLeft") handlePrev();
      else if (event.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedVideo, closeModal, handlePrev, handleNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;

    if (distance > 50) handleNext();
    else if (distance < -50) handlePrev();

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      id="customer-video-reviews"
      ref={sectionRef}
      aria-labelledby="shower-video-reviews-title"
      className="buudy-section overflow-hidden bg-[var(--cream)] pt-7 pb-10 md:pt-9 md:pb-12"
    >
      <style>{`
        @keyframes buudy-vr-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .buudy-vr-track {
          animation: buudy-vr-scroll 34s linear infinite;
          will-change: transform;
        }
        .buudy-vr-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .buudy-vr-track {
            animation: none;
          }
        }
      `}</style>

      <div className="buudy-wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
            Real Customers
          </p>
          <h2
            id="shower-video-reviews-title"
            className="buudy-display mt-2 text-[2.15rem] leading-[1.08] text-[var(--plum)] md:text-5xl"
          >
            Buudy <em className="buudy-italic">reviews</em> &amp; real results
          </h2>
        </div>

        <div className="relative mx-auto mt-7 w-full max-w-[1400px] overflow-hidden pb-3 pt-1 md:mt-10 md:pb-5">
          <div className="buudy-vr-track flex w-max gap-4">
            {LOOPED_VIDEOS.map((video, index) => (
              <ShowerHeadVideoCard
                key={`${video.id}-${index}`}
                video={video}
                hasEnteredView={hasEnteredView}
                isInSectionView={isInSectionView}
                onClick={openVideo}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(18,9,20,0.92)] p-4 backdrop-blur-xs"
          onClick={closeModal}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.alt}
        >
          <div
            className="relative flex max-w-full items-center justify-center bg-transparent"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute -left-16 top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[rgba(247,241,232,0.3)] bg-[rgba(247,241,232,0.1)] text-[var(--cream)] transition-all duration-300 hover:bg-[var(--cream)] hover:text-[var(--plum)] md:flex xl:-left-20"
              aria-label="Previous video"
            >
              <ChevronLeft size={28} />
            </button>

            <button
              type="button"
              className="absolute -top-12 right-0 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--cream)] transition-colors hover:text-[var(--gold)] md:-right-12 md:top-0"
              onClick={closeModal}
              aria-label="Close video"
            >
              <X className="h-7 w-7" strokeWidth={2.2} />
            </button>

            <video
              key={`${selectedVideo.id}-${modalSrc}`}
              className="max-h-[90vh] max-w-[calc(100vw-2rem)] rounded-[18px] bg-[var(--ink)] shadow-2xl ring-1 ring-[rgba(184,149,86,0.35)] md:max-w-[calc(100vw-8rem)]"
              src={modalSrc ?? selectedVideo.src}
              controls
              autoPlay
              playsInline
              poster={selectedVideo.poster}
            />

            {modalSrc !== selectedVideo.fullSrc ? (
              <video
                aria-hidden="true"
                className="pointer-events-none absolute h-px w-px opacity-0"
                muted
                onCanPlay={() => setModalSrc(selectedVideo.fullSrc)}
                playsInline
                preload="auto"
                src={selectedVideo.fullSrc}
                tabIndex={-1}
              />
            ) : null}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute -right-16 top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[rgba(247,241,232,0.3)] bg-[rgba(247,241,232,0.1)] text-[var(--cream)] transition-all duration-300 hover:bg-[var(--cream)] hover:text-[var(--plum)] md:flex xl:-right-20"
              aria-label="Next video"
            >
              <ChevronRight size={28} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
