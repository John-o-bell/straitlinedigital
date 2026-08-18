/**
 * Copy and sample details for Straitline Digital concept websites.
 * These names are fictional. Phone numbers use the 555 exchange.
 */

export const conceptNotice = "Straitline Digital Concept Project" as const;

export const harbour = {
  slug: "harbour-roofing",
  href: "/work/harbour-roofing",
  name: "Harbour Roofing & Exteriors",
  shortName: "Harbour Roofing",
  industry: "Roofing / Exterior Contracting",
  description:
    "Lead-focused contractor website designed around estimate requests, project credibility and mobile conversion.",
  phoneDisplay: "(902) 555-0140",
  phoneTel: "+19025550140",
  headline: "Built to protect what matters.",
  body: "Roofing, siding and exterior solutions designed for Atlantic Canadian homes.",
  primaryCta: "Request a Free Estimate",
  secondaryCta: "View Our Work",
} as const;

export const highland = {
  slug: "highland-earthworks",
  href: "/work/highland-earthworks",
  name: "Highland Earthworks",
  shortName: "Highland Earthworks",
  industry: "Excavation / Landscaping",
  description:
    "Visual service-business concept built around project work, quote requests and clear service-area positioning.",
  phoneDisplay: "(902) 555-0162",
  phoneTel: "+19025550162",
  headline: "Shape the land. Build it right.",
  body: "Excavation, landscaping and site work for residential and commercial properties.",
  primaryCta: "Request a Quote",
  secondaryCta: "Explore Services",
} as const;

export const northshore = {
  slug: "northshore-home-services",
  href: "/work/northshore-home-services",
  name: "Northshore Home Services",
  shortName: "Northshore",
  industry: "Plumbing / HVAC / Electrical",
  description:
    "Mobile-first home-services concept designed to make calling or requesting service extremely easy.",
  phoneDisplay: "(902) 555-0188",
  phoneTel: "+19025550188",
  headline: "Home service without the hassle.",
  body: "Reliable plumbing, heating and electrical service when your home needs it.",
  primaryCta: "Request Service",
  secondaryCta: "Call Now",
} as const;

export const conceptProjects = [harbour, highland, northshore] as const;
