import { SiteExperience } from "@/components/layout/SiteExperience";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Eltun Jalilli",
  alternateName: "PROBABIL",
  jobTitle: ["AI Engineer", "Machine Learning Developer", "Software Engineer"],
  description:
    "AI engineer and software developer exploring probability, logic, strategy and creation.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteExperience />
    </>
  );
}

