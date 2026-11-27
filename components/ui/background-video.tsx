"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { VideoSource } from "@/lib/media";

type BackgroundVideoProps = {
  /** Ordered sources, smallest/most modern first. */
  sources: VideoSource[];
  /** First frame of the footage, statically imported (enables the blur placeholder). */
  poster: StaticImageData;
  /** Overlay layers (gradients) rendered above the media, below the controls. */
  children?: ReactNode;
  /** Positioning for the pause/play control. */
  controlsClassName?: string;
};

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/** Data-saver on, or a connection too slow to stream video comfortably. */
function prefersNoVideo(): boolean {
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  if (!connection) return false; // API is Chromium-only; others always get video
  return Boolean(connection.saveData) || /(^|-)2g$/.test(connection.effectiveType ?? "");
}

/**
 * Decorative, muted, looping background video that autoplays on load.
 *
 * Loading is layered so the area is never empty:
 * 1. Blur placeholder — inlined in the HTML by next/image, paints instantly.
 * 2. Poster — optimised AVIF/WebP of the first frame, preloaded at high priority.
 * 3. Video — transparent until its first frame decodes, and that frame matches
 *    the poster, so the hand-off is seamless. Needs no JavaScript to appear.
 *
 * Behaviour:
 * - Skipped entirely on data-saver / 2G connections (poster stays).
 * - Stops for `prefers-reduced-motion: reduce` (poster only; visitor can press play).
 * - Pauses when scrolled out of view; resumes unless the visitor paused it.
 * - Visible pause/play control (WCAG 2.2.2: moving content longer than 5 s).
 */
export function BackgroundVideo({
  sources,
  poster,
  children,
  controlsClassName = "right-5 bottom-5 sm:right-8",
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true; // required for autoplay; set as a property for reliability

    if (prefersNoVideo()) {
      // `autoPlay` may already have started a download: stop it and release it.
      video.pause();
      video.querySelectorAll("source").forEach((source) => source.remove());
      video.load();
      const frame = requestAnimationFrame(() => setSkipped(true));
      return () => cancelAnimationFrame(frame);
    }

    // The video may have started before React attached its handlers; sync state.
    const sync = requestAnimationFrame(() => setPlaying(!video.paused));

    // `autoPlay` starts the video before hydration; honour reduced motion here.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return () => cancelAnimationFrame(sync);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedByUser.current) {
          video.play().catch(() => {}); // autoplay may be refused; poster stays
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(video);
    return () => {
      cancelAnimationFrame(sync);
      observer.disconnect();
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      pausedByUser.current = false;
      video.play().catch(() => {});
    } else {
      pausedByUser.current = true;
      video.pause();
    }
  };

  return (
    // No stacking context on the root: the control's z-index must compete
    // with the page content that sits above the media.
    <div className="absolute inset-0 overflow-hidden">
      <div className="scroll-drift absolute inset-0">
        <Image src={poster} alt="" fill preload sizes="100vw" placeholder="blur" className="object-cover" />
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          // Safety net: if a browser ignores `loop`, restart from the top.
          onEnded={(event) => {
            const video = event.currentTarget;
            video.currentTime = 0;
            if (!pausedByUser.current) video.play().catch(() => {});
          }}
        >
          {sources.map((source) => (
            <source key={source.src} src={source.src} type={source.type} media={source.media} />
          ))}
        </video>
      </div>

      {children}

      {!skipped && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className={`absolute z-20 grid size-10 place-items-center rounded-full border border-line bg-ink/40 backdrop-blur-sm transition-colors duration-(--duration-fast) hover:border-fg ${controlsClassName}`}
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true" focusable="false">
            {playing ? <path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" /> : <path d="M4.5 2.5v11l9-5.5z" />}
          </svg>
        </button>
      )}
    </div>
  );
}
