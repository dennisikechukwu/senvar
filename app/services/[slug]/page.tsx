import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArrowRight } from "@/components/ui/icons";
import { ImageSlot } from "@/components/ui/image-slot";
import { primaryCta } from "@/content/navigation";
import { getService, services, servicesCopy, type Service } from "@/content/services";
import { twoDigit } from "@/lib/format";

const copy = servicesCopy.detail;

/** Every service page is built ahead of time. Unknown slugs fall through to the 404 page. */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? pageMetadata({ title: service.name, description: service.summary, path: service.href }) : {};
}

/**
 * Every service page is prerendered in full, so a direct visit gets complete HTML.
 * `instant = false` opts out of Next's instant-navigation shell: wrapping the
 * page in <Suspense> for it made the content swap in after a placeholder and
 * shift the layout (CLS). Links to these pages use `prefetch`, which loads
 * them ahead of the click instead.
 */
export const instant = false;

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <>
      <PageIntro
        id="service-title"
        parent={{ label: copy.breadcrumb, href: "/services" }}
        eyebrow={copy.eyebrow(service.index)}
        title={service.name}
        lede={service.intro}
        actions={
          <>
            <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
            <ButtonLink href="#included" variant="text">
              {copy.included}
            </ButtonLink>
          </>
        }
        aside={
          <ImageSlot
            src={service.image.src}
            alt={service.image.alt}
            placeholder={service.image.placeholder}
            ratio="4 / 3"
            sizes="(min-width: 1024px) 40vw, 100vw"
            preload
          />
        }
        asideClassName="lg:col-span-5 lg:col-start-8 lg:self-end"
      />

      <div className="atmosphere">
        <Signs service={service} />
        <Outcomes service={service} />
        <Included service={service} />
      </div>

      <Approach service={service} />

      <div className="atmosphere">
        <Related current={service} />
      </div>

      <ClosingCta />
    </>
  );
}

function Signs({ service }: { service: Service }) {
  return (
    <section aria-labelledby="signs-title" className="section-pad">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <header className="lg:col-span-4">
          <Eyebrow>{copy.signsEyebrow}</Eyebrow>
          <h2 id="signs-title" className="mt-6 heading-2">
            {copy.signsTitle}
          </h2>
        </header>
        <ol className="border-t border-line lg:col-span-7 lg:col-start-6">
          {service.signs.map((sign, index) => (
            <li
              key={sign}
              className="scroll-reveal grid grid-cols-[2.25rem_1fr] gap-x-4 border-b border-line py-7 md:grid-cols-[3.5rem_1fr]"
            >
              <span aria-hidden="true" className="label-mono pt-[0.35em] text-fg-muted">
                {twoDigit(index)}
              </span>
              <p className="heading-4">{sign}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Outcomes({ service }: { service: Service }) {
  return (
    <section aria-labelledby="outcomes-title" className="border-t border-line section-pad">
      <div className="container-site">
        <Eyebrow>{copy.outcomesEyebrow}</Eyebrow>
        <h2 id="outcomes-title" className="mt-6 heading-2">
          {copy.outcomesTitle}
        </h2>
        <ul className="mt-12 grid gap-8 md:grid-cols-3 md:gap-8">
          {service.outcomes.map((outcome) => (
            <li key={outcome} className="scroll-reveal border-t-2 border-fg pt-6">
              <p className="heading-4">{outcome}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Included({ service }: { service: Service }) {
  const lists = [
    { title: copy.deliverablesTitle, items: service.deliverables },
    { title: copy.specialismsTitle, items: service.specialisms },
  ];
  return (
    <section id="included" aria-label={copy.included} className="border-t border-line section-pad">
      <div className="container-site grid gap-14 md:grid-cols-2 md:gap-8">
        {lists.map((list) => (
          <div key={list.title}>
            <h2 className="heading-3">{list.title}</h2>
            <ul className="mt-6 border-t border-line">
              {list.items.map((item) => (
                <li key={item} className="flex gap-3 border-b border-line py-3.5 text-[0.9375rem]">
                  <span aria-hidden="true" className="mt-[0.6em] size-1 shrink-0 bg-fg" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Approach({ service }: { service: Service }) {
  const steps = [
    { name: "Plan", body: service.approach.plan },
    { name: "Build", body: service.approach.build },
    { name: "Improve", body: service.approach.improve },
  ];
  return (
    <section data-surface="dark" aria-labelledby="approach-title" className="theme-dark atmosphere-dark section-pad">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>{copy.approachEyebrow}</Eyebrow>
            <h2 id="approach-title" className="mt-6 max-w-[20ch] heading-2">
              {copy.approachTitle(service.name)}
            </h2>
          </div>
          <ButtonLink href={copy.approachLink.href} variant="text">
            {copy.approachLink.label}
          </ButtonLink>
        </div>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.name} className="scroll-reveal border-t border-line pt-6">
              <p className="label-mono text-fg-muted">Step {twoDigit(index)}</p>
              <h3 className="mt-4 heading-2">
                {step.name}
                <span className="text-citron">.</span>
              </h3>
              <p className="mt-4 max-w-[38ch] leading-relaxed text-fg-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Related({ current }: { current: Service }) {
  const others = services.filter((s) => s.slug !== current.slug);
  return (
    <section aria-labelledby="related-title" className="section-pad">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <header className="lg:col-span-4">
          <Eyebrow>{copy.relatedEyebrow}</Eyebrow>
          <h2 id="related-title" className="mt-6 heading-2">
            {copy.relatedTitle}
          </h2>
        </header>
        <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
          {others.map((service) => (
            <li key={service.slug} className="border-b border-line">
              <Link
                href={service.href}
                prefetch
                className="group grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-4 py-6 md:grid-cols-[3.5rem_1fr_auto]"
              >
                <span aria-hidden="true" className="label-mono text-fg-muted">
                  {service.index}
                </span>
                <span>
                  <span className="block heading-4 transition-transform duration-(--duration-slow) ease-out-expo group-hover:translate-x-1.5">
                    {service.name}
                  </span>
                  <span className="mt-1 block text-[0.9375rem] text-fg-muted">{service.summary}</span>
                </span>
                <ArrowRight className="size-4 transition-transform duration-(--duration-base) ease-out-expo group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
