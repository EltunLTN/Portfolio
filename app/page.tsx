import type { Metadata } from "next";
import { CapabilityPreview } from "@/components/home/CapabilityPreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { HomeContactCTA } from "@/components/home/HomeContactCTA";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntroduction } from "@/components/home/HomeIntroduction";
import { PhilosophyPreview } from "@/components/home/PhilosophyPreview";

export const metadata: Metadata = {
  title: {
    absolute: "PROBABIL — AI Engineer and Software Developer",
  },
  description:
    "PROBABIL builds intelligent software systems from complex ideas.",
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
    title: "PROBABIL — AI Engineer and Software Developer",
    description:
      "PROBABIL builds intelligent software systems from complex ideas.",
    siteName: "PROBABIL",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 1024,
        alt: "PROBABIL — AI Engineer and Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PROBABIL — AI Engineer and Software Developer",
    description:
      "PROBABIL builds intelligent software systems from complex ideas.",
    images: ["/og.png"],
  },
};

export default function Home() {
  return (
    <main id="main-content">
      <HomeHero />
      <HomeIntroduction />
      <FeaturedProjects />
      <CapabilityPreview />
      <PhilosophyPreview />
      <HomeContactCTA />
    </main>
  );
}
