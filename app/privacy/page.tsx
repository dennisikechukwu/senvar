import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Fragment } from "react";
import { PageIntro } from "@/components/sections/page-intro";
import { privacyBlanks, privacyDetails, privacyPage as copy } from "@/content/privacy";

const complete = Object.values(privacyDetails).every(Boolean);

// An unfinished policy must not be indexed.
export const metadata: Metadata = pageMetadata({ ...copy.metadata, path: "/privacy", noindex: !complete });

/** Replaces `{token}`s with their detail, or a highlighted blank if missing. */
function Fill({ text }: { text: string }) {
  return text.split(/(\{\w+\})/).map((part, index) => {
    const key = part.match(/^\{(\w+)\}$/)?.[1];
    if (!key) return <Fragment key={index}>{part}</Fragment>;
    const value = privacyDetails[key];
    return value ? (
      <Fragment key={index}>{value}</Fragment>
    ) : (
      <mark key={index} className="rounded-sm bg-citron px-1.5 py-0.5 font-mono text-[max(0.8em,0.75rem)] tracking-wide text-ink uppercase">
        {privacyBlanks[key] ?? key}
      </mark>
    );
  });
}

export default function PrivacyPage() {
  return (
    <>
      <PageIntro id="privacy-title" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

      <div className="atmosphere section-pad">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
          <nav aria-labelledby="privacy-contents" className="lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <h2 id="privacy-contents" className="label-mono text-fg-muted">
                {copy.contentsLabel}
              </h2>
              <ol className="mt-4 border-t border-line">
                {copy.sections.map((section) => (
                  <li key={section.id} className="border-b border-line">
                    <a href={`#${section.id}`} className="block py-2.5 text-[0.9375rem]">
                      <span className="link-underline">{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="lg:col-span-7 lg:col-start-5">
            {copy.sections.map((section) => (
              <section key={section.id} id={section.id} className="border-b border-line py-10 first:pt-0">
                <h2 className="heading-3">{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 max-w-[64ch] leading-relaxed text-fg-muted">
                    <Fill text={paragraph} />
                  </p>
                ))}
              </section>
            ))}
            <p className="mt-8 label-mono text-fg-muted">
              <Fill text={copy.updatedLabel} />
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
