import type { MetadataRoute } from "next";
import { privacyDetails } from "@/content/privacy";
import { services } from "@/content/services";
import { site } from "@/lib/site";

/** Every public page. The privacy policy joins once its details are complete. */
export default function sitemap(): MetadataRoute.Sitemap {
  const privacyReady = Object.values(privacyDetails).every(Boolean);
  const paths = [
    "/",
    "/services",
    ...services.map((s) => s.href),
    "/approach",
    "/about",
    "/contact",
    ...(privacyReady ? ["/privacy"] : []),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
