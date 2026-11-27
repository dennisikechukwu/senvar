/**
 * Site-wide facts used by metadata, the sitemap, robots and structured data.
 *
 * SITE_URL must be the public origin in production (e.g. https://senvar.com),
 * set as an environment variable at build time. Social previews and the
 * sitemap need absolute URLs, so it cannot be left as localhost at launch.
 */
export const site = {
  name: "Senvar",
  url: (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  title: "Senvar — Technology consulting & engineering",
  description: "Senvar helps businesses plan, build and improve the technology they depend on.",
  locale: "en",
};
