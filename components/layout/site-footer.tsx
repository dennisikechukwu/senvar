import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { services } from "@/content/services";
import { descriptor, footerNav, legalLinks, tagline, type NavGroup } from "@/content/navigation";

const groups: NavGroup[] = [
  { title: "Services", links: services.map((s) => ({ label: s.name, href: s.href })) },
  ...footerNav,
];

/** Cached so the year is computed once and the footer stays static. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer data-surface="dark" data-menu-inert className="theme-dark bg-ink">
      <div className="container-site grid gap-14 pt-20 pb-12 lg:grid-cols-12 lg:gap-8 lg:pt-24">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="Senvar — home" className="-m-2 inline-block p-2">
            <Logo title={null} className="h-7 w-auto" />
          </Link>
          <p className="mt-5 max-w-[30ch] text-[0.9375rem] leading-relaxed text-fg-muted">
            {tagline} {descriptor}.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-[max-content_max-content] gap-x-12 gap-y-8 lg:col-span-6 lg:col-start-7 lg:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="label-mono text-fg-muted">{group.title}</h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-underline text-[0.9375rem] relative after:absolute after:inset-x-0 after:-inset-y-1.5">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Full-width wordmark, decorative. */}
      <div className="container-site pb-8" aria-hidden="true">
        <Logo title={null} className="h-auto w-full text-fg/5" />
      </div>

      <div className="container-site">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-sm text-fg-muted">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>
              © <CopyrightYear /> Senvar
            </p>
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="link-underline relative after:absolute after:inset-x-0 after:-inset-y-1.5">
                {link.label}
              </Link>
            ))}
          </div>
          <a href="#main-content" className="link-underline relative after:absolute after:inset-x-0 after:-inset-y-1.5">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
