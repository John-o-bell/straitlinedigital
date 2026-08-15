import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { industries } from "@/content/site";

export function Industries() {
  return (
    <Section className="border-y border-line bg-mist" aria-labelledby="industries-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Who we work with"
              title={industries.headline}
              id="industries-heading"
            />
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-soft">
              {industries.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className="text-xs font-medium tracking-[0.18em] text-ink-soft uppercase">
              Often a good fit
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {industries.list.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border-b border-line py-3 text-[0.9375rem] text-ink"
                >
                  <span aria-hidden="true" className="h-px w-3 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {industries.focus.map((item) => (
            <li key={item.title} className="bg-mist p-6 sm:p-7">
              <h3 className="font-display text-base font-medium tracking-[-0.01em]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
