import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PlusMinus } from "@/components/ui/icons";
import { ImageSlot } from "@/components/ui/image-slot";
import { services, servicesCopy, type Service } from "@/content/services";

/**
 * Homepage services index: one native <details> per service, grouped by
 * `name` so only one is open at a time. Each opens to a summary and a link
 * to the service's own page, where the full detail lives.
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-pad border-t border-line">
      <div className="container-site">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow>{servicesCopy.eyebrow}</Eyebrow>
            <h2 id="services-title" className="mt-6 max-w-[18ch] heading-2">
              {servicesCopy.title}
            </h2>
          </div>
          <p className="max-w-[40ch] lede text-fg-muted lg:col-span-4 lg:col-start-9">{servicesCopy.intro}</p>
        </header>

        <div className="mt-16 border-t border-line lg:mt-24">
          {services.map((service, index) => (
            <ServiceRow key={service.slug} service={service} defaultOpen={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceRow({ service, defaultOpen }: { service: Service; defaultOpen: boolean }) {
  return (
    <details name="services" open={defaultOpen} className="disclosure scroll-reveal border-b border-line">
      <summary className="group grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-4 py-7 md:grid-cols-[3.5rem_1fr_auto] lg:py-9">
        <span aria-hidden="true" className="label-mono text-fg-muted">
          {service.index}
        </span>
        <span className="heading-2 transition-transform duration-(--duration-slow) ease-out-expo group-hover:translate-x-2">
          {service.name}
        </span>
        <span className="grid size-11 place-items-center rounded-full border border-line transition-colors duration-(--duration-base) group-hover:border-fg">
          <PlusMinus />
        </span>
      </summary>

      <div className="grid gap-10 pb-12 md:pl-[4.5rem] lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-16">
        <div className="lg:col-span-6">
          <p className="max-w-[38ch] lede">{service.summary}</p>
          <ButtonLink href={service.href} prefetch variant="text" className="mt-6">
            {servicesCopy.explore(service.name)}
          </ButtonLink>
        </div>

        <ImageSlot
          src={service.image.src}
          alt={service.image.alt}
          placeholder={service.image.placeholder}
          ratio="4 / 3"
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="lg:col-span-5 lg:col-start-8"
        />
      </div>
    </details>
  );
}
