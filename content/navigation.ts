export type NavItem = {
  label: string;
  href: string;
};

export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Approach", href: "/approach" },
  { label: "About", href: "/about" },
];

export const primaryCta: NavItem = {
  label: "Discuss your project",
  href: "/contact",
};

export const tagline = "Clear thinking. Solid systems.";

export type NavGroup = { title: string; links: NavItem[] };

/** Footer link groups. Services are added from content/home.ts in the footer. */
export const footerNav: NavGroup[] = [
  {
    title: "Company",
    links: [
      { label: "Approach", href: "/approach" },
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const descriptor = "Technology consulting & engineering";

export const legalLinks: NavItem[] = [{ label: "Privacy policy", href: "/privacy" }];
