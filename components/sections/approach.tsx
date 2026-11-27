import type { CSSProperties } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrollSteps } from "@/components/ui/scroll-steps";
import { approach } from "@/content/approach";
import { twoDigit } from "@/lib/format";
import styles from "./approach.module.css";

/**
 * Plan → Build → Improve. On desktop the stage pins while scrolling moves
 * through the steps (one viewport each); on smaller screens it stacks.
 *
 * `asPageIntro` makes it the opening of the Approach page: its heading becomes
 * the page's <h1> and it slides beneath the transparent header.
 */
export function Approach({ asPageIntro = false }: { asPageIntro?: boolean }) {
  const { steps } = approach;
  // Heading levels shift up by one when this section opens the page.
  const Heading = asPageIntro ? "h1" : "h2";
  const StepHeading = asPageIntro ? "h2" : "h3";
  const LabelHeading = asPageIntro ? "h3" : "h4";

  return (
    <section
      id="approach"
      data-surface="dark"
      aria-labelledby="approach-title"
      className={`theme-dark bg-ink ${asPageIntro ? "-mt-(--header-h)" : ""}`}
    >
      <ScrollSteps
        count={steps.length}
        className={styles.track}
        style={{ "--steps": steps.length } as CSSProperties} // track height, see approach.module.css
      >
        <div className={`atmosphere-dark ${styles.stage}`}>
          <div
            className={`container-site grid gap-14 section-pad lg:h-full lg:grid-cols-12 lg:content-center lg:gap-8 lg:py-0 ${asPageIntro ? "max-lg:pt-[calc(var(--header-h)+4rem)]" : ""}`}
          >
            <header className="lg:col-span-5">
              <Eyebrow>{approach.eyebrow}</Eyebrow>
              <Heading id="approach-title" className="mt-6 max-w-[16ch] heading-2">
                {approach.title}
              </Heading>
              <p className="mt-6 max-w-[40ch] lede text-fg-muted">{approach.intro}</p>

              <ol aria-label="Steps" className="mt-14 hidden max-w-sm lg:block">
                {steps.map((step, index) => (
                  <li
                    key={step.name}
                    data-step-item={index}
                    data-active={index === 0 ? "" : undefined}
                    className={styles.indexItem}
                  >
                    <button
                      type="button"
                      data-step-target={index}
                      className="flex w-full items-baseline gap-4 py-3 text-left"
                    >
                      <span className="font-mono text-xs">{twoDigit(index)}</span>
                      <span className="text-[0.9375rem] font-medium">{step.name}</span>
                    </button>
                    <span aria-hidden="true" className={styles.bar} />
                  </li>
                ))}
              </ol>
            </header>

            <ol className={`${styles.panels} grid gap-16 lg:col-span-6 lg:col-start-7`}>
              {steps.map((step, index) => (
                <li
                  key={step.name}
                  data-step-item={index}
                  data-active={index === 0 ? "" : undefined}
                  className={`${styles.panel} border-t border-line pt-10 lg:border-t-0 lg:pt-0`}
                >
                  <p className="label-mono text-fg-muted">Step {twoDigit(index)}</p>
                  <StepHeading className="mt-4 heading-1">
                    {step.name}
                    <span className="text-citron">.</span>
                  </StepHeading>
                  <p className="mt-5 heading-3">{step.tagline}</p>
                  <p className="mt-5 max-w-[46ch] lede text-fg-muted">{step.body}</p>

                  <LabelHeading className="mt-10 label-mono text-fg-muted">{approach.deliverablesLabel}</LabelHeading>
                  <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                    {step.deliverables.map((item, i) => (
                      <li
                        key={item}
                        className={`${styles.deliverable} flex gap-3 border-t border-line py-3 text-[0.9375rem]`}
                        style={{ "--i": i } as CSSProperties}
                      >
                        <span aria-hidden="true" className="mt-[0.6em] size-1 shrink-0 bg-citron" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </ScrollSteps>
    </section>
  );
}
