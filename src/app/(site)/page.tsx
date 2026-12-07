import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { profile, siteUrl, type SkillId } from "@/data/portfolio";
import { en } from "@/i18n/en";
import { pageMetadata, siteDescription, siteOpenGraph } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("/", siteDescription);

/** The technical skill groups; "other" holds soft skills, which aren't topics. */
const technicalSkills: SkillId[] = ["frontend", "backend", "databases", "desktop", "tools"];

/**
 * Who the site is about, for search engines and AI answers. The WebSite node
 * gives Google the site name to show above results; the Person node links the
 * site to the same person on GitHub and LinkedIn.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: profile.name,
      alternateName: siteOpenGraph.siteName,
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: "Software developer",
      description: en.about.paragraphs[0],
      url: siteUrl,
      email: profile.email,
      sameAs: [profile.github, profile.linkedin],
      address: {
        "@type": "PostalAddress",
        addressRegion: "Quebec",
        addressCountry: "CA",
      },
      knowsLanguage: ["French", "English", "Spanish"],
      knowsAbout: technicalSkills.flatMap((id) => en.skills.groups[id].skills),
    },
  ],
};

/** Work: the headline, then every project as a large card. Everything about me lives on /info. */
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Work />
    </>
  );
}
