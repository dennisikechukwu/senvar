import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a production build for audits sit beside the dev server's `.next`
  // (sharing one folder leaves the dev server serving stale files).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Dev only: lets phones on the local network load the dev server's scripts.
  // Update the IP if this machine's local address changes.
  allowedDevOrigins: ["192.168.0.170"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        // CSS Modules are excluded: `as: "*.css"` would turn them into global
        // CSS and their imported class names would be undefined.
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // AVIF first (smallest), WebP for older browsers.
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Media filenames carry a version (e.g. hero-workshop-720.v1.mp4), so
        // browsers and CDNs may keep them for a year without revalidating.
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
