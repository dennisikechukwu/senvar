import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Install metadata and icons (e.g. "Add to Home Screen"). Not an offline PWA. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#111618",
    theme_color: "#111618",
    icons: [
      { src: "/icons/icon-192.v1.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.v1.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.v1.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
