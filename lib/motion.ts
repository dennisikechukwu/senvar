import type { CSSProperties } from "react";

/**
 * Inline style that sets the `--delay` consumed by the `.motion-*`
 * entrance classes in globals.css.
 */
export function delay(ms: number): CSSProperties {
  return { "--delay": `${ms}ms` } as CSSProperties;
}

/** Hero entrance choreography, in ms from first paint. */
export const heroTiming = {
  eyebrow: 0,
  firstLine: 120,
  lineStagger: 90,
  lede: 420,
  actions: 520,
  servicesStart: 640,
  serviceStagger: 60,
} as const;
