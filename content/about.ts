/* DRAFT: principles are drafted from the brand personality in the brief
   (precise, composed, curious, accountable). Senvar to confirm before launch.

   Team profiles are deliberately empty: names, roles and background must come
   from the founders. Never fill these in with invented details. */

export type TeamMember = {
  /** Leave undefined until confirmed; the page shows a labelled placeholder. */
  name?: string;
  role?: string;
  bio?: string;
  portrait: { id: string; brief: string };
};

export const aboutPage = {
  metadata: {
    title: "About",
    description:
      "Senvar is a founder-led technology consulting and engineering firm. The people you talk to are the people who do the work.",
  },
  eyebrow: "About",
  title: "The people you talk to are the people who do the work.",
  lede: "Senvar is a technology consulting and engineering firm for growing businesses. We plan, build and improve the systems you depend on, and we stay accountable for how they work.",

  principles: {
    eyebrow: "What we believe",
    title: "Four principles behind every project.",
    items: [
      {
        title: "Clarity before code",
        body: "We describe the problem in plain language and agree what success looks like before anything gets built.",
      },
      {
        title: "Small, visible steps",
        body: "Work arrives in pieces you can see and test, so there are no big reveals and no late surprises.",
      },
      {
        title: "Your business first",
        body: "We learn how your business actually runs, because the right technology depends on it.",
      },
      {
        title: "Accountable after launch",
        body: "We judge our work by whether it works for you, and we stay involved to make sure it does.",
      },
    ],
  },

  team: {
    eyebrow: "The team",
    title: "Who you’ll work with.",
    intro:
      "Senvar is founder-led. You work directly with the people below, from the first conversation to long-term support.",
    pending: {
      name: "Name to confirm",
      role: "Role to confirm",
      bio: "Background to confirm: experience, strengths, and the work this person leads at Senvar.",
    },
    members: [
      {
        portrait: { id: "IMG-07", brief: "Founder portrait: natural light, at work, relaxed, not posed against a wall" },
      },
      {
        portrait: { id: "IMG-08", brief: "Founder portrait: same setting and light as IMG-07, so the pair match" },
      },
    ] satisfies TeamMember[],
  },
};
