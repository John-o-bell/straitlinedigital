import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { services } from "@/content/site";

export function Services() {
  return (
    <Section id="services" aria-labelledby="services-heading">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Websites that work as hard as you do."
          lede="Three ways we help: a site that earns its keep, automation that removes busywork, and software built for how you actually operate."
          id="services-heading"
        />

        <ul className="mt-14 grid gap-6 sm:mt-16 md:grid-cols-3">
          {services.map((service, index) => (
            <li
              key={service.title}
              className="group relative flex flex-col rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-line-strong sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-7 top-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-[calc(100%-3.5rem)] sm:inset-x-8 sm:group-hover:w-[calc(100%-4rem)]"
              />

              <span className="text-xs font-medium tracking-[0.18em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-6 font-display text-xl leading-snug font-medium tracking-[-0.01em]">
                {service.title}
              </h3>

              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                {service.description}
              </p>

              <ul className="mt-7 space-y-3 border-t border-line pt-6 text-sm text-ink-soft">
                {service.points.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-px w-4 bg-line-strong" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
