import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArrowRight } from "@/components/ui/icons";
import { problems } from "@/content/home";
import { twoDigit } from "@/lib/format";

/**
 * Situations a buyer recognises, each leading to the service that solves it.
 * Motion is CSS-only: rows rise in as they enter, and each statement
 * brightens as it crosses the middle of the screen.
 */
export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="section-pad">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <header className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Eyebrow>{problems.eyebrow}</Eyebrow>
            <h2 id="problems-title" className="mt-6 heading-2">
              {problems.title}
            </h2>
            <p className="mt-6 max-w-[40ch] lede text-fg-muted">{problems.intro}</p>
          </div>
        </header>

        <ol className="border-t border-line lg:col-span-6 lg:col-start-7">
          {problems.items.map((item, index) => (
            <li key={item.text} className="scroll-reveal border-b border-line">
              <Link
                href={item.service.href}
                prefetch
                className="group grid grid-cols-[2.25rem_1fr] gap-x-4 py-8 md:grid-cols-[3.5rem_1fr] lg:py-10"
              >
                <span aria-hidden="true" className="label-mono pt-[0.55em] text-fg-muted">
                  {twoDigit(index)}
                </span>
                <span className="scroll-spotlight heading-3 transition-transform duration-(--duration-slow) ease-out-expo group-hover:translate-x-2">
                  {item.text}
                </span>
                <span className="col-start-2 mt-5 flex items-center gap-2 label-mono text-fg-muted transition-colors duration-(--duration-base) group-hover:text-fg">
                  {item.service.name}
                  <ArrowRight className="size-3.5 transition-transform duration-(--duration-base) ease-out-expo group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
