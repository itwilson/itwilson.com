import type { StepId } from "@/content/steps";

// Text in [square brackets] is still to come from Ian. It shows as a dashed placeholder.
// After a change here, run `pnpm resume:pdf` to update the PDF as well.

export type Role = {
  id: string;
  years: string;
  org: string;
  title: string;
  steps: StepId[];
  bullets: string[];
};

export const roles: Role[] = [
  {
    id: "thrivent-staff",
    years: "2023 to now",
    org: "Thrivent",
    title: "Staff Engineer",
    steps: [
      "discover",
      "define",
      "ideate",
      "validate",
      "design-architect",
      "build",
      "ship",
      "measure-iterate",
    ],
    bullets: [
      "Led end-to-end development and launch of the public Money Canvas Growth experience, with A/B/C-tested variations that strongly increased engagement and qualified conversions",
      "Now on a skunkworks team exploring the future of digital planning",
      "Work hand in hand with design and product to navigate complex environments and launch impactful projects quickly",
    ],
  },
  {
    id: "encontext",
    years: "2018 to now",
    org: "EnContext",
    title: "Founder",
    steps: [
      "discover",
      "define",
      "ideate",
      "validate",
      "design-architect",
      "build",
      "ship",
      "measure-iterate",
    ],
    bullets: [
      "Building Arcs, which connects design, development and product by pulling their existing data from many sources into one platform for collaboration, documentation and project management",
      "Running product, design and engineering end to end",
      "Set the vision and direction for Arcs, which is still in discovery",
    ],
  },
  {
    id: "dscout",
    years: "2022 to 2023",
    org: "dscout",
    title: "Lead Software Developer",
    steps: ["define", "design-architect", "build", "ship"],
    bullets: [
      "Led the core product development team through major feature launches",
      "Started a new AI-enabled analysis product",
    ],
  },
  {
    id: "thrivent-technologist",
    years: "2021 to 2022",
    org: "Thrivent",
    title: "Senior Creative Technologist",
    steps: ["discover", "define", "ideate", "validate", "design-architect"],
    bullets: [
      "Led the definition and prototyping of a new post-login tech stack, environment and experience",
    ],
  },
  {
    id: "fjord",
    years: "2015 to 2021",
    org: "Fjord / Accenture",
    title: "Senior User Experience Designer",
    steps: [
      "discover",
      "define",
      "ideate",
      "validate",
      "design-architect",
      "build",
      "measure-iterate",
    ],
    bullets: [
      "Co-led teams delivering design, innovation and strategy for clients in healthcare, hospitality, consumer products, energy, insurance and finance",
      "Conducted UX research, wireframing and prototyping",
      "Fjord Chicago’s data and design ambassador",
      "Physical prototyping lead for Fjord Makeshop",
    ],
  },
  {
    id: "epic",
    years: "2014",
    org: "Epic",
    title: "User Experience Design Intern",
    steps: ["discover", "ideate", "design-architect"],
    bullets: [
      "Managed a project team of interns and full-time staff on an information visualization system",
      "Helped shift Epic’s UX capability from visual design toward design-led innovation",
    ],
  },
];

export const toolkit = [
  {
    range: "01 to 03, Discover to Ideate",
    title: "Shape it",
    tools: [
      "Contextual research",
      "Interviews",
      "Task analysis",
      "Competitive analysis",
      "Personas",
      "Service blueprints",
      "Product strategy",
      "Information architecture",
    ],
  },
  {
    range: "04 to 05, Validate to Design",
    title: "Make it tangible",
    tools: [
      "Interaction design",
      "Wireframing",
      "Visual design",
      "Prototyping",
      "Design systems",
      "Figma",
      "Usability testing",
      "Arduino and Processing",
    ],
  },
  {
    range: "06 to 08, Build to Measure",
    title: "Ship and measure it",
    tools: [
      "TypeScript",
      "React and Next.js",
      "Node.js",
      "GraphQL",
      "SQL and MongoDB",
      "Python",
      "LLMs and AI agents",
      "D3",
      "CI, Jest and Git",
    ],
  },
];

export type Fact = { years: string; name: string; detail: string };

export const education: Fact[] = [
  {
    years: "2015",
    name: "Georgia Institute of Technology",
    detail: "Master’s, Human-Computer Interaction (Industrial Design track)",
  },
  {
    years: "2013",
    name: "Iowa State University",
    detail:
      "Bachelor’s, Industrial Design. Minors in General Business and Music Technology",
  },
];

export const research: Fact[] = [
  {
    years: "2015 to 2021",
    name: "Fjord Makeshop, Chicago",
    detail:
      "Designed and built wearables, IoT devices and environments for clients and internal initiatives.",
  },
  {
    years: "2013 to 2015",
    name: "Interactive Product Development Lab, Georgia Tech",
    detail:
      "Soft and hard wearable technology research with Arduino, Intel Edison and Galileo, and Raspberry Pi.",
  },
  {
    years: "2013 to 2014",
    name: "Sonification Lab, Georgia Tech",
    detail:
      "Designed and ran user acceptance testing on an accessible fantasy football site for people who are visually impaired.",
  },
];

export const recognition = [
  "Transforming Data with Intelligence Best Practice Award",
  "Georgia Tech Convergence Innovation Competition, finalist",
  "Campus Movie Fest Georgia Tech, Best Picture (2014, 2015)",
  "Calphalon Best Process Award",
  "President’s Award for Competitive Excellence",
];

export const industries = [
  "Financial services",
  "Healthcare",
  "Government",
  "Consumer goods",
  "Communications and media",
  "Energy and resources",
];
