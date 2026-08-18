import type { Metadata } from "next";

import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Industries } from "@/components/Industries";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { WebsiteReviewCTA } from "@/components/WebsiteReviewCTA";
import { Contact } from "@/components/Contact";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description:
    "Websites, custom software and automation for local service businesses.",
  url: site.url,
  email: site.email,
  areaServed: "Nova Scotia, Canada",
  address: {
    "@type": "PostalAddress",
    addressRegion: "NS",
    addressCountry: "CA",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      <Services />
      <Industries />
      <Work />
      <Process />
      <About />
      <WebsiteReviewCTA />
      <Contact />
    </>
  );
}
