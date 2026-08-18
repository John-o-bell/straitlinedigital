"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { harbour } from "@/content/concepts";
import { cn } from "@/lib/cn";

const links = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#area", label: "Service area" },
] as const;

export function HarbourNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-harbour-line bg-harbour-void/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a href="#top" className="min-w-0">
          <span className="block font-harbour-display text-[0.7rem] tracking-[0.32em] text-harbour-copper uppercase">
            Harbour
          </span>
          <span className="block truncate font-harbour-display text-sm tracking-[0.18em] text-harbour-paper uppercase">
            Roofing & Exteriors
          </span>
        </a>

        <nav aria-label="Harbour concept" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-harbour-muted transition-colors hover:text-harbour-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${harbour.phoneTel}`}
            className="hidden flex-col items-end sm:flex"
          >
            <span className="text-[0.625rem] tracking-[0.16em] text-harbour-muted uppercase">
              Sample number
            </span>
            <span className="text-sm font-medium text-harbour-paper">
              {harbour.phoneDisplay}
            </span>
          </a>
          <Link
            href="#estimate"
            className="inline-flex items-center bg-harbour-copper px-3.5 py-2.5 text-xs font-semibold tracking-[0.08em] text-harbour-void uppercase transition-colors hover:bg-harbour-paper sm:px-4"
          >
            Free Estimate
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-harbour-paper lg:hidden"
            aria-expanded={open}
            aria-controls="harbour-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span
                className={cn(
                  "absolute left-0 block h-px w-5 bg-current transition-transform",
                  open ? "top-1.5 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 block h-px w-5 bg-current transition-transform",
                  open ? "top-1.5 -rotate-45" : "top-3",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="harbour-menu"
        hidden={!open}
        className="border-t border-harbour-line bg-harbour-void lg:hidden"
      >
        <nav aria-label="Harbour mobile" className="flex flex-col px-5 py-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-harbour-line py-3 font-harbour-display text-lg tracking-[0.12em] text-harbour-paper uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${harbour.phoneTel}`}
            className="py-4 text-sm text-harbour-muted"
            onClick={() => setOpen(false)}
          >
            Sample number {harbour.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  );
}
