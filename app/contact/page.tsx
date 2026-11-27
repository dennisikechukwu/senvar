import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { Faq } from "@/components/sections/faq";
import { NextSteps } from "@/components/sections/next-steps";
import { PageIntro } from "@/components/sections/page-intro";
import { Eyebrow } from "@/components/ui/eyebrow";
import { contactPage as copy } from "@/content/contact";

export const metadata: Metadata = pageMetadata({ ...copy.metadata, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <PageIntro
        id="contact-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
        aside={<NextSteps label={copy.stepsLabel} />}
      />

      <div className="atmosphere">
        <section id="enquiry" aria-labelledby="enquiry-title" className="section-pad">
          <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                <Eyebrow>{copy.formEyebrow}</Eyebrow>
                <h2 id="enquiry-title" className="mt-6 heading-2">
                  {copy.formTitle}
                </h2>
                {/* Desktop only: on phones the form comes first, and the message
                    placeholder already prompts for the same things. */}
                <h3 className="mt-10 label-mono text-fg-muted max-lg:hidden">{copy.tipsLabel}</h3>
                <ul className="mt-4 border-t border-line max-lg:hidden">
                  {copy.tips.map((tip) => (
                    <li key={tip} className="flex gap-3 border-b border-line py-3 text-[0.9375rem]">
                      <span aria-hidden="true" className="mt-[0.6em] size-1 shrink-0 bg-fg" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-line bg-white/55 p-6 backdrop-blur-sm sm:p-8 lg:col-span-7 lg:col-start-6 lg:p-10">
              <EnquiryForm />
            </div>
          </div>
        </section>

        <Faq action={copy.faqAction} />
      </div>
    </>
  );
}
