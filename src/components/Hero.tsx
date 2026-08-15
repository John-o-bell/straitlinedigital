import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";
import { LineDiagram } from "@/components/visuals/LineDiagram";
import { hero, site } from "@/content/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex justify-center"
      >
        <div className="w-full max-w-6xl px-6 lg:px-10">
          <div className="h-full border-x border-line/70" />
        </div>
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
          <div className="lg:col-span-7">
            <Eyebrow className="animate-rise">{hero.eyebrow}</Eyebrow>

            <h1
              className="animate-rise mt-7 max-w-[19ch] font-display text-[clamp(2.375rem,1.5rem+4vw,4.25rem)] leading-[1.04] font-medium tracking-[-0.03em] text-balance"
              style={{ animationDelay: "80ms" }}
            >
              {hero.headline}
            </h1>

            <p
              className="animate-rise mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              {hero.body}
            </p>

            <div
              className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "240ms" }}
            >
              <ButtonLink href="#review" size="lg">
                {hero.primaryCta}
              </ButtonLink>
              <ButtonLink href="#work" variant="secondary" size="lg">
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          <div
            className="animate-fade lg:col-span-5"
            style={{ animationDelay: "200ms" }}
          >
            <LineDiagram className="mx-auto max-w-md lg:max-w-none" />
          </div>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container>
          <div className="flex flex-col gap-2 py-5 text-xs tracking-[0.18em] text-ink-soft uppercase sm:flex-row sm:items-center sm:justify-between">
            <p>{site.tagline}</p>
            <p>{site.location}</p>
          </div>
        </Container>
      </div>
    </section>
  );
}
