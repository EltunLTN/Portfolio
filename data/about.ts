export type AboutJourneyItem = {
  id: string;
  label: string;
  title: string;
  description: string;
};

export const ABOUT_INTRO = {
  identity:
    "I am Eltun Jalilli, an AI-focused software developer exploring machine learning, intelligent applications and the systems that connect data, logic and human decisions.",
  focus:
    "My work sits between analytical reasoning and creative experimentation. I care about how a system performs, why it should exist and how clearly people can interact with it.",
} as const;

export const ABOUT_JOURNEY: AboutJourneyItem[] = [
  {
    id: "curiosity",
    label: "Curiosity",
    title: "Question the obvious",
    description:
      "Understand how systems work, why patterns appear and how a difficult problem changes when viewed from another angle.",
  },
  {
    id: "logic",
    label: "Logic",
    title: "Build the structure",
    description:
      "Transform abstract ideas into precise instructions, repeatable processes and maintainable software.",
  },
  {
    id: "intelligence",
    label: "Machine learning",
    title: "Learn from patterns",
    description:
      "Use data to estimate possibilities, compare approaches and improve decisions without hiding uncertainty.",
  },
  {
    id: "creation",
    label: "Product development",
    title: "Turn ideas into products",
    description:
      "Connect models, services and interfaces until an idea becomes something functional and useful.",
  },
  {
    id: "direction",
    label: "AI engineering",
    title: "Design the next move",
    description:
      "Combine machine learning, software architecture and product thinking to create reliable intelligent systems.",
  },
];

export const PRINCIPLES = [
  {
    title: "Think in systems",
    description:
      "Understand the relationships, constraints and consequences behind every component.",
  },
  {
    title: "Build with purpose",
    description:
      "Technology should solve a meaningful problem rather than exist only as a demonstration.",
  },
  {
    title: "Test assumptions",
    description:
      "Ideas become reliable only when they are questioned, measured and improved.",
  },
  {
    title: "Keep learning",
    description:
      "Every project is both a result and a new source of questions.",
  },
] as const;

export const CORE_TRAITS = [
  "Analytical",
  "Curious",
  "Strategic",
  "Adaptive",
  "Persistent",
  "Creative",
] as const;

// Intentionally empty until factual dates or roles are provided.
export const PROFESSIONAL_TIMELINE: Array<{
  period: string;
  title: string;
  description: string;
}> = [];
