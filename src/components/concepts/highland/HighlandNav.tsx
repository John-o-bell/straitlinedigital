"use client";

import { useEffect, useState } from "react";

import { highland } from "@/content/concepts";
import { cn } from "@/lib/cn";

const links = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#approach", label: "How we work" },
  { href: "#area", label: "Area" },
] as const;

export function HighlandNav() {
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
    <header className="sticky top-0 z-40 bg-highland-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-6 lg:px-10">
        <a href="#top" className="font-highland-display text-2xl font-semibold tracking-tight text-highland-ink">
          Highland
          <span className="mt-0.5 block text-[0.7rem] font-highland-body font-medium tracking-[0.28em] text-highland-soft uppercase">
            Earthworks
          </span>
        </a>

        <nav aria-label="Highland concept" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-highland-soft transition-colors hover:text-highland-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#quote"
            className="rounded-full bg-highland-sage-deep px-5 py-2.5 text-sm text-highland-paper transition-colors hover:bg-highland-ink"
          >
            {highland.primaryCta}
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-highland-line text-highland-ink lg:hidden"
          aria-expanded={open}
          aria-controls="highland-menu"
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

      <div
        id="highland-menu"
        hidden={!open}
        className="border-t border-highland-line bg-highland-paper lg:hidden"
      >
        <nav aria-label="Highland mobile" className="flex flex-col px-6 py-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-highland-line py-4 font-highland-display text-2xl text-highland-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#quote"
            onClick={() => setOpen(false)}
            className="mt-6 rounded-full bg-highland-sage-deep px-5 py-3 text-center text-sm text-highland-paper"
          >
            {highland.primaryCta}
          </a>
        </nav>
      </div>
    </header>
  );
}
