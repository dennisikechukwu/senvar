import { services } from "./services";

/* DRAFT: process and privacy wording describe the intended way of working;
   Senvar to confirm before launch. No reply-time promise until one is decided. */

/** Shared by the homepage closing section and the Contact page. */
export const nextSteps = [
  { title: "Send a short note", body: "A few lines about your business and the problem is enough." },
  { title: "Talk it through", body: "A call to understand the situation and whether we’re the right fit." },
  { title: "Get a clear proposal", body: "A written scope and estimate, so you can decide with confidence." },
];

export const contactPage = {
  metadata: {
    title: "Contact",
    description:
      "Tell us what you’re working on. A few lines are enough to start a conversation with Senvar.",
  },
  eyebrow: "Contact",
  title: "Tell us what you’re working on.",
  lede: "A few lines are enough to start. Every message is read by the people who would do the work.",
  stepsLabel: "What happens next",
  formEyebrow: "Your enquiry",
  formTitle: "Send us a message.",
  faqAction: { label: "Ask us in the form", href: "#enquiry" },
  tipsLabel: "Helpful to include",
  tips: [
    "What your business does, and for whom",
    "What isn’t working, or what you want to build",
    "Any deadline, budget or constraint we should know",
  ],
};

export const SERVICE_UNSURE = "Not sure yet";

export const enquiryForm = {
  fields: {
    name: { label: "Your name", autoComplete: "name" },
    email: { label: "Work email", autoComplete: "email" },
    company: { label: "Company", hint: "Optional", autoComplete: "organization" },
    services: { label: "What do you need help with?", hint: "Optional. Choose any that apply." },
    message: {
      label: "What’s going on?",
      placeholder: "Tell us a little about the business, the problem, and what a good outcome looks like.",
    },
  },
  serviceOptions: [...services.map((s) => s.name), SERVICE_UNSURE],
  errors: {
    nameRequired: "Please tell us your name.",
    emailRequired: "Please enter your email address.",
    emailInvalid: "Please enter a valid email address, like name@company.com.",
    messageRequired: "Please tell us a little about what you need.",
    messageShort: "A little more detail helps. Please write at least 20 characters.",
    messageLong: "Please keep your message under 2,000 characters.",
  },
  privacyNote: "We’ll only use your details to reply to your enquiry.",
  privacyLink: { label: "Privacy policy", href: "/privacy" },
  submit: "Send message",
  submitting: "Sending…",
  failed: "Your message couldn’t be sent. Please try again in a moment.",
  success: {
    title: (firstName: string) => `Thanks, ${firstName}. Your message is on its way.`,
    body: (email: string) => `We’ll read it properly and reply to ${email}.`,
    close: "Close",
  },
};
