export const SITE_CONFIG = {
  name: "Eltun Jalilli",
  alias: "PROBABIL",
  role: "AI Engineer // Software Developer",
  description:
    "AI-focused software developer working across machine learning, backend systems and interactive digital products.",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/skills" },
    { label: "Philosophy", href: "/philosophy" },
    { label: "Contact", href: "/contact" },
  ],
  profiles: {
    email: "mailto:eltunjalilli@gmail.com",
    github: null as string | null,
    linkedin: null as string | null,
  },
  availability:
    "Available for conversations about AI engineering, machine-learning systems and useful software products.",
} as const;
