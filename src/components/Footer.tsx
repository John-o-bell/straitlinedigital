import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { mailto, navLinks, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-mist">
      <Container>
        <div className="grid gap-10 py-14 sm:py-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark />
            <p className="mt-6 text-sm text-ink-soft">{site.tagline}</p>
            <p className="mt-1.5 text-sm text-ink-soft">{site.location}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.18em] text-ink-soft uppercase">
              Sections
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-xs font-medium tracking-[0.18em] text-ink-soft uppercase">
              Get in touch
            </h2>
            <a
              href={mailto.plain}
              className="mt-5 inline-block text-sm text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
            >
              {site.email}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Free website reviews for local service businesses, no obligation.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Built in Nova Scotia.</p>
        </div>
      </Container>
    </footer>
  );
}
