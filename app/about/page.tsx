import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageSlot } from "@/components/ui/image-slot";
import { aboutPage as copy, type TeamMember } from "@/content/about";
import { twoDigit } from "@/lib/format";

export const metadata: Metadata = pageMetadata({ ...copy.metadata, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageIntro id="about-title" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

      <div className="atmosphere">
        <Principles />
        <Team />
      </div>

      <ClosingCta />
    </>
  );
}

function Principles() {
  const { principles } = copy;
  return (
    <section aria-labelledby="principles-title" className="section-pad">
      <div className="container-site">
        <Eyebrow>{principles.eyebrow}</Eyebrow>
        <h2 id="principles-title" className="mt-6 max-w-[16ch] heading-2">
          {principles.title}
        </h2>
        <ol className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {principles.items.map((item, index) => (
            <li key={item.title} className="scroll-reveal border-t-2 border-fg pt-6">
              <p className="label-mono text-fg-muted">{twoDigit(index)}</p>
              <h3 className="mt-4 heading-3">{item.title}</h3>
              <p className="mt-3 max-w-[44ch] leading-relaxed text-fg-muted">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Team() {
  const { team } = copy;
  return (
    <section aria-labelledby="team-title" className="border-t border-line section-pad">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Eyebrow>{team.eyebrow}</Eyebrow>
            <h2 id="team-title" className="mt-6 heading-2">
              {team.title}
            </h2>
            <p className="mt-6 max-w-[36ch] lede text-fg-muted">{team.intro}</p>
          </div>
        </header>
        <ul className="grid gap-12 sm:grid-cols-2 sm:gap-8 lg:col-span-7 lg:col-start-6">
          {team.members.map((member) => (
            <Profile key={member.portrait.id} member={member} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** One founder. Unconfirmed details render as labelled placeholders, never invented text. */
function Profile({ member }: { member: TeamMember }) {
  const { pending } = copy.team;
  return (
    <li className="scroll-reveal">
      <ImageSlot
        alt={member.name ? `Portrait of ${member.name}` : ""}
        placeholder={member.portrait}
        ratio="4 / 5"
        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
      />
      {member.name ? (
        <h3 className="mt-6 heading-4">{member.name}</h3>
      ) : (
        <h3 className="mt-6 label-mono text-fg-muted">{pending.name}</h3>
      )}
      <p className={member.role ? "mt-1 text-[0.9375rem]" : "mt-2 label-mono text-fg-muted"}>
        {member.role ?? pending.role}
      </p>
      <p className="mt-4 max-w-[40ch] text-[0.9375rem] leading-relaxed text-fg-muted">{member.bio ?? pending.bio}</p>
    </li>
  );
}
