import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { services } from "@/content/services";
import { notFound as copy } from "@/content/not-found";
import { delay } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null }, // no canonical for a page that doesn't exist
};

export default function NotFound() {
  return (
    <section
      data-surface="dark"
      aria-labelledby="not-found-title"
      className="theme-dark relative isolate -mt-(--header-h) flex min-h-svh overflow-hidden bg-ink pt-(--header-h)"
    >
      {/* Oversized numerals, decorative: the heading carries the meaning. */}
      <p
        aria-hidden="true"
        className="motion-backdrop pointer-events-none absolute right-[-0.06em] bottom-[-0.22em] -z-10 font-display text-[clamp(12rem,38vw,34rem)] leading-none font-semibold tracking-[-0.06em] text-fg/4 select-none"
      >
        404
      </p>

      <div className="container-site flex flex-col justify-center py-20 lg:py-28">
        <Eyebrow className="motion-fade">{copy.eyebrow}</Eyebrow>

        <h1 id="not-found-title" className="motion-fade mt-6 max-w-[16ch] heading-1" style={delay(100)}>
          {copy.title}
        </h1>

        <p className="motion-fade mt-6 max-w-[42ch] lede text-fg-muted" style={delay(200)}>
          {copy.body}
        </p>

        <div className="motion-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-3" style={delay(300)}>
          <ButtonLink href={copy.primaryAction.href}>{copy.primaryAction.label}</ButtonLink>
          <ButtonLink href={copy.secondaryAction.href} variant="text">
            {copy.secondaryAction.label}
          </ButtonLink>
        </div>

        <nav aria-labelledby="not-found-services" className="motion-fade mt-16 max-w-xl" style={delay(400)}>
          <h2 id="not-found-services" className="label-mono text-fg-muted">
            {copy.servicesLabel}
          </h2>
          <ul className="mt-4 border-t border-line">
            {services.map((service) => (
              <li key={service.slug} className="border-b border-line">
                <Link href={service.href} className="group flex items-baseline gap-4 py-3.5 text-[0.9375rem]">
                  <span aria-hidden="true" className="font-mono text-xs text-fg-muted transition-colors duration-(--duration-base) group-hover:text-citron">
                    {service.index}
                  </span>
                  <span className="link-underline">{service.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
