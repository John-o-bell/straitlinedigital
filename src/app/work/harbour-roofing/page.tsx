import type { Metadata } from "next";

import { HarbourSite } from "@/components/concepts/harbour/HarbourSite";
import { harbour } from "@/content/concepts";

export const metadata: Metadata = {
  title: `${harbour.name} — Concept Project`,
  description:
    "A Straitline Digital concept website for a fictional Atlantic Canadian roofing contractor. Demonstration only — not a real business or client project.",
  robots: { index: false, follow: true },
  alternates: { canonical: harbour.href },
  openGraph: {
    title: `${harbour.name} — Concept Project`,
    description:
      "Straitline Digital concept project. Fictional roofing contractor website for portfolio demonstration.",
  },
};

export default function HarbourRoofingPage() {
  return <HarbourSite />;
}
