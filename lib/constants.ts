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
  statement: "I TURN UNCERTAINTY INTO SYSTEMS.",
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
} as const;

export const PROFILE_LINKS = {
  github: null,
  linkedin: null,
  email: null,
} as const;

export const SOUND_ASSETS = {
  ambience: null,
  die: null,
  transition: null,
} as const;

