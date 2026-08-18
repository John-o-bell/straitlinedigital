import Link from "next/link";

import { NorthshoreNav } from "@/components/concepts/northshore/NorthshoreNav";
import { NorthshoreRequestForm } from "@/components/concepts/northshore/NorthshoreRequestForm";
import { ServiceIcon } from "@/components/concepts/northshore/ServiceIcon";
import { conceptNotice, northshore } from "@/content/concepts";
import { site } from "@/content/site";

const services = [
  {
    id: "plumbing" as const,
    name: "Plumbing",
    copy: "Leaks, blocked drains, fixtures and the water lines that keep the house usable.",
  },
  {
    id: "heating" as const,
    name: "Heating",
    copy: "Furnace and boiler visits when the heat drops — diagnosis first, then the repair.",
  },
  {
    id: "heatpump" as const,
    name: "Heat Pumps",
    copy: "Install questions, service visits and the day-to-day issues that show up in shoulder season.",
  },
  {
    id: "electrical" as const,
    name: "Electrical",
    copy: "Breakers, outlets, lighting and the jobs that should not wait for a ‘someday’ list.",
  },
  {
    id: "repair" as const,
    name: "Repairs & Maintenance",
    copy: "The smaller work that prevents a second call: check, fix, and leave the system running.",
  },
];

const reasons = [
  {
    title: "Call or request in one tap",
    copy: "Phone and form stay on screen. A homeowner on a phone should not hunt for either.",
  },
  {
    title: "Plain language, not jargon",
    copy: "The site explains the trade in the words people search — plumbing, heat, electrical — then asks for the job.",
  },
  {
    title: "Area is stated, not implied",
    copy: "Service-area copy is visible before the form so people know whether the visit is even possible.",
  },
  {
    title: "No invented proof",
    copy: "A live company would add licences and insurance here. This concept shows the layout without fake credentials.",
  },
];

const steps = [
  { n: "1", title: "Request", copy: "Call the sample number or send the short form." },
  { n: "2", title: "Confirm", copy: "A live business would confirm time, access and the issue." },
  { n: "3", title: "Visit", copy: "The technician arrives to the job that was actually described." },
];

const areas = ["New Glasgow", "Trenton", "Pictou", "Stellarton", "Nearby North Shore communities"];

export function NorthshoreSite() {
  return (
    <div className="min-h-dvh bg-northshore-paper font-northshore text-northshore-ink">
      <NorthshoreNav />

      <div className="border-b border-amber-200 bg-amber-50">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-2.5 text-sm text-amber-950 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            <span className="font-semibold">Sample banner:</span> need help today?
            Request service and a live company would confirm the next available
            visit.
          </p>
          <p className="text-xs text-amber-800">
            Not 24/7 dispatch. This is layout copy only.
          </p>
        </div>
      </div>

      <section id="top" className="border-b border-northshore-line bg-northshore-surface">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-northshore-blue uppercase">
              {conceptNotice}
            </p>
            <h1 className="mt-3 max-w-[16ch] text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.12] font-semibold tracking-tight text-balance">
              {northshore.headline}
            </h1>
            <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-northshore-soft">
              {northshore.body}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:max-w-md">
              <a
                href="#request"
                className="inline-flex items-center justify-center rounded-md bg-northshore-action px-4 py-3 text-sm font-semibold text-northshore-paper hover:bg-northshore-navy"
              >
                {northshore.primaryCta}
              </a>
              <a
                href={`tel:${northshore.phoneTel}`}
                className="inline-flex items-center justify-center rounded-md border border-northshore-navy px-4 py-3 text-sm font-semibold text-northshore-navy hover:bg-northshore-navy hover:text-northshore-paper"
              >
                {northshore.secondaryCta}
              </a>
            </div>
          </div>
          <aside className="rounded-lg border border-northshore-line bg-northshore-paper p-4 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.12em] text-northshore-soft uppercase">
              Fast contact
            </p>
            <p className="mt-2 text-2xl font-semibold text-northshore-navy">
              {northshore.phoneDisplay}
            </p>
            <p className="mt-1 text-xs text-northshore-soft">
              Sample phone CTA — 555 numbers are not in service.
            </p>
            <a
              href="#request"
              className="mt-4 inline-block text-sm font-semibold text-northshore-blue"
            >
              Or skip the call and request service →
            </a>
          </aside>
        </div>
      </section>

      <section id="services" aria-labelledby="northshore-services-heading" className="px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-5xl">
          <h2 id="northshore-services-heading" className="text-xl font-semibold tracking-tight">
            Core services
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-northshore-soft">
            Five trades a homeowner can tap without scrolling past a long story.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li
                key={service.name}
                className="flex gap-3 rounded-lg border border-northshore-line bg-northshore-surface p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-northshore-navy text-northshore-paper">
                  <ServiceIcon name={service.id} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{service.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-northshore-soft">
                    {service.copy}
                  </p>
                  <a
                    href="#request"
                    className="mt-2 inline-block text-xs font-semibold text-northshore-blue"
                  >
                    Request this service
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="why"
        aria-labelledby="northshore-why-heading"
        className="border-y border-northshore-line bg-northshore-surface px-4 py-10 sm:px-6 sm:py-12"
      >
        <div className="mx-auto max-w-5xl">
          <h2 id="northshore-why-heading" className="text-xl font-semibold tracking-tight">
            Why homeowners choose us
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason.title} className="border-l-2 border-northshore-blue pl-4">
                <h3 className="text-sm font-semibold">{reason.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-northshore-soft">
                  {reason.copy}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="area" aria-labelledby="northshore-area-heading" className="px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-5xl">
          <h2 id="northshore-area-heading" className="text-xl font-semibold tracking-tight">
            Sample service area
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-northshore-soft">
            Positioning for North Shore Nova Scotia communities. Not a real
            coverage guarantee and not a street address.
          </p>
          <ul className="mt-5 divide-y divide-northshore-line overflow-hidden rounded-lg border border-northshore-line bg-northshore-surface">
            {areas.map((area) => (
              <li key={area} className="px-4 py-3 text-sm font-medium">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="booking"
        aria-labelledby="northshore-booking-heading"
        className="bg-northshore-navy px-4 py-10 text-northshore-paper sm:px-6 sm:py-12"
      >
        <div className="mx-auto max-w-5xl">
          <h2 id="northshore-booking-heading" className="text-xl font-semibold tracking-tight">
            Simple booking process
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {steps.map((step) => (
              <li key={step.n} className="rounded-lg bg-northshore-paper/10 p-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-northshore-paper/60 uppercase">
                  Step {step.n}
                </p>
                <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-northshore-paper/75">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="request" aria-labelledby="northshore-request-heading" className="px-4 py-10 pb-28 sm:px-6 sm:py-12 md:pb-12">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="northshore-request-heading" className="text-xl font-semibold tracking-tight">
              Contact / service request
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-northshore-soft">
              This is how a home-services site keeps the next action in reach.
              Prefer the phone? Use the sample number in the top bar.
            </p>
            <a
              href={`tel:${northshore.phoneTel}`}
              className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-northshore-navy px-4 py-3 text-sm font-semibold text-northshore-paper sm:w-auto"
            >
              {northshore.secondaryCta} · {northshore.phoneDisplay}
            </a>
          </div>
          <div className="lg:col-span-7">
            <NorthshoreRequestForm />
          </div>
        </div>
      </section>

      <footer className="border-t border-northshore-line bg-northshore-surface px-4 py-8 pb-24 sm:px-6 md:pb-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-northshore-navy">{northshore.name}</p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-northshore-soft">
              Fictional name for a {site.name} concept. Not a real home-services
              company and not client work.
            </p>
          </div>
          <div className="text-xs text-northshore-soft">
            <p>{conceptNotice}</p>
            <Link href="/#work" className="mt-2 inline-block font-medium text-northshore-blue underline">
              Return to {site.name}
            </Link>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-northshore-line bg-northshore-surface p-3 md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:${northshore.phoneTel}`}
            className="inline-flex items-center justify-center rounded-md border border-northshore-navy py-3 text-sm font-semibold text-northshore-navy"
          >
            {northshore.secondaryCta}
          </a>
          <a
            href="#request"
            className="inline-flex items-center justify-center rounded-md bg-northshore-action py-3 text-sm font-semibold text-northshore-paper"
          >
            {northshore.primaryCta}
          </a>
        </div>
      </div>
    </div>
  );
}
