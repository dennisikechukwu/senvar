import { Eyebrow } from "@/components/ui/eyebrow";
import { approachPage } from "@/content/approach";
import { twoDigit } from "@/lib/format";

/** The ways a client can start working with Senvar. No prices until decided. */
export function Engagements() {
  const { engagements } = approachPage;

  return (
    <section aria-labelledby="engagements-title" className="border-t border-line section-pad">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow>{engagements.eyebrow}</Eyebrow>
            <h2 id="engagements-title" className="mt-6 heading-2">
              {engagements.title}
            </h2>
          </div>
          <p className="max-w-[40ch] lede text-fg-muted lg:col-span-4 lg:col-start-9">{engagements.intro}</p>
        </div>

        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {engagements.items.map((item, index) => (
            <li key={item.name} className="scroll-reveal flex flex-col border-t-2 border-fg pt-6">
              <p className="label-mono text-fg-muted">{twoDigit(index)}</p>
              <h3 className="mt-4 heading-3">{item.name}</h3>
              <p className="mt-3 leading-relaxed text-fg-muted">{item.body}</p>

              <h4 className="mt-8 label-mono text-fg-muted">{engagements.bestForLabel}</h4>
              <p className="mt-2 font-medium">{item.bestFor}</p>

              <h4 className="mt-8 label-mono text-fg-muted">{engagements.includesLabel}</h4>
              <ul className="mt-3 border-t border-line">
                {item.includes.map((line) => (
                  <li key={line} className="flex gap-3 border-b border-line py-3 text-[0.9375rem]">
                    <span aria-hidden="true" className="mt-[0.6em] size-1 shrink-0 bg-fg" />
                    {line}
            
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
