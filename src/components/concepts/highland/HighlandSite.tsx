import Link from "next/link";

import { HighlandNav } from "@/components/concepts/highland/HighlandNav";
import { HighlandQuoteForm } from "@/components/concepts/highland/HighlandQuoteForm";
import { TerrainScene } from "@/components/concepts/highland/TerrainScene";
import { conceptNotice, highland } from "@/content/concepts";
import { site } from "@/content/site";

const services = [
  {
    name: "Excavation",
    scene: "excavation" as const,
    copy: "Cut, fill and foundation-ready site work for residential and commercial lots.",
  },
  {
    name: "Driveways",
    scene: "driveway" as const,
    copy: "Grade, base and finish so the approach holds up through freeze-thaw, not just the first season.",
  },
  {
    name: "Lot Clearing",
    scene: "clearing" as const,
    copy: "Selective clearing and site opening so the build or landscape has a clean starting point.",
  },
  {
    name: "Drainage",
    scene: "drainage" as const,
    copy: "Swales, ditching and water movement planned so the property sheds weather instead of collecting it.",
  },
  {
    name: "Retaining Walls",
    scene: "walls" as const,
    copy: "Grade changes held with walls that read as part of the land, not an afterthought stacked at the edge.",
  },
  {
    name: "Landscaping",
    scene: "landscape" as const,
    copy: "Finish grading and planting that follow the earthwork, so the site looks complete when the machines leave.",
  },
];

const gallery = [
  { scene: "gallery-a" as const, title: "Hillside lot", caption: "Sample project frame — residential site cut" },
  { scene: "gallery-b" as const, title: "Open field", caption: "Sample project frame — clearing and grade" },
  { scene: "gallery-c" as const, title: "Finished approach", caption: "Sample project frame — driveway and edges" },
];

const approach = [
  {
    title: "Walk the ground first",
    copy: "Quotes start with the slope, the water and access — not a number pulled from a photo.",
  },
  {
    title: "Show the sequence",
    copy: "Clearing, drainage, structure, then finish. The site tells the order; the proposal follows it.",
  },
  {
    title: "Leave it ready",
    copy: "The last visit should look like a property someone can use, not a pile waiting for ‘later’.",
  },
];

const areas = [
  "Pictou County",
  "Antigonish",
  "New Glasgow area",
  "Rural lots across northern Nova Scotia",
];

export function HighlandSite() {
  return (
    <div className="min-h-dvh bg-highland-paper font-highland-body text-highland-ink">
      <HighlandNav />

      <section id="top" className="px-6 pt-8 pb-20 lg:px-10 lg:pt-10 lg:pb-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium tracking-[0.22em] text-highland-sage-deep uppercase">
            {conceptNotice}
          </p>
          <div className="mt-8 grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h1 className="max-w-[12ch] font-highland-display text-[clamp(3.25rem,8vw,6.75rem)] leading-[0.92] font-semibold tracking-[-0.03em] text-balance">
                {highland.headline}
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pb-3">
              <p className="max-w-md text-lg leading-relaxed text-highland-soft">
                {highland.body}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center rounded-full bg-highland-sage-deep px-6 py-3 text-sm text-highland-paper transition-colors hover:bg-highland-ink"
                >
                  {highland.primaryCta}
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-highland-line px-6 py-3 text-sm text-highland-ink transition-colors hover:border-highland-ink"
                >
                  {highland.secondaryCta}
                </a>
              </div>
            </div>
          </div>

          <figure className="highland-grain mt-16 overflow-hidden rounded-[2rem] lg:mt-20">
            <TerrainScene
              scene="hero"
              label="Wide landscape placeholder of rolling land and a cut grade"
              className="aspect-[16/9] w-full sm:aspect-[2.2/1]"
            />
            <figcaption className="bg-highland-mist px-6 py-4 text-sm text-highland-soft">
              Sample hero photography frame. A live site would use the
              contractor’s own site work — the wide crop is the point.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="services" aria-labelledby="highland-services-heading" className="px-6 py-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium tracking-[0.22em] text-highland-sage-deep uppercase">
            Services
          </p>
          <h2
            id="highland-services-heading"
            className="mt-4 max-w-[16ch] font-highland-display text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            The work, laid out with room to breathe.
          </h2>
          <ul className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.name}>
                <TerrainScene
                  scene={service.scene}
                  label={`${service.name} landscape placeholder`}
                  className="aspect-[5/4] w-full rounded-3xl"
                />
                <h3 className="mt-6 font-highland-display text-3xl font-semibold tracking-tight">
                  {service.name}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-highland-soft">
                  {service.copy}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="featured"
        aria-labelledby="highland-featured-heading"
        className="mt-16 bg-highland-sage-deep text-highland-paper lg:mt-24"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-10 lg:py-28">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.22em] text-highland-paper/60 uppercase">
              Featured project
            </p>
            <h2
              id="highland-featured-heading"
              className="mt-5 font-highland-display text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              A hillside lot, opened for a house that has not been built yet.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-highland-paper/75">
              Sample story: clearing, a drainage path off the slope, and a pad
              ready for footings. This block is here to show how one strong
              project — with space around it — can sell the rest of the work.
            </p>
            <p className="mt-6 text-sm text-highland-paper/55">
              Not a real job. On a live site this would be the contractor’s
              photography and a short account of what changed on the ground.
            </p>
          </div>
          <figure className="highland-grain overflow-hidden rounded-[2rem] lg:col-span-7">
            <TerrainScene
              scene="featured"
              label="Featured earthworks landscape placeholder"
              className="aspect-[4/3] w-full"
            />
          </figure>
        </div>
      </section>

      <section id="projects" aria-labelledby="highland-gallery-heading" className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-highland-sage-deep uppercase">
              Project gallery
            </p>
            <h2
              id="highland-gallery-heading"
              className="mt-4 font-highland-display text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              More ground, more proof.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-highland-soft">
              Photography does the selling for this kind of business. The
              frames below are designed stand-ins until real before-and-after
              images go in.
            </p>
          </div>
          <ul className="mt-14 grid gap-8 lg:grid-cols-3">
            {gallery.map((item) => (
              <li key={item.title} className="flex flex-col">
                <TerrainScene
                  scene={item.scene}
                  label={item.caption}
                  className="aspect-[4/5] w-full rounded-3xl"
                />
                <h3 className="mt-5 font-highland-display text-2xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-highland-soft">{item.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="approach"
        aria-labelledby="highland-approach-heading"
        className="border-y border-highland-line bg-highland-mist"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="text-xs font-medium tracking-[0.22em] text-highland-sage-deep uppercase">
            How we work
          </p>
          <h2
            id="highland-approach-heading"
            className="mt-4 max-w-[14ch] font-highland-display text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            A quieter process, still easy to follow.
          </h2>
          <ol className="mt-16 grid gap-12 lg:grid-cols-3">
            {approach.map((item, index) => (
              <li key={item.title} className="max-w-sm">
                <p className="font-highland-display text-5xl text-highland-sage">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-6 font-highland-display text-2xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-highland-soft">
                  {item.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="area" aria-labelledby="highland-area-heading" className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium tracking-[0.22em] text-highland-sage-deep uppercase">
            Service area
          </p>
          <h2
            id="highland-area-heading"
            className="mt-4 max-w-xl font-highland-display text-4xl font-semibold tracking-tight"
          >
            Sample communities — not a real dispatch map.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-highland-soft">
            A landscaping and excavation site should say where the trucks
            actually go. This list is illustrative positioning for northern Nova
            Scotia. No street address is claimed.
          </p>
          <ul className="mt-12 flex flex-wrap gap-3">
            {areas.map((area) => (
              <li
                key={area}
                className="rounded-full bg-highland-mist px-5 py-2.5 text-sm text-highland-ink"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="quote" aria-labelledby="highland-quote-heading" className="px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="mx-auto grid max-w-6xl gap-16 rounded-[2rem] bg-highland-mist px-6 py-14 sm:px-10 lg:grid-cols-12 lg:px-16 lg:py-20">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.22em] text-highland-sage-deep uppercase">
              Quote
            </p>
            <h2
              id="highland-quote-heading"
              className="mt-4 font-highland-display text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              Tell us about the land.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-highland-soft">
              Sample phone for the concept:{" "}
              <a href={`tel:${highland.phoneTel}`} className="text-highland-ink underline underline-offset-4">
                {highland.phoneDisplay}
              </a>
              . On a live site this is where project photos and a short form
              turn into the next conversation.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <HighlandQuoteForm />
          </div>
        </div>
      </section>

      <footer className="px-6 pb-12 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-highland-line pt-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-highland-display text-xl font-semibold">{highland.name}</p>
            <p className="mt-2 max-w-sm text-sm text-highland-soft">
              Fictional business name for a {site.name} concept. Not client
              work and not a real earthworks company.
            </p>
          </div>
          <div className="text-sm text-highland-soft">
            <p>{conceptNotice}</p>
            <Link href="/#work" className="mt-2 inline-block text-highland-ink underline underline-offset-4">
              Return to {site.name}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
