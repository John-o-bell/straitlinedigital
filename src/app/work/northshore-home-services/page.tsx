import type { Metadata } from "next";

import { NorthshoreSite } from "@/components/concepts/northshore/NorthshoreSite";
import { northshore } from "@/content/concepts";

export const metadata: Metadata = {
  title: `${northshore.name} — Concept Project`,
  description:
    "A Straitline Digital concept website for a fictional plumbing, HVAC and electrical home-services company. Demonstration only — not a real business or client project.",
  robots: { index: false, follow: true },
  alternates: { canonical: northshore.href },
  openGraph: {
    title: `${northshore.name} — Concept Project`,
    description:
      "Straitline Digital concept project. Fictional home-services website for portfolio demonstration.",
  },
};

export default function NorthshoreHomeServicesPage() {
  return <NorthshoreSite />;
}
