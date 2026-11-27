import heroPoster from "@/assets/media/hero-poster.jpg";
import type { VideoSource } from "@/lib/media";
import { primaryCta } from "./navigation";
import { serviceBySlug } from "./services";

/* ─── 1. Hero ─── */

export const hero = {
  eyebrow: "Technology consulting & engineering",
  /** Each entry renders as its own line; `accent` lines use citron. */
  headline: [
    { text: "Clear thinking.", accent: false },
    { text: "Solid systems.", accent: true },
  ],
  lede: "We help businesses plan, build and improve the technology they depend on.",
  primaryAction: primaryCta,
  secondaryAction: { label: "Explore our services", href: "/services" },
  backdrop: {
    // Interim stock footage: Mixkit #29992 (Mixkit Stock Video Free License,
    // commercial use permitted). No identifiable faces. Replace with our own
    // footage: real work filmed slowly, graded dark, 10–20 s seamless loop.
    sources: [{ src: "/media/hero-workshop-720.v1.mp4", type: "video/mp4" }] as VideoSource[],
    // First frame, statically imported: Next inlines a blur placeholder and
    // serves responsive AVIF/WebP.
    poster: heroPoster,
  },
  servicesLabel: "What we do",
};

/* ─── 2. Problems we solve ─── */

export const problems = {
  eyebrow: "Where we come in",
  title: "Most technology problems start as business problems.",
  intro: "If one of these sounds familiar, that’s usually where a useful conversation starts.",
  items: [
    {
      text: "Orders, stock and customers are tracked across spreadsheets and chat threads.",
      service: serviceBySlug("software-engineering"),
    },
    {
      text: "Everyone wants to use AI, but no one can say where it would actually pay off.",
      service: serviceBySlug("ai-data"),
    },
    {
      text: "The cloud bill grows every month, and nobody can explain why.",
      service: serviceBySlug("cloud-platforms"),
    },
    {
      text: "Calls go unanswered when the team is out of the office, and customers give up.",
      service: serviceBySlug("voip-cloud-pbx"),
    },
    {
      text: "A key client sent a security questionnaire you can’t confidently answer.",
      service: serviceBySlug("security-risk"),
    },
    {
      text: "Big technology decisions get made without anyone senior to weigh them up.",
      service: serviceBySlug("strategy-enablement"),
    },
  ],
};

/* ─── 6. Closing call to action ───
   DRAFT: "what happens next" describes the intended process; no reply-time
   promise until one is decided. */

export const closing = {
  eyebrow: "Start a conversation",
  title: "Have a problem worth solving?",
  body: "Tell us where things stand. We’ll come back with honest questions and a sensible next step, even if that step isn’t us.",
  action: primaryCta,
  stepsLabel: "What happens next", // steps are shared: see nextSteps in content/contact.ts
};
