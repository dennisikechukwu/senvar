import type { Metadata } from "next";
import { site } from "./site";

type PageMetadataInput = {
  title?: string;
  description: string;
  /** Route path, e.g. "/services/ai-data". Becomes the canonical URL. */
  path: string;
  /** Keep the page out of search results (e.g. an unfinished draft). */
  noindex?: boolean;
};

/**
 * One place to build a page's metadata so title, description, canonical URL
 * and social preview always agree. Social images come from the nearest
 * `opengraph-image` file, so they are not set here.
 */
export function pageMetadata({ title, description, path, noindex = false }: PageMetadataInput): Metadata {
  const fullTitle = title ? `${title} — ${site.name}` : site.title;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
