export type AboutPhase =
  | "intro"
  | "journey"
  | "chaos"
  | "principles"
  | "outro";

export type JourneyStage = {
  id: string;
  coordinate: string;
  label: string;
  title: string;
  description: string;
  position: [number, number, number];
  cameraPosition: [number, number, number];
  progressRange: [number, number];
};

export type Principle = {
  coordinate: string;
  title: string;
  description: string;
};

export const ABOUT_INTRO = {
  label: "01 // ABOUT",
  title: "THE HALL OF DECISIONS",
  statement: [
    "EVERY PATH BEGINS WITH UNCERTAINTY.",
    "EVERY DIRECTION IS DEFINED BY A CHOICE.",
  ],
  supporting:
    "I build intelligent systems by combining analytical thinking, creative problem-solving and a deep curiosity about how complex ideas become useful technology.",
  identity:
    "I am Eltun Jalilli, an AI-focused software developer exploring machine learning, intelligent applications and the systems that connect data, logic and human decisions.",
} as const;

export const ABOUT_IDENTITY = {
  label: "THE PLAYER BEHIND THE SYSTEM",
  heading: "I DO NOT FOLLOW STRAIGHT LINES.",
  paragraphs: [
    "The most interesting solutions are rarely found through the most obvious route. Like a knight on a chessboard, I approach problems by changing perspective, connecting distant ideas and looking for paths that are not immediately visible.",
    "My work sits between analytical reasoning and creative experimentation. I care about how a system performs, but also why it should exist, who it helps and how clearly people can interact with it.",
  ],
} as const;

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: "curiosity",
    coordinate: "B1",
    label: "ORIGIN // CURIOSITY",
    title: "QUESTION THE OBVIOUS",
    description:
      "My journey begins with curiosity: understanding how systems work, why patterns appear and how difficult problems can be approached from a different angle.",
    position: [-2.75, 0.1, 3.85],
    cameraPosition: [0, 5.5, 10],
    progressRange: [0.12, 0.24],
  },
  {
    id: "logic",
    coordinate: "C3",
    label: "FOUNDATION // LOGIC",
    title: "BUILD THE STRUCTURE",
    description:
      "Programming taught me to transform abstract ideas into precise instructions, repeatable processes and working systems.",
    position: [-1.65, 0.1, 1.65],
    cameraPosition: [-0.8, 5.2, 8.8],
    progressRange: [0.24, 0.38],
  },
  {
    id: "intelligence",
    coordinate: "E4",
    label: "EVOLUTION // INTELLIGENCE",
    title: "LEARN FROM PATTERNS",
    description:
      "Machine learning expanded that perspective by showing how systems can discover patterns, estimate possibilities and improve decisions through data.",
    position: [0.55, 0.1, 0.55],
    cameraPosition: [0.8, 4.5, 8],
    progressRange: [0.48, 0.61],
  },
  {
    id: "creation",
    coordinate: "F6",
    label: "PRACTICE // CREATION",
    title: "TURN IDEAS INTO PRODUCTS",
    description:
      "I am most engaged when an idea becomes something functional: an intelligent application, an experimental model or a useful interface that solves a real problem.",
    position: [1.65, 0.1, -1.65],
    cameraPosition: [0.4, 3.8, 7.2],
    progressRange: [0.61, 0.73],
  },
  {
    id: "direction",
    coordinate: "H5",
    label: "DIRECTION // AI ENGINEERING",
    title: "DESIGN THE NEXT MOVE",
    description:
      "My current direction is AI engineering: combining machine learning, software architecture and product thinking to create reliable intelligent systems.",
    position: [3.85, 0.1, -0.55],
    cameraPosition: [0, 5.4, 10.8],
    progressRange: [0.73, 0.84],
  },
];

export const CHAOS_LOGIC = {
  statement: [
    "CHAOS IS NOT THE OPPOSITE OF ORDER.",
    "IT IS THE MATERIAL FROM WHICH ORDER IS BUILT.",
  ],
  sides: ["CHAOS", "LOGIC"],
} as const;

export const PRINCIPLES: Principle[] = [
  {
    coordinate: "P1",
    title: "THINK IN SYSTEMS",
    description:
      "Understand the relationships, constraints and consequences behind every component.",
  },
  {
    coordinate: "P2",
    title: "BUILD WITH PURPOSE",
    description:
      "Technology should solve a meaningful problem rather than exist only as a demonstration.",
  },
  {
    coordinate: "P3",
    title: "TEST ASSUMPTIONS",
    description:
      "Good ideas become reliable only when they are questioned, measured and improved.",
  },
  {
    coordinate: "P4",
    title: "KEEP LEARNING",
    description:
      "Every project is both a result and a new source of questions.",
  },
];

export const CORE_TRAITS = [
  "ANALYTICAL",
  "CURIOUS",
  "STRATEGIC",
  "ADAPTIVE",
  "PERSISTENT",
  "CREATIVE",
] as const;

export const ABOUT_OUTRO = {
  label: "THE NEXT POSITION",
  title: "IDEAS BECOME MEANINGFUL WHEN THEY BECOME REAL.",
  supporting:
    "The next chamber contains the systems, experiments and products built from these principles.",
  action: "ENTER THE PROJECT BOARD",
} as const;

export const ABOUT_PHASE_RANGES: Record<
  AboutPhase,
  readonly [number, number]
> = {
  intro: [0, 0.12],
  journey: [0.12, 0.84],
  chaos: [0.38, 0.48],
  principles: [0.84, 0.93],
  outro: [0.93, 1],
};

export function isLegalKnightMove(
  from: JourneyStage["coordinate"],
  to: JourneyStage["coordinate"],
) {
  const fileDistance = Math.abs(
    to.charCodeAt(0) - from.charCodeAt(0),
  );
  const rankDistance = Math.abs(Number(to[1]) - Number(from[1]));
  return (
    (fileDistance === 2 && rankDistance === 1) ||
    (fileDistance === 1 && rankDistance === 2)
  );
}
