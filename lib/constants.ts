export const NAVIGATION_ITEMS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
  { label: "PHILOSOPHY", href: "#philosophy" },
  { label: "CONTACT", href: "#contact" },
] as const;

export const HERO_CONTENT = {
  label: "PROBABILITY // INTELLIGENCE // CREATION",
  name: "ELTUN JALILLI",
  alias: "PROBABIL",
  statement: ["I TURN UNCERTAINTY", "INTO SYSTEMS."],
  supporting:
    "AI engineer and software developer exploring the space between probability, logic, strategy and creation.",
  primaryAction: "EXPLORE THE UNIVERSE",
  secondaryAction: "VIEW MY WORK",
  quote: "“God does not play dice.”",
  response: "Perhaps. But every creation begins with possibility.",
} as const;

export const PROBABILITY_PHRASES = [
  "CHANCE CREATES THE POSITION.",
  "CHOICE DETERMINES THE MOVE.",
  "UNCERTAINTY IS NOT DISORDER.",
  "EVERY SYSTEM BEGINS AS A QUESTION.",
  "LOGIC IS THE ARCHITECTURE OF CHAOS.",
  "POSSIBILITY PRECEDES CREATION.",
  "THE UNKNOWN IS A SPACE FOR DESIGN.",
  "ORDER IS BUILT, NOT DISCOVERED.",
] as const;

export const PLACEHOLDER_SECTIONS = [
  { id: "about", index: "01", title: "ABOUT" },
  { id: "projects", index: "02", title: "PROJECTS" },
  { id: "skills", index: "03", title: "SKILLS" },
  { id: "philosophy", index: "04", title: "PHILOSOPHY" },
  { id: "contact", index: "05", title: "CONTACT" },
] as const;

export const FEATURE_FLAGS = {
  cubeNavigation: false,
} as const;

export const ANIMATION_TIMING = {
  heroDelay: 0.12,
  heroStep: 0.1,
  probabilityCooldown: 1400,
  phraseVisibility: 2600,
  loaderSafetyTimeout: 6000,
} as const;

export const PROFILE_LINKS = {
  github: null,
  linkedin: null,
  email: null,
} as const;

export const SOUND_ASSETS = {
  ambience: null as string | null,
  die: null as string | null,
  transition: null as string | null,
  hallAmbience: null as string | null,
  knight: null as string | null,
  boardReveal: null as string | null,
  projectSelect: null as string | null,
  projectClose: null as string | null,
  skillsTransition: null as string | null,
  cubeRotate: null as string | null,
  cubeFocus: null as string | null,
  skillSelect: null as string | null,
  cubeReset: null as string | null,
  philosophyTransition: null as string | null,
} as const;

export const QUALITY_SETTINGS = {
  high: { maxDpr: 1.8, particleCount: 420, pointerParallax: true },
  medium: { maxDpr: 1.45, particleCount: 240, pointerParallax: true },
  low: { maxDpr: 1.1, particleCount: 110, pointerParallax: false },
} as const;
