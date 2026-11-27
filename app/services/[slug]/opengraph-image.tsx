import { getService, services } from "@/content/services";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Senvar service";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

/** Social preview for each service: its name and one-line summary. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  return ogImage({
    label: service ? `${service.index} · Senvar service` : "Senvar",
    title: service?.name ?? "Senvar",
    body: service?.summary,
  });
}
