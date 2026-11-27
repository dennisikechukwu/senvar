import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { ImageSlot } from "@/components/ui/image-slot";
import { services, servicesCopy as copy } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  title: copy.eyebrow,
  description: copy.metadataDescription,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro id="services-title" eyebrow={copy.eyebrow} title={copy.title} lede={copy.intro} />

      <section aria-label="All services" className="atmosphere section-pad">
        {/* Alternating image/text rows; each service links to its own page. */}
        <ol className="container-site grid gap-20 lg:gap-32">
          {services.map((service, index) => {
            const flip = index % 2 === 1;
            return (
              <li key={service.slug} className="scroll-reveal grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
                <ImageSlot
                  src={service.image.src}
                  alt={service.image.alt}
                  placeholder={service.image.placeholder}
                  ratio="4 / 3"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  preload={index === 0}
                  className={flip ? "lg:col-span-6 lg:col-start-7 lg:row-start-1" : "lg:col-span-6 lg:row-start-1"}
                />
                <div className={flip ? "lg:col-span-5 lg:col-start-1 lg:row-start-1" : "lg:col-span-5 lg:col-start-8 lg:row-start-1"}>
                  <p className="label-mono text-fg-muted">{service.index}</p>
                  <h2 className="mt-4 heading-2">
                    <Link href={service.href} prefetch className="link-underline">
                      {service.name}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-[40ch] lede text-fg-muted">{service.summary}</p>
                  <ul className="mt-6 border-t border-line">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex gap-3 border-b border-line py-3 text-[0.9375rem]">
                        <span aria-hidden="true" className="mt-[0.6em] size-1 shrink-0 bg-fg" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={service.href} prefetch variant="text" className="mt-6">
                    {copy.explore(service.name)}
                  </ButtonLink>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <ClosingCta />
    </>
  );
}
