import type { Metadata } from "next";
import { CapabilityPreview } from "@/components/home/CapabilityPreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { HomeContactCTA } from "@/components/home/HomeContactCTA";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntroduction } from "@/components/home/HomeIntroduction";
import { PhilosophyPreview } from "@/components/home/PhilosophyPreview";

export const metadata: Metadata = {
  title: {
    absolute: "PROBABIL — Intelligence, Structured",
  },
  description:
    "PROBABIL turns uncertainty into intelligent software systems through AI engineering, machine learning and deliberate product architecture.",
  keywords: [
    "PROBABIL",
    "AI Engineer",
    "Machine Learning Developer",
    "Software Developer",
  ],
  authors: [{ name: "PROBABIL" }],
  creator: "PROBABIL",
  openGraph: {
    type: "website",
    title: "PROBABIL — Intelligence, Structured",
    description:
      "A digital atelier for AI engineering, machine learning and deliberate software systems.",
    siteName: "PROBABIL",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 1024,
        alt: "PROBABIL — intelligence structured into software systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PROBABIL — Intelligence, Structured",
    description:
      "A digital atelier for AI engineering, machine learning and deliberate software systems.",
    images: ["/og.png"],
  },
};

export default function Home() {
  return (
    <main id="main-content" className="home-exhibition">
      <HomeHero />
      <HomeIntroduction />
      <CapabilityPreview />
      <FeaturedProjects />
      <PhilosophyPreview />
      <HomeContactCTA />
    </main>
  );
}
