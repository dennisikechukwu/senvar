import { Eyebrow } from "@/components/ui/eyebrow";
import { approachPage } from "@/content/approach";
import styles from "./example-engagement.module.css";

/**
 * An illustrative engagement as a timeline. Labelled as illustrative in the
 * eyebrow and the intro: it is not presented as a past client project.
 */
export function ExampleEngagement() {
  const { example } = approachPage;

  return (
    <section aria-labelledby="example-title" className="section-pad">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Eyebrow>{example.eyebrow}</Eyebrow>
            <h2 id="example-title" className="mt-6 heading-2">
              {example.title}
            </h2>
            <p className="mt-6 max-w-[38ch] text-[0.9375rem] leading-relaxed text-fg-muted">{example.disclaimer}</p>
          </div>
        </header>

        <div className="lg:col-span-7 lg:col-start-6">
          <h3 className="label-mono text-fg-muted">{example.scenarioLabel}</h3>
          <p className="mt-4 heading-4">{example.scenario}</p>

          <ol className="relative mt-12">
            <span aria-hidden="true" className={styles.rail}>
              <span className={styles.progress} />
            </span>
            {example.phases.map((phase) => (
              <li key={phase.title} className="scroll-reveal relative pb-12 pl-10 last:pb-0 md:pl-14">
                <span aria-hidden="true" className={styles.node} />
                <p className="flex flex-wrap gap-x-3 label-mono text-fg-muted">
                  <span className="text-fg">{phase.when}</span>
                  <span aria-hidden="true">·</span>
                  <span>{phase.step}</span>
                </p>
                <h4 className="mt-3 heading-3">{phase.title}</h4>
                <p className="mt-3 max-w-[52ch] leading-relaxed text-fg-muted">{phase.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 border-t-2 border-fg pt-6">
            <h3 className="label-mono text-fg-muted">{example.resultLabel}</h3>
            <p className="mt-3 max-w-[52ch] heading-4">{example.result}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
