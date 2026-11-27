import { nextSteps } from "@/content/contact";
import { twoDigit } from "@/lib/format";

/** "What happens next": the three steps after someone gets in touch. */
type NextStepsProps = {
  label: string;
  /** Heading level for the label, so it fits the surrounding outline. */
  level?: 2 | 3;
  className?: string;
};

export function NextSteps({ label, level = 2, className = "" }: NextStepsProps) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div className={className}>
      <Heading className="label-mono text-fg-muted">{label}</Heading>
      <ol className="mt-4 border-t border-line">
        {nextSteps.map((step, index) => (
          <li key={step.title} className="scroll-reveal grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-line py-5">
            <span aria-hidden="true" className="pt-1 font-mono text-xs text-citron">
              {twoDigit(index)}
            </span>
            <div>
              <p className="font-medium">{step.title}</p>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-fg-muted">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
