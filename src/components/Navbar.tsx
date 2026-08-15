"use client";

import { useEffect, useState } from "react";

import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { hero, mailto, navLinks, site } from "@/content/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    // Keep the page behind the overlay out of the tab order and screen readers.
    const behind = [
      document.getElementById("main"),
      document.querySelector("footer"),
    ];
    behind.forEach((element) => element?.setAttribute("inert", ""));

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      behind.forEach((element) => element?.removeAttribute("inert"));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    /* The blurred bar is a child so the header itself never becomes a
       containing block for the fixed mobile panel. */
    <header className="sticky top-0 z-50">
      <div
        className={cn(
          "bg-paper/85 backdrop-blur-md transition-colors duration-300",
          scrolled || open
            ? "border-b border-line"
            : "border-b border-transparent",
        )}
      >
        <Container>
          <div className="flex h-20 items-center justify-between gap-6">
            <Wordmark asLink />

            <nav
              aria-label="Primary"
              className="hidden items-center gap-9 lg:flex"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full"
                  />
                </a>
              ))}
              <ButtonLink href="#review">{hero.primaryCta}</ButtonLink>
            </nav>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.05] lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 block h-px w-5 bg-current transition-transform duration-300",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-px bg-current transition-all duration-300",
                    open ? "top-1.5 w-5 -rotate-45" : "top-3 w-3.5",
                  )}
                />
              </span>
            </button>
          </div>
        </Container>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-paper lg:hidden"
      >
        <Container className="flex min-h-full flex-col justify-between py-8">
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-5 font-display text-2xl font-medium tracking-[-0.01em] text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-10">
            <ButtonLink
              href="#review"
              size="lg"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              {hero.primaryCta}
            </ButtonLink>
            <a
              href={mailto.plain}
              className="mt-5 block text-center text-sm text-ink-soft underline decoration-line-strong underline-offset-4"
            >
              {site.email}
            </a>
          </div>
        </Container>
      </div>
    </header>
  );
}
