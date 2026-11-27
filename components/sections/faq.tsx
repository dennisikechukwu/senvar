import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PlusMinus } from "@/components/ui/icons";
import { faq } from "@/content/faq";
import type { NavItem } from "@/content/navigation";

/**
 * Common questions as native <details>; any number can be open at once.
 * `action` overrides the "ask something else" link (e.g. to point at the form
 * when this section sits on the Contact page).
 */
export function Faq({ action = faq.action }: { action?: NavItem }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-pad">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Eyebrow>{faq.eyebrow}</Eyebrow>
            <h2 id="faq-title" className="mt-6 heading-2">
              {faq.title}
            </h2>
            <p className="mt-6 max-w-[34ch] lede text-fg-muted">{faq.intro}</p>
            <ButtonLink href={action.href} variant="text" className="mt-4">
              {action.label}
            </ButtonLink>
          </div>
        </header>

        <div className="border-t border-line lg:col-span-7 lg:col-start-6">
          {faq.items.map((item) => (
            <details key={item.question} className="disclosure scroll-reveal border-b border-line">
              <summary className="group flex items-center justify-between gap-6 py-6 md:py-7">
                <span className="heading-4 transition-transform duration-(--duration-slow) ease-out-expo group-hover:translate-x-1.5">
                  {item.question}
                </span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-colors duration-(--duration-base) group-hover:border-fg">
                  <PlusMinus />
                </span>
              </summary>
              <p className="max-w-[62ch] pr-16 pb-8 leading-relaxed text-fg-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
