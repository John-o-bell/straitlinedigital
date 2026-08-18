import type { Metadata } from "next";

import { HighlandSite } from "@/components/concepts/highland/HighlandSite";
import { highland } from "@/content/concepts";

export const metadata: Metadata = {
  title: `${highland.name} — Concept Project`,
  description:
    "A Straitline Digital concept website for a fictional excavation and landscaping business. Demonstration only — not a real business or client project.",
  robots: { index: false, follow: true },
  alternates: { canonical: highland.href },
  openGraph: {
    title: `${highland.name} — Concept Project`,
    description:
      "Straitline Digital concept project. Fictional earthworks website for portfolio demonstration.",
  },
};

export default function HighlandEarthworksPage() {
  return <HighlandSite />;
}
