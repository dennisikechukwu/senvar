import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { primaryCta, primaryNav, tagline } from "@/content/navigation";
import { HeaderShell } from "./header-shell";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

export function SiteHeader() {
  return (
    <HeaderShell>
      <div className="container-site flex h-(--header-h) items-center justify-between">
        <Link href="/" aria-label="Senvar — home" className="-m-2 p-2">
          <Logo title={null} className="h-6 w-auto sm:h-7" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
          <NavLinks items={primaryNav} />
          <ButtonLink href={primaryCta.href} size="sm">
            {primaryCta.label}
          </ButtonLink>
        </nav>

        <MobileMenu items={primaryNav} cta={primaryCta} tagline={tagline} />
      </div>
    </HeaderShell>
  );
}
