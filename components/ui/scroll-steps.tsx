"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type ScrollStepsProps = {
  count: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Turns scroll progress through this element into discrete steps.
 *
 * Descendants marked `data-step-item="<index>"` receive:
 * - `data-active` while their step is current;
 * - `--fill` (0–1): how far scrolling has progressed through their step.
 * Descendants marked `data-step-target="<index>"` jump to that step on click.
 *
 * Writes straight to the DOM (no React state), once per animation frame.
 * Styling decides what the step means: the element must be taller than the
 * viewport (e.g. a sticky stage inside a tall track) for progress to move.
 */
export function ScrollSteps({ count, className, style, children }: ScrollStepsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    const items = Array.from(track.querySelectorAll<HTMLElement>("[data-step-item]"));
    let frame = 0;

    const progress = () => {
      const { top, height } = track.getBoundingClientRect();
      const range = height - window.innerHeight;
      return range > 0 ? clamp(-top / range) : 0;
    };

    const update = () => {
      frame = 0;
      const p = progress();
      const step = Math.min(count - 1, Math.floor(p * count));
      for (const item of items) {
        const index = Number(item.dataset.stepItem);
        item.toggleAttribute("data-active", index === step);
        item.style.setProperty("--fill", clamp(p * count - index).toFixed(3));
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Jump (no glide) to the middle of the chosen step's scroll range.
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element).closest<HTMLElement>("[data-step-target]");
      if (!target) return;
      const index = Number(target.dataset.stepTarget);
      const range = track.offsetHeight - window.innerHeight;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: trackTop + range * ((index + 0.5) / count), behavior: "instant" });
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    track.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      track.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
