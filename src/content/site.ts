/**
 * Single source of truth for site copy and contact details.
 * Edit this file to update content without touching component markup.
 */

export const site = {
  name: "Straitline Digital",
  wordmark: { top: "STRAITLINE", bottom: "DIGITAL" },
  tagline: "Websites • Software • Automation",
  location: "Nova Scotia, Canada",
  email: "hello@straitlinedigital.ca",
  url: "https://straitlinedigital.ca",
} as const;

export const reviewSubject = "Free Website Review";

export const mailto = {
  plain: `mailto:${site.email}`,
  review: `mailto:${site.email}?subject=${encodeURIComponent(reviewSubject)}`,
} as const;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  eyebrow: "Nova Scotia digital studio",
  headline: "Your business deserves a website that brings in business.",
  body: "Straitline Digital builds fast, modern websites and software for businesses that want to spend less time fighting technology and more time growing.",
  primaryCta: "Get a free website review",
  secondaryCta: "See our work",
} as const;

export type Service = {
  title: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  {
    title: "Website Design & Development",
    description:
      "Fast, mobile-friendly websites built around turning visitors into customers.",
    points: ["Design & build", "Mobile performance", "Contact & quote flows"],
  },
  {
    title: "Business Automation",
    description:
      "Automate repetitive tasks, follow-ups, reporting and workflows.",
    points: ["Lead follow-up", "Scheduling & reminders", "Reporting"],
  },
  {
    title: "Custom Software",
    description:
      "Simple software built around the way your business actually operates.",
    points: ["Internal tools", "Job & client tracking", "Integrations"],
  },
];

export const industries = {
  headline: "Built for businesses where every lead matters.",
  body: [
    "Most of our work is with local service businesses — the kind where a single missed enquiry is a job that went to someone else. When your website is slow, hard to read on a phone, or buries your phone number, that cost is real.",
    "We keep things practical: a site that loads quickly, explains what you do, and makes it obvious how to get a quote.",
  ],
  list: [
    "Contractors",
    "Landscapers",
    "Electricians",
    "Plumbers",
    "HVAC",
    "Roofers",
    "Cleaning companies",
    "Other local service businesses",
  ],
  focus: [
    {
      title: "Clear calls to action",
      description:
        "Call, text, or request a quote from any screen without hunting for it.",
    },
    {
      title: "Mobile performance",
      description:
        "Most people find you on a phone, often on a weak connection. The site is built for that first.",
    },
    {
      title: "Quote requests that arrive",
      description:
        "Short, sensible forms that reach your inbox and are easy to reply to.",
    },
    {
      title: "A professional first impression",
      description:
        "Clean design and honest copy that reflect the standard of your work.",
    },
  ],
} as const;

export type ProjectPreview = "harbour" | "highland" | "northshore";

export type Project = {
  title: string;
  type: string;
  description: string;
  href: string;
  preview: ProjectPreview;
};

export const projects: Project[] = [
  {
    title: "Harbour Roofing & Exteriors",
    type: "Roofing / Exterior Contracting",
    description:
      "Lead-focused contractor website designed around estimate requests, project credibility and mobile conversion.",
    href: "/work/harbour-roofing",
    preview: "harbour",
  },
  {
    title: "Highland Earthworks",
    type: "Excavation / Landscaping",
    description:
      "Visual service-business concept built around project work, quote requests and clear service-area positioning.",
    href: "/work/highland-earthworks",
    preview: "highland",
  },
  {
    title: "Northshore Home Services",
    type: "Plumbing / HVAC / Electrical",
    description:
      "Mobile-first home-services concept designed to make calling or requesting service extremely easy.",
    href: "/work/northshore-home-services",
    preview: "northshore",
  },
];

export const process = [
  {
    step: "01",
    title: "We look at what you have",
    description:
      "Your current site, how people find you, and where enquiries come from today.",
  },
  {
    step: "02",
    title: "We identify what could work better",
    description:
      "A short, plain-language list of the changes most likely to make a difference.",
  },
  {
    step: "03",
    title: "We build and launch the right solution",
    description:
      "A new site, an improvement to the current one, or the software you actually need — then we launch it.",
  },
] as const;

export const about = {
  headline: "A small studio, working directly with you.",
  body: [
    "Straitline Digital is a small Nova Scotia digital studio focused on building practical websites and software for businesses that need technology to actually work for them.",
    "Working with a small studio means you talk to the person doing the work. There is less overhead, fewer handoffs, and the solution is shaped around your business rather than a template we are trying to reuse.",
  ],
  values: [
    {
      title: "Direct communication",
      description: "One point of contact, from first conversation to launch.",
    },
    {
      title: "Less overhead",
      description:
        "No account layers or retainers you do not need — the budget goes into the build.",
    },
    {
      title: "Built to fit",
      description:
        "Scoped around how your business runs, not the other way around.",
    },
  ],
} as const;

export const review = {
  headline: "Not sure if you need a new website?",
  body: "I’ll take a look at your current website and show you what I’d improve — free, with no obligation.",
  cta: "Get my free website review",
} as const;

export const contact = {
  headline: "Tell us about your business.",
  body: "Send a few details and we’ll reply with honest thoughts on what would help most. If email is easier, write to us directly.",
} as const;
