import { ABOUT_IDENTITY } from "@/data/about";

export function MindsetPanel() {
  return (
    <aside className="mindset-panel">
      <p className="mindset-panel__label">{ABOUT_IDENTITY.label}</p>
      <h3>{ABOUT_IDENTITY.heading}</h3>
      {ABOUT_IDENTITY.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </aside>
  );
}
