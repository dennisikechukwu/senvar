/* DRAFT privacy policy. Not legal advice: have it reviewed before launch.

   It describes only what this site actually does today: a contact form,
   no advertising or tracking cookies, no analytics. Update it whenever that
   changes (e.g. adding analytics, a newsletter or booking tool).

   Fill in `details`. Any `{token}` without a value renders as a highlighted
   blank, and the page asks search engines not to index it until all are set. */

export const privacyDetails: Record<string, string | undefined> = {
  /** Registered legal name of the business, e.g. "Senvar Technologies Ltd". */
  entity: undefined,
  /** Address for privacy requests. */
  email: undefined,
  /** Hosting provider, e.g. "Vercel Inc.". */
  hosting: undefined,
  /** How long enquiries are kept when no work follows, e.g. "12 months". */
  retention: undefined,
  /** Date of the last change, e.g. "1 December 2026". */
  updated: undefined,
};

/** Labels shown in place of missing details. */
export const privacyBlanks: Record<string, string> = {
  entity: "Legal entity name",
  email: "Privacy contact email",
  hosting: "Hosting provider",
  retention: "Retention period",
  updated: "Date",
};

export const privacyPage = {
  metadata: {
    title: "Privacy policy",
    description: "How Senvar handles the information you share through this website.",
  },
  eyebrow: "Legal",
  title: "Privacy policy",
  lede: "How we handle the information you share with us through this website. Plain language, no surprises.",
  contentsLabel: "On this page",
  updatedLabel: "Last updated: {updated}",
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: [
        "This website is operated by {entity} (“Senvar”, “we”, “us”). If you have any question about this policy or your information, contact us at {email}.",
      ],
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      body: [
        "When you use our contact form, we collect your name, your email address, your company name if you give it, the services you select, and your message.",
        "We do not use advertising or tracking cookies, and we do not run analytics on this website.",
        "Like any website, our hosting provider processes technical information such as IP addresses and browser details to deliver pages and keep the site secure.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      body: [
        "We use the details you send only to reply to your enquiry and, if we decide to work together, to manage that relationship.",
        "We do not sell your information, and we do not add you to marketing lists.",
      ],
    },
    {
      id: "who-we-share-it-with",
      title: "Who we share it with",
      body: [
        "We use a small number of service providers to run this website and deliver email: our hosting provider, {hosting}, and our email delivery provider, Resend. They process information on our behalf and only as needed to provide their service.",
        "We do not share your information with anyone else unless the law requires it.",
      ],
    },
    {
      id: "how-long-we-keep-it",
      title: "How long we keep it",
      body: [
        "If we don’t go on to work together, we keep your enquiry for {retention} and then delete it. If we do work together, we keep what we need for the length of that relationship and any period the law requires.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: [
        "Depending on where you live, you may have the right to access the information we hold about you, correct it, ask us to delete it, or object to how we use it. To do any of these, contact {email}.",
        "You also have the right to complain to the data protection authority where you live.",
      ],
    },
    {
      id: "security",
      title: "Security",
      body: [
        "We use reputable providers, send information over encrypted connections, and limit access to enquiries to the people who need it.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: ["If we change how we handle information, we will update this page and the date below."],
    },
  ],
};
