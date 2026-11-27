/**
 * A single encoded rendition of a video. Order sources smallest/most modern
 * first; `media` lets small screens pick a lighter file, e.g.
 * `{ src: "/media/hero-540.v1.mp4", type: "video/mp4", media: "(max-width: 767px)" }`.
 *
 * Files under /public/media are served with immutable caching (next.config.ts),
 * so bump the version in the filename whenever a file's content changes.
 */
export type VideoSource = { src: string; type: string; media?: string };
