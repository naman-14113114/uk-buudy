"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX, X } from "lucide-react";

type StoryVideo = {
  id: string;
  src: string;
  previewSrc: string;
  poster: string;
  alt: string;
};

const MASK_STORY_VIDEOS: StoryVideo[] = [
  {
    id: "mask-story-4",
    src: "/media/products/buudy-led-mask/videos/buudy-mask-story-4.mp4",
    previewSrc: "/media/products/buudy-led-mask/videos/buudy-mask-story-4-preview.mp4",
    poster: "/media/products/buudy-led-mask/videos/buudy-mask-story-4.webp",
    alt: "Inside Buudy clinical LED skincare story",
  },
  {
    id: "mask-story-1",
    src: "/media/products/buudy-led-mask/videos/buudy-mask-story-1.mp4",
    previewSrc: "/media/products/buudy-led-mask/videos/buudy-mask-story-1-preview.mp4",
    poster: "/media/products/buudy-led-mask/videos/buudy-mask-story-1.webp",
    alt: "Clinician skincare review of the Buudy LED Face Mask",
  },
  {
    id: "mask-story-2",
    src: "/media/products/buudy-led-mask/videos/buudy-mask-story-2.mp4",
    previewSrc: "/media/products/buudy-led-mask/videos/buudy-mask-story-2-preview.mp4",
    poster: "/media/products/buudy-led-mask/videos/buudy-mask-story-2.webp",
    alt: "Specialist walkthrough of Buudy LED Mask benefits",
  },
  {
    id: "mask-story-3",
    src: "/media/products/buudy-led-mask/videos/buudy-mask-story-3.mp4",
    previewSrc: "/media/products/buudy-led-mask/videos/buudy-mask-story-3-preview.mp4",
    poster: "/media/products/buudy-led-mask/videos/buudy-mask-story-3.webp",
    alt: "Real results and daily light therapy routine with Buudy",
  },
];

function StoryVideoPreviewCard({
  index,
  video,
  shouldPlay,
  hasEnteredView,
  onOpen,
}: {
  index: number;
  video: StoryVideo;
  shouldPlay: boolean;
  hasEnteredView: boolean;
  onOpen: (video: StoryVideo) => void;
}) {
  const previewRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;

    if (shouldPlay) {
      el.play().catch(() => undefined);
    } else {
      el.pause();
    }
  }, [shouldPlay, hasEnteredView]);

  return (
    <button
      type="button"
      onClick={() => onOpen(video)}
      aria-label={`Play video ${index + 1}: ${video.alt}`}
      className="group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl border-0 bg-[var(--ink)] p-0 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)] sm:rounded-2xl"
    >
      <video
        aria-hidden="true"
        autoPlay={shouldPlay}
        className="pointer-events-none h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        disablePictureInPicture
        loop
        muted
        playsInline
        poster={video.poster}
        preload={hasEnteredView ? "auto" : "none"}
        ref={(el) => {
          if (el) {
            el.defaultMuted = true;
            el.muted = true;
          }
          previewRef.current = el;
        }}
        src={hasEnteredView ? video.previewSrc : undefined}
        onLoadedData={(e) => {
          if (shouldPlay) {
            e.currentTarget.play().catch(() => undefined);
          }
        }}
        onCanPlay={(e) => {
          if (shouldPlay) {
            e.currentTarget.play().catch(() => undefined);
          }
        }}
      >
        Your browser does not support the video tag.
      </video>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[rgba(18,9,20,0.48)] to-transparent"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-2 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--plum)]/90 text-[var(--cream)] shadow-md ring-1 ring-white/30 transition-transform duration-200 group-hover:scale-105 sm:bottom-2.5 sm:left-2.5 sm:h-8 sm:w-8"
      >
        <Play className="h-3 w-3 translate-x-[0.5px] fill-current sm:h-3.5 sm:w-3.5" />
      </span>
    </button>
  );
}

export function MaskStoryVideos() {
  const [activeVideo, setActiveVideo] = useState<StoryVideo | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) setHasEnteredView(true);
      },
      { rootMargin: "120px 0px", threshold: 0.01 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  const closeModal = useCallback(() => {
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setActiveVideo(null);
    setIsPaused(false);
  }, []);

  const openVideo = (video: StoryVideo) => {
    setActiveVideo(video);
    setIsPaused(false);
    setIsMuted(false);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !activeVideo) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.muted = false;
      videoEl.currentTime = 0;
      const playPromise = videoEl.play();
      if (playPromise) {
        playPromise.catch(() => {
          // If browser blocks unmuted play, fall back to muted playback rather than failing silently.
          videoEl.muted = true;
          setIsMuted(true);
          videoEl.play().catch(() => {
            setIsPaused(true);
          });
        });
      }
    }
  }, [activeVideo]);

  const togglePlayPause = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.paused) {
      videoEl.play().catch(() => {});
      setIsPaused(false);
    } else {
      videoEl.pause();
      setIsPaused(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const nextMuted = !videoEl.muted;
    videoEl.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const isOutsideFrame = (clientX: number, clientY: number) => {
    const frame = frameRef.current;
    if (!frame) return true;
    const rect = frame.getBoundingClientRect();
    return (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    );
  };

  const shouldPlayPreviews = isInView && !activeVideo;

  return (
    <>
      <div
        ref={gridRef}
        className="mt-4 grid grid-cols-4 gap-2 sm:gap-3"
        data-testid="mask-story-videos"
      >
        {MASK_STORY_VIDEOS.map((video, index) => (
          <StoryVideoPreviewCard
            key={video.id}
            index={index}
            video={video}
            shouldPlay={shouldPlayPreviews}
            hasEnteredView={hasEnteredView}
            onOpen={openVideo}
          />
        ))}
      </div>

      {/* Native <dialog> with closedby="any" + pointer fallback for Safari/older browsers */}
      <dialog
        ref={dialogRef}
        aria-label={activeVideo ? activeVideo.alt : "Product video player"}
        className="buudy-video-dialog m-auto max-h-none max-w-none border-0 bg-transparent p-0 outline-none"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => {
          const videoEl = videoRef.current;
          if (videoEl) {
            videoEl.pause();
            videoEl.currentTime = 0;
          }
          setActiveVideo(null);
          setIsPaused(false);
        }}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutsideFrame(e.clientX, e.clientY);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutsideFrame(e.clientX, e.clientY)) {
            closeModal();
          }
          pressedOutsideRef.current = false;
        }}
      >
        {activeVideo && (
          <div
            ref={frameRef}
            onClick={togglePlayPause}
            className="relative aspect-[9/16] w-[min(calc(100vw-32px),calc(84dvh*9/16),390px)] cursor-pointer overflow-hidden rounded-2xl bg-[var(--ink)] shadow-2xl ring-1 ring-white/15 select-none"
            data-testid="mask-story-video-modal"
          >
            <video
              ref={videoRef}
              src={activeVideo.src}
              poster={activeVideo.poster}
              playsInline
              loop
              preload="auto"
              onPlay={() => setIsPaused(false)}
              onPause={() => setIsPaused(true)}
              className="block h-full w-full object-cover"
            >
              Your browser does not support the video tag.
            </video>

            {/* Top-right close cross button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeModal();
              }}
              aria-label="Close video popup"
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[var(--ink)] shadow-md transition hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
            >
              <X className="h-4 w-4" strokeWidth={2.25} />
            </button>

            {/* Center play indicator when paused */}
            {isPaused && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/20"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--plum)]/90 text-[var(--cream)] shadow-lg ring-1 ring-white/30">
                  <Play className="h-6 w-6 translate-x-[1px] fill-current" />
                </span>
              </div>
            )}

            {/* Bottom-right mute/unmute toggle (stopPropagation so video click remains play/pause) */}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="absolute right-3 bottom-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
