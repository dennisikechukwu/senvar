import { primaryCta } from "./navigation";

/* DRAFT: answers describe the intended way of working. Senvar to confirm
   each one before launch. Nothing here states location, prices or
   response times; add those only once they are decided. */

export type FaqItem = { question: string; answer: string };

export const faq = {
  eyebrow: "FAQ",
  title: "Questions, answered.",
  intro: "The things people usually ask before a first conversation.",
  action: { label: "Ask us something else", href: primaryCta.href },
  items: [
    {
      question: "What kinds of businesses do you work with?",
      answer:
        "Growing businesses, founders and teams who depend on technology but don’t have, or need more than, an in-house team. If technology is slowing the business down, we’re probably worth talking to.",
    },
    {
      question: "Do we need to know exactly what we want before we talk?",
      answer:
        "No. Most projects start with a problem, not a specification. Working out what to do, and what not to do, is what the Plan step is for.",
    },
    {
      question: "How does a project start?",
      answer:
        "With a conversation about where things stand. If we can help, we propose a first step with a clear scope and estimate, so you can decide before any work begins.",
    },
    {
      question: "Can you work with our existing team and tools?",
      answer:
        "Yes. We can lead the work, join your team, or advise alongside your developers, and we build around the tools you already use wherever that makes sense.",
    },
    {
      question: "Who owns what you build?",
      answer:
        "You do. Code, configuration and documentation we create for you are handed over to you, along with the knowledge your team needs to run them.",
    },
    {
      question: "What happens after launch?",
      answer:
        "That’s the Improve step: monitoring, fixes and planned improvements, for as long as it’s useful to you. You can also take it in-house; we’ll make the handover straightforward.",
    },
  ] satisfies FaqItem[],
};
