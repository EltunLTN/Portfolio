import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";
import { PageContainer } from "./PageContainer";

export function SiteFooter() {
  const profileLinks = Object.entries(SITE_CONFIG.profiles).filter(
    (entry): entry is [string, string] => Boolean(entry[1]),
  );

  return (
    <footer className="site-footer">
      <PageContainer className="site-footer__grid">
        <div>
          <Link className="site-footer__brand" href="/">
            PROBABIL
          </Link>
          <p>Intelligent systems, clearly built.</p>
        </div>
        <nav aria-label="Footer navigation">
          {SITE_CONFIG.navigation.slice(1).map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        {profileLinks.length ? (
          <div className="site-footer__profiles">
            {profileLinks.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
          </div>
        ) : null}
        <small>© {new Date().getFullYear()} Eltun Jalilli</small>
      </PageContainer>
    </footer>
  );
}
