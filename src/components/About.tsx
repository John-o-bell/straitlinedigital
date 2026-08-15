import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { about } from "@/content/site";

export function About() {
  return (
    <Section id="about" aria-labelledby="about-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About"
              title={about.headline}
              id="about-heading"
            />
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-soft">
              {about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <dl className="divide-y divide-line border-t border-line">
              {about.values.map((value) => (
                <div key={value.title} className="py-6">
                  <dt className="font-display text-base font-medium tracking-[-0.01em]">
                    {value.title}
                  </dt>
                  <dd className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {value.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  );
}
