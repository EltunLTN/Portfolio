import { CapabilityPreview } from "@/components/home/CapabilityPreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { HomeContactCTA } from "@/components/home/HomeContactCTA";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntroduction } from "@/components/home/HomeIntroduction";
import { PhilosophyPreview } from "@/components/home/PhilosophyPreview";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Eltun Jalilli",
  alternateName: "PROBABIL",
  jobTitle: ["AI Engineer", "Software Developer"],
  description:
    "AI-focused software developer building intelligent systems from complex ideas.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main id="main-content">
        <HomeHero />
        <HomeIntroduction />
        <FeaturedProjects />
        <CapabilityPreview />
        <PhilosophyPreview />
        <HomeContactCTA />
      </main>
    </>
  );
}
