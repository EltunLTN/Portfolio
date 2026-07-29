import { SITE_CONFIG } from "@/data/site";

export function ContactMethods() {
  const methods = [
    { label: "Email", href: SITE_CONFIG.profiles.email },
    { label: "GitHub", href: SITE_CONFIG.profiles.github },
    { label: "LinkedIn", href: SITE_CONFIG.profiles.linkedin },
  ].filter(
    (method): method is { label: string; href: string } =>
      typeof method.href === "string" && method.href.length > 0,
  );

  if (!methods.length) return null;

  return (
    <div className="contact-methods">
      {methods.map((method) => (
        <a key={method.label} href={method.href}>
          <span>{method.label}</span>
          <small>{method.href.replace(/^mailto:/, "")}</small>
        </a>
      ))}
    </div>
  );
}
