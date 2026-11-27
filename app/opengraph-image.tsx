import { hero } from "@/content/home";
import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = ogSize;
export const contentType = "image/png";

/** Default social preview for every page without its own. */
export default function Image() {
  return ogImage({
    label: hero.eyebrow,
    title: hero.headline[0].text,
    accent: hero.headline[1].text,
  });
}
