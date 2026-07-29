import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clapperboard, Crown } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { getPublishedCounts } from "@/lib/archive/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Archives",
  description:
    "Three focused personal archives: books, cinema and analysed chess games.",
};

const archives = [
  {
    href: "/about/library",
    eyebrow: "Library",
    title: "Books",
    description: "Books I have read, am reading or plan to read.",
    countKey: "books" as const,
    countLabel: "published books",
    icon: BookOpen,
    className: "about-archive-panel--library",
  },
  {
    href: "/about/cinema",
    eyebrow: "Cinema",
    title: "Films",
    description: "Films that stayed with me.",
    countKey: "films" as const,
    countLabel: "published films",
    icon: Clapperboard,
    className: "about-archive-panel--cinema",
  },
  {
    href: "/about/chess",
    eyebrow: "Chess",
    title: "Chess",
    description: "Games, decisions, mistakes and decisive moves.",
    countKey: "chess" as const,
    countLabel: "published games",
    icon: Crown,
    className: "about-archive-panel--chess",
  },
];

export default async function AboutPage() {
  const counts = await getPublishedCounts().catch(() => ({
    books: 0,
    films: 0,
    chess: 0,
  }));

  return (
    <main id="main-content" className="about-gateway">
      <PageContainer className="about-gateway__header">
        <p className="eyebrow">About / Archives</p>
        <h1>Three ways of paying attention.</h1>
        <p>Choose an archive to enter.</p>
      </PageContainer>
      <PageContainer className="about-archive-grid">
        {archives.map((archive) => {
          const Icon = archive.icon;
          return (
            <Link
              key={archive.href}
              href={archive.href}
              className={`about-archive-panel ${archive.className}`}
            >
              <div className="about-archive-panel__visual" aria-hidden="true">
                <Icon strokeWidth={1.2} />
                <i />
                <i />
                <i />
              </div>
              <div className="about-archive-panel__copy">
                <p>{archive.eyebrow}</p>
                <h2>{archive.title}</h2>
                <p>{archive.description}</p>
                <span>
                  {counts[archive.countKey]} {archive.countLabel}
                </span>
              </div>
              <span className="about-archive-panel__action">
                Enter archive <ArrowRight size={17} aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </PageContainer>
    </main>
  );
}
