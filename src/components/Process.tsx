import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { process } from "@/content/site";

export function Process() {
  return (
    <Section
      className="border-y border-line bg-mist"
      aria-labelledby="process-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="Three steps, no mystery."
          lede="A short, straight path from where your website is now to something that works better."
          id="process-heading"
        />

        <div className="mt-14 sm:mt-16">
          {/* Continuous rule so the three steps read as a single line across the row. */}
          <div
            aria-hidden="true"
            className="hidden h-px w-full bg-line md:block"
          />

          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {process.map((item) => (
              <li
                key={item.step}
                className="relative border-t border-line pt-8 md:border-t-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[3.5px] left-0 block size-[7px] rounded-full bg-accent"
                />
                <span className="text-xs font-medium tracking-[0.18em] text-accent">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-xl leading-snug font-medium tracking-[-0.01em] text-balance">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
