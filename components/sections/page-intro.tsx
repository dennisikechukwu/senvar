import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { NavItem } from "@/content/navigation";
import { delay } from "@/lib/motion";

type PageIntroProps = {
  /** Used for the heading id and the section's accessible name. */
  id: string;
  eyebrow: string;
  title: string;
  lede: string;
  /** Parent page shown before the current one, e.g. Services › AI & Data. */
  parent?: NavItem;
  /** Calls to action under the lede. */
  actions?: ReactNode;
  /** Right-hand content on desktop (steps, an image…). */
  aside?: ReactNode;
  asideClassName?: string;
};

/**
 * Dark opening section for inner pages. Pulled up beneath the transparent
 * header, like the homepage hero, so the header starts in its dark state.
 */
export function PageIntro({
  id,
  eyebrow,
  title,
  lede,
  parent,
  actions,
  aside,
  asideClassName = "lg:col-span-4 lg:col-start-9 lg:self-end",
}: PageIntroProps) {
  return (
    <section
      data-surface="dark"
      aria-labelledby={id}
      className="theme-dark atmosphere-dark -mt-(--header-h) pt-(--header-h)"
    >
      <div className="container-site grid gap-14 pt-16 pb-20 md:pt-24 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        {/* Without an aside the title can use the extra width: wider lines, fewer of them. */}
        <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
          {parent && (
            <nav aria-label="Breadcrumb" className="motion-fade mb-8">
              <ol className="flex flex-wrap items-center gap-2 label-mono text-fg-muted">
                <li>
                  <Link href={parent.href} className="link-underline relative after:absolute after:inset-x-0 after:-inset-y-1.5">
                    {parent.label}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-fg">
                  {title}
                </li>
              </ol>
            </nav>
          )}
          <Eyebrow className="motion-fade">{eyebrow}</Eyebrow>
          <h1
            id={id}
            className={`motion-fade mt-6 heading-1 ${aside ? "max-w-[14ch]" : "max-w-[20ch]"}`}
            style={delay(100)}
          >
            {title}
          </h1>
          <p className="motion-fade mt-6 max-w-[40ch] lede text-fg-muted" style={delay(200)}>
            {lede}
          </p>
          {actions && (
            <div className="motion-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-3" style={delay(300)}>
              {actions}
            </div>
          )}
        </div>
        {aside && (
          <div className={`motion-fade ${asideClassName}`} style={delay(300)}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
