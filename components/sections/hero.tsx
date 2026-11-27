import Link from "next/link";
import { BackgroundVideo } from "@/components/ui/background-video";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArrowRight } from "@/components/ui/icons";
import { hero } from "@/content/home";
import { services } from "@/content/services";
import { delay, heroTiming as t } from "@/lib/motion";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section
      data-surface="dark"
      aria-labelledby="hero-title"
      // Pulled up beneath the transparent header so the footage runs edge to edge.
      className="theme-dark relative isolate -mt-(--header-h) flex flex-col bg-ink pt-(--header-h) lg:min-h-svh"
    >
      <BackgroundVideo
        sources={hero.backdrop.sources}
        poster={hero.backdrop.poster}
        controlsClassName="top-[calc(var(--header-h)+1rem)] right-5 sm:right-8"
      >
        <div className={styles.scrim} />
      </BackgroundVideo>

      <div className="relative z-10 flex flex-1">
        <div className="container-site grid pt-16 pb-20 md:pt-24 lg:grid-cols-12 lg:gap-8 lg:pt-16 lg:pb-24">
          <div className="scroll-recede flex flex-col justify-center lg:col-span-8 xl:col-span-7">
            <Eyebrow className="motion-fade" style={delay(t.eyebrow)}>
              {hero.eyebrow}
            </Eyebrow>

            <h1 id="hero-title" className="mt-6 heading-1">
              {hero.headline.map((line, index) => (
                // The outer span masks the line so it can rise into view.
                <span key={line.text} className="mb-[-0.12em] block overflow-hidden pb-[0.12em]">
                  <span
                    className={`motion-line block ${line.accent ? "text-citron" : ""}`}
                    style={delay(t.firstLine + index * t.lineStagger)}
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h1>

            <p className="motion-fade mt-7 max-w-[34ch] lede text-fg-muted" style={delay(t.lede)}>
              {hero.lede}
            </p>

            <div className="motion-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-3" style={delay(t.actions)}>
              <ButtonLink href={hero.primaryAction.href}>{hero.primaryAction.label}</ButtonLink>
              <ButtonLink href={hero.secondaryAction.href} variant="text">
                {hero.secondaryAction.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      <ServiceStrip />
    </section>
  );
}

/** Honest stand-in for a "trusted by" row: every service, each a route into the offer. */
function ServiceStrip() {
  return (
    <div className="relative z-10 border-t border-line">
      <div className="container-site grid xl:grid-cols-[11rem_repeat(6,minmax(0,1fr))]">
        <h2 className="motion-fade flex items-center py-5 label-mono text-fg-muted" style={delay(t.servicesStart)}>
          {hero.servicesLabel}
        </h2>
        <ul className="grid sm:grid-cols-2 md:grid-cols-3 xl:col-span-6 xl:grid-cols-6">
          {services.map((service, index) => (
            <li
              key={service.slug}
              className="motion-fade border-t border-line sm:odd:border-r md:border-r md:nth-[3n]:border-r-0 xl:border-t-0 xl:border-r-0 xl:border-l xl:odd:border-r-0"
              style={delay(t.servicesStart + (index + 1) * t.serviceStagger)}
            >
              <Link
                href={service.href}
                prefetch
                className="group flex h-full items-center justify-between gap-3 py-5 text-[0.9375rem] leading-snug transition-colors duration-(--duration-base) hover:bg-fg/6 sm:px-5"
              >
                <span className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="font-mono text-xs text-fg-muted transition-colors duration-(--duration-base) group-hover:text-citron">
                    {service.index}
                  </span>
                  {service.name}
                </span>
                <ArrowRight className="size-4 -translate-x-1 text-citron opacity-0 transition-[opacity,translate] duration-(--duration-base) ease-out-expo group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
