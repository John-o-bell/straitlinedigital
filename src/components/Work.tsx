import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ProjectPlaceholder } from "@/components/visuals/ProjectPlaceholder";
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
            <li key={project.title}>
              <article className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover"
                    />
                  ) : (
                    <ProjectPlaceholder />
                  )}
                  <span className="absolute top-4 left-4 rounded-full border border-line-strong bg-paper/90 px-3 py-1 text-[0.6875rem] font-medium tracking-[0.14em] text-ink-soft uppercase backdrop-blur-sm">
                    Concept
                  </span>
                </div>

                <p className="mt-6 text-xs font-medium tracking-[0.18em] text-ink-soft uppercase">
                  {project.type}
                </p>

                <h3 className="mt-3 font-display text-lg font-medium tracking-[-0.01em]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {project.description}
                </p>

                {project.href ? (
                  <a
                    href={project.href}
                    className="mt-5 inline-flex items-center gap-2 self-start text-sm font-medium text-ink transition-colors hover:text-accent"
                  >
                    View project
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                ) : null}
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
