import Link from "next/link";

import { ProjectBrowserPreview } from "@/components/concepts/ProjectBrowserPreview";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { projects } from "@/content/site";

export function Work() {
  return (
    <Section id="work" aria-labelledby="work-heading">
      <Container>
        <SectionHeading
          eyebrow="Work"
          title="Example Projects"
          lede="Straitline Digital is new, so these are concept pieces rather than client work — they show the layouts, structure and detail we build to. Real projects will replace them as they launch."
          id="work-heading"
        />

        <ul className="mt-14 grid gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {projects.map((project) => (
            <li key={project.href}>
              <article className="group flex h-full flex-col">
                <Link
                  href={project.href}
                  className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line shadow-[0_12px_40px_-24px_rgba(16,19,23,0.45)]"
                  aria-label={`View ${project.title} concept`}
                >
                  <ProjectBrowserPreview preview={project.preview} />
                  <span className="absolute top-3 right-3 rounded-full border border-line-strong bg-paper/95 px-3 py-1 text-[0.6875rem] font-medium tracking-[0.12em] text-ink-soft uppercase backdrop-blur-sm">
                    Concept Project
                  </span>
                </Link>

                <p className="mt-6 text-xs font-medium tracking-[0.18em] text-ink-soft uppercase">
                  {project.type}
                </p>

                <h3 className="mt-3 font-display text-lg font-medium tracking-[-0.01em]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {project.description}
                </p>

                <Link
                  href={project.href}
                  className="mt-5 inline-flex items-center gap-2 self-start text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  View Concept
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
