import aiDataPhoto from "@/assets/media/services/ai-data.jpg";
import cloudPhoto from "@/assets/media/services/cloud-platforms.jpg";
import securityPhoto from "@/assets/media/services/security-risk.jpg";
import softwarePhoto from "@/assets/media/services/software-engineering.jpg";
import strategyPhoto from "@/assets/media/services/strategy-enablement.jpg";
import voipPhoto from "@/assets/media/services/voip-cloud-pbx.jpg";
import type { StaticImageData } from "next/image";

/* ─── Services: the single source for every page that mentions them ───
   Built from the original ten-pillar catalogue. Phrased as readiness and
   coordination where delivery capability is not yet confirmed: no
   certification promises, no performance claims, no invented results.

   Interim photography from Unsplash (Unsplash License: free for commercial
   use, no attribution required), chosen with no identifiable faces so no
   stranger reads as a Senvar team member. Credits: AI & Data, Luke Chesser ·
   Cloud & Platforms, Beatriz Cattel · Software Engineering, Compagnons ·
   Security & Risk, Jakub Żerdzicki · Strategy & Enablement, Compagnons ·
   VoIP & Cloud PBX, Julian Hochgesang.

   DRAFT: VoIP & Cloud PBX was added after the original catalogue; confirm its
   scope and wording before launch. */

export type Service = {
  slug: string;
  index: string;
  name: string;
  href: string;
  /** One line: used on cards, rows and metadata. */
  summary: string;
  /** Opening paragraph on the service's own page. */
  intro: string;
  /** "You might need this if…" */
  signs: string[];
  /** What should be different afterwards. Aims, not guarantees. */
  outcomes: string[];
  deliverables: string[];
  specialisms: string[];
  approach: { plan: string; build: string; improve: string };
  image: { src?: StaticImageData; alt: string; placeholder: { id: string; brief: string } };
};

const service = (s: Omit<Service, "href">): Service => ({ ...s, href: `/services/${s.slug}` });

export const services: Service[] = [
  service({
    slug: "ai-data",
    index: "01",
    name: "AI & Data",
    summary:
      "Find where AI and data will genuinely pay off, then build the foundations to use them well.",
    intro:
      "Most businesses already hold the data to make better decisions and remove repetitive work. We help you find where AI and analytics will genuinely pay off, then build the foundations to use them safely.",
    signs: [
      "Everyone wants to use AI, but no one can say where it would actually pay off.",
      "Reports take days to put together, and the numbers still don’t agree.",
      "Data lives in spreadsheets, inboxes and tools that don’t talk to each other.",
      "You’re unsure what information is safe to share with AI tools.",
    ],
    outcomes: [
      "A short list of AI and data opportunities, ranked by value and effort",
      "Numbers the whole team can find and trust",
      "Automation that removes repetitive work without adding risk",
    ],
    deliverables: [
      "AI and data readiness assessment",
      "Prioritised use-case roadmap",
      "Data model and architecture design",
      "Dashboards built on a single source of truth",
      "Working prototypes and production AI workflows",
      "Guidelines for responsible, secure AI use",
    ],
    specialisms: [
      "AI strategy and readiness assessments",
      "Use-case discovery and prioritisation",
      "Generative AI and LLM solution design",
      "Workflow and process automation",
      "Data strategy, architecture and warehousing",
      "Business intelligence and analytics",
      "Data quality and governance",
      "AI governance and responsible use",
    ],
    approach: {
      plan: "Map your data, tools and decisions, then score each opportunity by value, effort and risk.",
      build: "Prove one high-value use case on real data, then harden it for everyday use.",
      improve: "Track accuracy and adoption, then extend to the next item on the roadmap.",
    },
    image: {
      src: aiDataPhoto,
      alt: "Analytics dashboard with load-time and session charts on a laptop screen",
      placeholder: { id: "IMG-02", brief: "Working session over a data model or dashboard on a large screen" },
    },
  }),
  service({
    slug: "cloud-platforms",
    index: "02",
    name: "Cloud & Platforms",
    summary: "Cloud foundations that are reliable, secure and cost what they should.",
    intro:
      "Your infrastructure should be dependable, secure and predictable in cost. We design, migrate and run cloud platforms with the automation that keeps them that way.",
    signs: [
      "The cloud bill grows every month, and nobody can explain why.",
      "Releases are manual, slow or nerve-racking.",
      "Only one person really knows how production works.",
      "You’re not sure how quickly you could recover from an outage.",
    ],
    outcomes: [
      "Infrastructure you can understand, rebuild and change safely",
      "Routine releases instead of risky ones",
      "Cloud spend that is visible and under control",
    ],
    deliverables: [
      "Cloud architecture review and target design",
      "Migration and modernisation plan",
      "Infrastructure as code and CI/CD pipelines",
      "Monitoring, alerting and runbooks",
      "Cost review with prioritised savings",
      "Backup and disaster recovery plan",
    ],
    specialisms: [
      "Cloud strategy and architecture",
      "Migration and modernisation",
      "Multi-cloud and hybrid design",
      "Cost optimisation (FinOps)",
      "Disaster recovery and continuity",
      "CI/CD pipelines and infrastructure as code",
      "Containers and Kubernetes",
      "Reliability, observability and DevSecOps",
    ],
    approach: {
      plan: "Review your current setup, costs and risks, and agree a target architecture and migration path.",
      build: "Codify the infrastructure, automate delivery, and move workloads in safe, reversible steps.",
      improve: "Watch reliability and spend, tune what drifts, and keep the documentation current.",
    },
    image: {
      src: cloudPhoto,
      alt: "Hand sketching a diagram with a marker on a glass whiteboard",
      placeholder: { id: "IMG-03", brief: "Architecture sketched on a whiteboard, or a monitoring dashboard close up" },
    },
  }),
  service({
    slug: "software-engineering",
    index: "03",
    name: "Software Engineering",
    summary: "Custom software built around how your business actually works.",
    intro:
      "When off-the-shelf tools stop fitting, we design and build software around how your business actually works, from a first version to a system your team relies on every day.",
    signs: [
      "Orders, stock and customers are tracked across spreadsheets and chat threads.",
      "Your tools don’t talk to each other, so people copy data by hand.",
      "A core system is so fragile that no one wants to touch it.",
      "You have a product idea and need a first version real users can try.",
    ],
    outcomes: [
      "One system that fits your workflow, instead of several that almost do",
      "Software your team can change without fear",
      "A product in users’ hands sooner, then improved with real feedback",
    ],
    deliverables: [
      "Product and workflow discovery",
      "User flows and technical architecture",
      "Web and mobile applications",
      "APIs and integrations with your existing tools",
      "Automated tests and code review",
      "Documentation and handover",
    ],
    specialisms: [
      "Web and mobile applications",
      "APIs and integrations",
      "Cloud-native services",
      "Legacy system modernisation",
      "MVPs and product engineering",
      "QA, test automation and code review",
      "Ongoing maintenance and support",
    ],
    approach: {
      plan: "Map the workflow, define the smallest useful version, and agree the scope and architecture.",
      build: "Ship in short cycles, with working software you can review at every step.",
      improve: "Support it in production, remove friction, and evolve it with your users.",
    },
    image: {
      src: softwarePhoto,
      alt: "Developers at their desks with code open on a large monitor",
      placeholder: { id: "IMG-04", brief: "Code review in progress: two people, one screen, hands and code in view" },
    },
  }),
  service({
    slug: "security-risk",
    index: "04",
    name: "Security & Risk",
    summary:
      "Understand your exposure, and get ready for the audits and questionnaires that matter.",
    intro:
      "Security questions now come from clients, partners and regulators. We help you understand your real exposure, fix what matters most, and prepare for the audits and questionnaires that affect your business.",
    signs: [
      "A key client sent a security questionnaire you can’t confidently answer.",
      "You’re working towards SOC 2, ISO 27001, GDPR or PCI DSS and don’t know where to start.",
      "Access to your systems has grown without anyone reviewing it.",
      "There’s no plan for what happens if something goes wrong.",
    ],
    outcomes: [
      "A clear picture of your risks, in order of priority",
      "Confident, consistent answers to security questionnaires",
      "Readiness for the audits that matter to your customers",
    ],
    deliverables: [
      "Security assessment and architecture review",
      "Identity and access review",
      "Compliance gap analysis and readiness roadmap",
      "Policies and control framework",
      "Incident response plan",
      "Coordination of independent penetration testing",
    ],
    specialisms: [
      "Security assessments and architecture reviews",
      "Cloud security and identity management",
      "Vulnerability management and penetration testing coordination",
      "Incident response planning",
      "Virtual CISO advisory",
      "SOC 2, ISO 27001, GDPR and PCI DSS readiness",
      "Policies, controls and audit preparation",
      "Third-party and vendor risk",
    ],
    approach: {
      plan: "Assess systems, access and processes against the standards that matter to you, and rank the gaps.",
      build: "Fix the highest risks first, write the policies and controls, and prepare the evidence.",
      improve: "Review regularly, support your audits, and keep controls current as you grow.",
    },
    image: {
      src: securityPhoto,
      alt: "Hand ticking through a written checklist beside a laptop",
      placeholder: { id: "IMG-05", brief: "Hands working through an access review or audit checklist" },
    },
  }),
  service({
    slug: "strategy-enablement",
    index: "05",
    name: "Strategy & Enablement",
    summary:
      "Senior technology judgement, clearer processes, and teams equipped to carry the work forward.",
    intro:
      "Good technology decisions need experienced judgement and a clear plan. We act as your technology leadership: setting direction, choosing tools, improving how work gets delivered, and building your team’s capability.",
    signs: [
      "Big technology decisions get made without anyone senior to weigh them up.",
      "You’re choosing between vendors or tools and can’t compare them fairly.",
      "Projects run late, and nobody can say exactly why.",
      "An investor or buyer has asked for a technology review.",
    ],
    outcomes: [
      "A technology roadmap tied to business goals",
      "Decisions made with evidence, not guesswork",
      "A team that delivers predictably and keeps improving",
    ],
    deliverables: [
      "Technology strategy and roadmap",
      "Vendor and tool evaluation",
      "Process maps and improvement plan",
      "Technology due diligence report",
      "Fractional CTO support",
      "Training and team workshops",
    ],
    specialisms: [
      "IT strategy and transformation roadmaps",
      "Vendor and tool selection",
      "Process mapping and automation",
      "IT service management",
      "Agile and delivery improvement",
      "Technology due diligence",
      "Fractional CTO and technical leadership",
      "Training and team upskilling",
    ],
    approach: {
      plan: "Understand your goals, constraints and current capability, and agree priorities and measures of success.",
      build: "Make and record the key decisions, redesign the processes, and support the team through the change.",
      improve: "Review progress regularly, and adjust the roadmap as the business changes.",
    },
    image: {
      src: strategyPhoto,
      alt: "Hand arranging sticky notes on a planning wall",
      placeholder: { id: "IMG-06", brief: "Roadmap workshop: wall of notes, people mid-discussion, faces optional" },
    },
  }),
  service({
    slug: "voip-cloud-pbx",
    index: "06",
    name: "VoIP & Cloud PBX",
    summary: "Business phone systems in the cloud, so every call reaches the right person, wherever they work.",
    intro:
      "Your phone system should work wherever your team does. We plan, set up and support VoIP and cloud PBX systems, so calls reach the right person, costs stay clear, and nobody is tied to a desk phone.",
    signs: [
      "Calls go unanswered when the team is out of the office, and customers give up.",
      "The phone bill is high, and nobody is sure what you’re paying for.",
      "Staff take work calls on personal mobiles, so the contacts leave when they do.",
      "Opening a new office or hiring remotely means waiting weeks for a phone line.",
    ],
    outcomes: [
      "Calls that reach the right person, in the office or away from it",
      "Phone costs that are clear and easy to forecast",
      "Business numbers that stay with the business, not the individual",
    ],
    deliverables: [
      "Calling needs and network readiness review",
      "Platform and provider comparison",
      "Number porting plan",
      "Call flows: menus, queues, ring groups and out-of-hours routing",
      "Setup across desk phones, computers and mobile apps",
      "Staff training and admin handover",
    ],
    specialisms: [
      "Cloud PBX design and setup",
      "SIP trunking",
      "Number porting and new numbers",
      "Auto-attendants, IVR and call queues",
      "Softphones and mobile calling apps",
      "Call recording and reporting",
      "CRM and helpdesk integration",
      "Network readiness for clear calls",
    ],
    approach: {
      plan: "Map how calls come in today, who should answer them, and what your network can carry, then choose the right platform.",
      build: "Port your numbers, build the call flows, and switch over at a quiet time with the old system ready as a fallback.",
      improve: "Review missed calls, call reports and costs, and adjust routing as the team changes.",
    },
    image: {
      src: voipPhoto,
      alt: "Black IP desk phone on an office desk",
      placeholder: { id: "IMG-09", brief: "Desk phone or headset in use at a real workstation, no faces needed" },
    },
  }),
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** For content that must reference a known service; fails loudly on a typo. */
export function serviceBySlug(slug: string): Service {
  const match = getService(slug);
  if (!match) throw new Error(`Unknown service: ${slug}`);
  return match;
}

/* ─── Copy shared by the services overview and detail pages ─── */

export const servicesCopy = {
  eyebrow: "Services",
  title: "Six areas of expertise, built to work together.",
  intro:
    "Each area brings together related specialisms. Most projects draw on more than one, so we plan them as one piece of work.",
  metadataDescription:
    "AI & Data, Cloud & Platforms, Software Engineering, Security & Risk, Strategy & Enablement, and VoIP & Cloud PBX: how Senvar helps growing businesses.",
  explore: (name: string) => `Explore ${name}`,
  detail: {
    breadcrumb: "Services",
    eyebrow: (index: string) => `${index} · Service`,
    included: "What’s included",
    signsEyebrow: "Sound familiar?",
    signsTitle: "You might need this if…",
    outcomesEyebrow: "The aim",
    outcomesTitle: "What changes",
    deliverablesTitle: "What you get",
    specialismsTitle: "What we cover",
    approachEyebrow: "How we work",
    approachTitle: (name: string) => `${name}, step by step.`,
    approachLink: { label: "See our full approach", href: "/approach" },
    relatedEyebrow: "Related services",
    relatedTitle: "Most projects draw on more than one.",
  },
};
