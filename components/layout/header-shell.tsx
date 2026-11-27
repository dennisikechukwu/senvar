"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./header-shell.module.css";

const REVEAL_THRESHOLD = 200; // px scrolled before the header may hide
const DIRECTION_TOLERANCE = 6; // px of travel needed to count as a direction change

/** True when an element marked `data-surface="dark"` (a section, the footer) sits behind the header's midline. */
function isOverDarkSurface(header: HTMLElement): boolean {
  const midline = header.offsetHeight / 2;
  return Array.from(document.querySelectorAll<HTMLElement>('[data-surface="dark"]')).some((el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return top <= midline && bottom >= midline;
  });
}

/**
 * Sticky header behaviour:
 * - Matches what is beneath it: light text over dark sections, dark text over light ones.
 * - Transparent at the top of the page; frosted once the page moves.
 * - Hides while scrolling down, returns on scroll up; keyboard focus reveals it.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      setTone(isOverDarkSurface(header) ? "dark" : "light");
      if (Math.abs(y - lastY) < DIRECTION_TOLERANCE) return;
      setHidden(y > lastY && y > REVEAL_THRESHOLD);
      lastY = y;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <header
      ref={ref}
      data-hidden={hidden}
      data-scrolled={scrolled}
      data-tone={tone}
      onFocusCapture={() => setHidden(false)}
      className={`${styles.header} theme-dark sticky top-0 z-50 transition-[translate,color] duration-(--duration-base) ease-out-expo data-[hidden=true]:-translate-y-full`}
    >
      {/* Separate layer: a backdrop-filter on <header> itself would trap the
          fixed-position mobile menu inside the header box. */}
      <div aria-hidden="true" className={styles.backdrop} />
      {children}
    </header>
  );
}
