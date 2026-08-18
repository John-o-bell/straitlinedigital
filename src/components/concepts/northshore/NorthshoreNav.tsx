"use client";

import { useEffect, useState } from "react";

import { northshore } from "@/content/concepts";
import { cn } from "@/lib/cn";

const links = [
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why us" },
  { href: "#area", label: "Area" },
  { href: "#booking", label: "How it works" },
] as const;

export function NorthshoreNav() {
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
    <header className="sticky top-0 z-40">
      <div className="bg-northshore-navy text-northshore-paper">
        <div className="mx-auto flex max-w-5xl items-center justify-end gap-2 px-4 py-2 sm:justify-between sm:px-6">
          <p className="hidden text-[0.6875rem] tracking-[0.04em] text-northshore-paper/75 sm:block">
            Sample number — not a live dispatch line
          </p>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${northshore.phoneTel}`}
              className="inline-flex items-center rounded-md bg-northshore-paper px-3 py-1.5 text-xs font-semibold text-northshore-navy"
            >
              {northshore.secondaryCta}
              <span className="ml-1.5 hidden sm:inline">{northshore.phoneDisplay}</span>
            </a>
            <a
              href="#request"
              className="inline-flex items-center rounded-md bg-northshore-action px-3 py-1.5 text-xs font-semibold text-northshore-paper"
            >
              {northshore.primaryCta}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-northshore-line bg-northshore-surface">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="min-w-0">
            <span className="block text-sm font-semibold tracking-tight text-northshore-navy">
              {northshore.name}
            </span>
            <span className="block truncate text-[0.6875rem] text-northshore-soft">
              Plumbing · Heating · Electrical
            </span>
          </a>

          <nav aria-label="Northshore concept" className="hidden items-center gap-5 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-northshore-soft hover:text-northshore-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-northshore-line text-northshore-ink md:hidden"
            aria-expanded={open}
            aria-controls="northshore-menu"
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
        id="northshore-menu"
        hidden={!open}
        className="border-b border-northshore-line bg-northshore-surface md:hidden"
      >
        <nav aria-label="Northshore mobile" className="flex flex-col px-4 py-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-northshore-line py-3 text-sm font-medium text-northshore-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
