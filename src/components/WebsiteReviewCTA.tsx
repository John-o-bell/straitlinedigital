import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { mailto, review, site } from "@/content/site";

export function WebsiteReviewCTA() {
  return (
    <section
      id="review"
      aria-labelledby="review-heading"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex justify-center"
      >
        <div className="w-full max-w-6xl px-6 lg:px-10">
          <div className="h-full border-x border-paper/10" />
        </div>
      </div>

      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <span
            aria-hidden="true"
            className="mx-auto block h-px w-16 bg-accent"
          />
          <h2
            id="review-heading"
            className="mt-8 font-display text-[clamp(1.75rem,1.2rem+2.2vw,2.625rem)] leading-[1.12] font-medium tracking-[-0.02em] text-balance"
          >
            {review.headline}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-paper/70 sm:text-lg">
            {review.body}
          </p>
          <div className="mt-9 flex flex-col items-center gap-4">
            <ButtonLink href={mailto.review} variant="inverse" size="lg">
              {review.cta}
            </ButtonLink>
            <p className="text-sm text-paper/70">
              Or email{" "}
              <a
                href={mailto.plain}
                className="text-paper/80 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper"
              >
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
