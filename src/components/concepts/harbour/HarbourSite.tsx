import Link from "next/link";

import { HarbourEstimateForm } from "@/components/concepts/harbour/HarbourEstimateForm";
import { HarbourNav } from "@/components/concepts/harbour/HarbourNav";
import { RoofScene } from "@/components/concepts/harbour/RoofScene";
import { conceptNotice, harbour } from "@/content/concepts";
import { site } from "@/content/site";

const services = [
  {
    name: "Asphalt Roofing",
    scene: "asphalt" as const,
    copy: "Shingle systems specified for wind, freeze-thaw and the wet winters common across Atlantic Canada.",
  },
  {
    name: "Metal Roofing",
    scene: "metal" as const,
    copy: "Standing-seam and metal panel roofs for homeowners who want a longer-wearing, low-maintenance exterior.",
  },
  {
    name: "Siding",
    scene: "siding" as const,
    copy: "Exterior cladding that closes up weather leaks and gives the house a clean, finished face to the street.",
  },
  {
    name: "Roof Repairs",
    scene: "repair" as const,
    copy: "Targeted leak tracing, flashing work and storm repairs when a full replacement is not the right call yet.",
  },
];

const gallery = [
  { scene: "gallery-a" as const, title: "Asphalt replacement", note: "Sample project frame" },
  { scene: "gallery-b" as const, title: "Standing-seam metal", note: "Sample project frame" },
  { scene: "gallery-c" as const, title: "Coastal siding", note: "Sample project frame" },
  { scene: "gallery-d" as const, title: "Repair after weather", note: "Sample project frame" },
];

const reasons = [
  {
    title: "Estimates before work starts",
    copy: "The layout puts the quote request first so a homeowner can describe the job without hunting for a contact form.",
  },
  {
    title: "Specified for Atlantic weather",
    copy: "Copy and project framing talk about wind, ice and salt air — the conditions a coastal roof actually faces.",
  },
  {
    title: "Photos carry the credibility",
    copy: "A live contractor site would fill this gallery with their own completed roofs. The structure is built for that.",
  },
  {
    title: "Direct, practical communication",
    copy: "No awards wall. No invented years in business. Just a clear path from first look to a scheduled estimate.",
  },
];

const steps = [
  {
    n: "01",
    title: "Request an estimate",
    copy: "Share the address, the roof or siding concern, and a time to walk the property.",
  },
  {
    n: "02",
    title: "Review the project",
    copy: "A site visit, a written scope, and a materials conversation before anything is ordered.",
  },
  {
    n: "03",
    title: "Get the work done",
    copy: "The crew arrives to the agreed plan — not a surprise list of extras on the last day.",
  },
];

const areas = [
  "Cape Breton",
  "North Shore",
  "Pictou County",
  "Antigonish",
  "Eastern Shore",
  "Halifax-area communities",
];

export function HarbourSite() {
  return (
    <div className="min-h-dvh bg-harbour-void font-harbour-body text-harbour-paper">
      <HarbourNav />

      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <RoofScene
            scene="hero"
            label="Designed rooftop silhouette against a dusk Atlantic sky"
            className="h-full w-full"
          />
          <div className="harbour-grain absolute inset-0 bg-harbour-void/55" />
        </div>

        <div className="relative mx-auto grid min-h-[min(42rem,92dvh)] max-w-6xl items-end px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-8">
            <p className="font-harbour-display text-xs tracking-[0.28em] text-harbour-copper uppercase">
              {conceptNotice}
            </p>
            <h1 className="mt-6 max-w-[14ch] font-harbour-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.92] font-medium tracking-wide text-balance uppercase">
              {harbour.headline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-harbour-paper/85 sm:text-lg">
              {harbour.body}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#estimate"
                className="inline-flex items-center justify-center bg-harbour-copper px-6 py-3.5 text-sm font-semibold tracking-[0.12em] text-harbour-void uppercase transition-colors hover:bg-harbour-paper"
              >
                {harbour.primaryCta}
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center border border-harbour-paper/30 px-6 py-3.5 text-sm font-semibold tracking-[0.12em] text-harbour-paper uppercase transition-colors hover:border-harbour-paper"
              >
                {harbour.secondaryCta}
              </a>
            </div>
            <a
              href={`tel:${harbour.phoneTel}`}
              className="mt-8 inline-flex flex-col border-l-2 border-harbour-copper pl-4"
            >
              <span className="text-[0.6875rem] tracking-[0.18em] text-harbour-muted uppercase">
                Call the sample number
              </span>
              <span className="mt-1 font-harbour-display text-2xl tracking-wide text-harbour-paper">
                {harbour.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </section>

      <section
        id="services"
        aria-labelledby="harbour-services-heading"
        className="border-t border-harbour-line"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <p className="font-harbour-display text-xs tracking-[0.22em] text-harbour-copper uppercase">
            Core services
          </p>
          <h2
            id="harbour-services-heading"
            className="mt-4 max-w-[18ch] font-harbour-display text-4xl tracking-wide uppercase sm:text-5xl"
          >
            Exterior work that starts with a clear scope.
          </h2>
          <ul className="mt-14 divide-y divide-harbour-line border-y border-harbour-line">
            {services.map((service) => (
              <li
                key={service.name}
                className="grid gap-6 py-10 md:grid-cols-12 md:items-center"
              >
                <div className="overflow-hidden md:col-span-5">
                  <RoofScene
                    scene={service.scene}
                    label={`${service.name} visual placeholder`}
                    className="aspect-[16/10] w-full"
                  />
                </div>
                <div className="md:col-span-6 md:col-start-7">
                  <h3 className="font-harbour-display text-3xl tracking-wide uppercase">
                    {service.name}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-harbour-muted">
                    {service.copy}
                  </p>
                  <a
                    href="#estimate"
                    className="mt-6 inline-block text-sm font-semibold tracking-[0.12em] text-harbour-copper uppercase"
                  >
                    Request this estimate →
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="harbour-work-heading"
        className="border-t border-harbour-line bg-harbour-ink"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-harbour-display text-xs tracking-[0.22em] text-harbour-copper uppercase">
                Project gallery
              </p>
              <h2
                id="harbour-work-heading"
                className="mt-4 font-harbour-display text-4xl tracking-wide uppercase sm:text-5xl"
              >
                Work that looks like the job.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-harbour-muted">
              These frames are designed placeholders. A live roofing site would
              show the contractor’s own completed exteriors — not stock
              construction clip art.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {gallery.map((item) => (
              <li key={item.title} className="relative overflow-hidden">
                <RoofScene
                  scene={item.scene}
                  label={`${item.title} placeholder`}
                  className="aspect-[4/3] w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-harbour-void to-transparent p-5">
                  <p className="text-[0.6875rem] tracking-[0.16em] text-harbour-copper uppercase">
                    {item.note}
                  </p>
                  <p className="mt-1 font-harbour-display text-xl tracking-wide uppercase">
                    {item.title}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="harbour-why-heading"
        className="border-t border-harbour-line"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <p className="font-harbour-display text-xs tracking-[0.22em] text-harbour-copper uppercase">
            Why Choose Us
          </p>
          <h2
            id="harbour-why-heading"
            className="mt-4 max-w-[16ch] font-harbour-display text-4xl tracking-wide uppercase sm:text-5xl"
          >
            Built to turn a visit into a quote request.
          </h2>
          <ul className="mt-14 grid gap-px bg-harbour-line sm:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason.title} className="bg-harbour-void p-7 sm:p-8">
                <h3 className="font-harbour-display text-2xl tracking-wide uppercase">
                  {reason.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-harbour-muted">
                  {reason.copy}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="process"
        aria-labelledby="harbour-process-heading"
        className="border-t border-harbour-line bg-harbour-paper text-harbour-void"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <p className="font-harbour-display text-xs tracking-[0.22em] text-harbour-copper-deep uppercase">
            How it works
          </p>
          <h2
            id="harbour-process-heading"
            className="mt-4 font-harbour-display text-4xl tracking-wide uppercase sm:text-5xl"
          >
            Three steps. No fog.
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.n} className="border-t-2 border-harbour-void pt-6">
                <p className="font-harbour-display text-sm tracking-[0.2em] text-harbour-copper-deep">
                  {step.n}
                </p>
                <h3 className="mt-4 font-harbour-display text-2xl tracking-wide uppercase">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-harbour-void/70">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="area"
        aria-labelledby="harbour-area-heading"
        className="border-t border-harbour-line"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-harbour-display text-xs tracking-[0.22em] text-harbour-copper uppercase">
              Service area
            </p>
            <h2
              id="harbour-area-heading"
              className="mt-4 font-harbour-display text-4xl tracking-wide uppercase"
            >
              Sample coverage across Atlantic Canada.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-harbour-muted">
              This list is sample positioning for a Nova Scotia contractor
              website. It is not a real coverage map, and there is no physical
              shop address attached to this concept.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {areas.map((area) => (
              <li
                key={area}
                className="border border-harbour-line px-5 py-4 text-sm tracking-[0.08em] text-harbour-paper uppercase"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="estimate"
        aria-labelledby="harbour-estimate-heading"
        className="border-t border-harbour-line bg-harbour-ink"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-harbour-display text-xs tracking-[0.22em] text-harbour-copper uppercase">
              Estimate
            </p>
            <h2
              id="harbour-estimate-heading"
              className="mt-4 font-harbour-display text-4xl tracking-wide uppercase sm:text-5xl"
            >
              Ready for a straight answer on the roof?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-harbour-muted">
              On a live site this form would go to the contractor. Here it
              demonstrates how Straitline can make quote requests obvious on
              every screen — including a phone path for people who would rather
              call.
            </p>
            <a
              href={`tel:${harbour.phoneTel}`}
              className="mt-8 inline-block border border-harbour-copper px-5 py-4"
            >
              <span className="block text-[0.6875rem] tracking-[0.16em] text-harbour-muted uppercase">
                Sample number
              </span>
              <span className="mt-1 block font-harbour-display text-2xl tracking-wide">
                {harbour.phoneDisplay}
              </span>
            </a>
          </div>
          <div className="lg:col-span-7">
            <HarbourEstimateForm />
          </div>
        </div>
      </section>

      <footer className="border-t border-harbour-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-harbour-display text-sm tracking-[0.22em] text-harbour-paper uppercase">
              {harbour.name}
            </p>
            <p className="mt-3 max-w-sm text-sm text-harbour-muted">
              Fictional contractor name used only for this {site.name} concept.
              Not a real company, and not client work.
            </p>
          </div>
          <div className="text-sm text-harbour-muted">
            <p>{conceptNotice}</p>
            <Link
              href="/#work"
              className="mt-2 inline-block text-harbour-paper underline decoration-harbour-line underline-offset-4"
            >
              Return to {site.name}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
