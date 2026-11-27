import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { closing } from "@/content/home";
import { NextSteps } from "./next-steps";

/** Final invitation to get in touch, with what happens after someone does. */
export function ClosingCta() {
  return (
    <section data-surface="dark" aria-labelledby="closing-title" className="theme-dark atmosphere-dark">
      <div className="container-site grid gap-16 section-pad lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Eyebrow>{closing.eyebrow}</Eyebrow>
          <h2 id="closing-title" className="mt-6 max-w-[14ch] heading-1">
            {closing.title}
          </h2>
          <p className="mt-6 max-w-[42ch] lede text-fg-muted">{closing.body}</p>
          <ButtonLink href={closing.action.href} className="mt-10">
            {closing.action.label}
          </ButtonLink>
        </div>

        <NextSteps label={closing.stepsLabel} level={3} className="lg:col-span-4 lg:col-start-9 lg:self-end" />
      </div>
    </section>
  );
}
