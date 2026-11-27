/* ─── The three steps: shared by the homepage section and the Approach page ───
   DRAFT: describes the intended way of working. Senvar to confirm the steps
   and deliverables before launch. Deliberately no durations or guarantees. */

export const approach = {
  eyebrow: "Approach",
  title: "Plan, build, improve. In that order.",
  intro:
    "Every engagement moves through the same three steps, so you always know where the work stands and what comes next.",
  deliverablesLabel: "What you get",
  steps: [
    {
      name: "Plan",
      tagline: "Understand before we build.",
      body: "We map how the work happens today, where it breaks, and what a good outcome looks like for your business. Then we agree a practical direction and a scope you can hold us to.",
      deliverables: [
        "A map of your current systems and workflows",
        "Problems and opportunities, prioritised",
        "Recommended approach and architecture",
        "Scope, milestones and estimate",
      ],
    },
    {
      name: "Build",
      tagline: "Ship in small, visible steps.",
      body: "We build in short cycles, with working results you can review along the way instead of one big reveal at the end. Testing, security and documentation are part of the work, not an afterthought.",
      deliverables: [
        "Working increments you can review",
        "Tested, documented code and configuration",
        "Integrations with the tools you already use",
        "A handover plan for your team",
      ],
    },
    {
      name: "Improve",
      tagline: "Keep it working, then make it better.",
      body: "After launch we watch how it performs, fix what gets in the way, and plan the next improvements with you. Support continues for as long as it is useful to you.",
      deliverables: [
        "Monitoring and support",
        "Performance and cost reviews",
        "An improvement roadmap",
        "Training for your team",
      ],
    },
  ],
};

/* ─── Approach page ─── */

export const approachPage = {
  metadata: {
    title: "Approach",
    description:
      "How Senvar works: plan, build, improve. An illustrative engagement, and the ways you can work with us.",
  },

  /* Illustrative only: NOT a past client project. Timings are examples. */
  example: {
    eyebrow: "Illustrative example",
    title: "What an engagement can look like.",
    disclaimer:
      "This is an illustrative example, not a past client project. It shows how the three steps fit together for a common problem; real timelines depend on scope.",
    scenarioLabel: "The situation",
    scenario:
      "A growing distributor manages orders through spreadsheets and chat messages. Orders get missed, stock counts drift, and customers chase updates by phone.",
    phases: [
      {
        when: "Weeks 1–2",
        step: "Plan",
        title: "Map the order journey",
        body: "Follow an order from enquiry to delivery, find where it breaks, and agree a first version: one place for orders, stock and customer updates.",
      },
      {
        when: "Weeks 3–8",
        step: "Build",
        title: "Build in two-week cycles",
        body: "Orders and customers first, then stock and payments, then automatic customer notifications, each reviewed with the team as it lands.",
      },
      {
        when: "Week 9",
        step: "Build",
        title: "Launch alongside the old way",
        body: "Move live orders across, train the team, and run both processes side by side for a week before switching over.",
      },
      {
        when: "Ongoing",
        step: "Improve",
        title: "Remove friction, add what’s next",
        body: "Watch how it’s used, fix what slows people down, and plan the next priorities, such as reporting and supplier ordering.",
      },
    ],
    resultLabel: "The aim",
    result:
      "One source of truth for orders, far less copying between tools, and customers who know where their order is without having to ask.",
  },

  /* DRAFT: engagement shapes to confirm. No prices until decided. */
  engagements: {
    eyebrow: "Ways to work with us",
    title: "Three ways to start.",
    intro: "Most clients begin with a focused piece of work, then decide what comes next.",
    bestForLabel: "Best for",
    includesLabel: "Typically includes",
    items: [
      {
        name: "Advisory sprint",
        body: "A short, fixed-scope engagement to answer a specific question: where AI could help, whether your cloud setup is sound, or what to build first.",
        bestFor: "Deciding what to do next, with evidence.",
        includes: ["Assessment of the current state", "Clear recommendations", "A prioritised roadmap"],
      },
      {
        name: "Build project",
        body: "We design and deliver a defined system or upgrade in visible steps, with the scope and estimate agreed before work begins.",
        bestFor: "Something specific that needs to exist or be fixed.",
        includes: ["Discovery and design", "Delivery in short cycles", "Testing, documentation and handover"],
      },
      {
        name: "Ongoing partnership",
        body: "Continued support and improvement after launch, or part-time technology leadership on a retainer.",
        bestFor: "Keeping systems healthy and decisions sound.",
        includes: ["Monitoring and support", "Regular improvement cycles", "Fractional CTO time"],
      },
    ],
  },
};
