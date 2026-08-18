import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Oswald,
  Outfit,
  Source_Sans_3,
} from "next/font/google";

import { ConceptBanner } from "@/components/concepts/ConceptBanner";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function WorkLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={`${oswald.variable} ${sourceSans.variable} ${cormorant.variable} ${outfit.variable} ${dmSans.variable}`}
    >
      <ConceptBanner />
      <main id="main">{children}</main>
    </div>
  );
}
