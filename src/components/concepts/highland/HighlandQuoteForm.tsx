"use client";

import { useState, type FormEvent } from "react";

import { highland } from "@/content/concepts";
import { mailto, site } from "@/content/site";
import { submitDemoLead } from "@/lib/demo-lead";

const fieldClass =
  "w-full rounded-2xl border border-highland-line bg-highland-paper px-4 py-3.5 text-[0.9375rem] text-highland-ink placeholder:text-highland-soft/70 focus:border-highland-sage focus:outline-none";

export function HighlandQuoteForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    submitDemoLead(highland.name, {
      Name: String(data.get("name") ?? ""),
      Email: String(data.get("email") ?? ""),
      Phone: String(data.get("phone") ?? ""),
      Project: String(data.get("project") ?? ""),
    });
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl">
      <p className="text-sm leading-relaxed text-highland-soft">
        Demonstration form only — it does not reach an earthworks company. You
        can send the note to {site.name} if you want a site with this kind of
        project-led layout.
      </p>

      <div className="mt-8 space-y-5">
        <label className="block text-sm text-highland-ink">
          Name
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            className={`${fieldClass} mt-2`}
          />
        </label>
        <label className="block text-sm text-highland-ink">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={`${fieldClass} mt-2`}
          />
        </label>
        <label className="block text-sm text-highland-ink">
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className={`${fieldClass} mt-2`}
          />
        </label>
        <label className="block text-sm text-highland-ink">
          What needs doing?
          <textarea
            name="project"
            rows={5}
            required
            placeholder="Lot clearing, a driveway, drainage, retaining work, or a larger site."
            className={`${fieldClass} mt-2 resize-y`}
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-8 rounded-full bg-highland-sage-deep px-8 py-3.5 text-sm text-highland-paper transition-colors hover:bg-highland-ink"
      >
        {highland.primaryCta}
      </button>

      {sent ? (
        <p className="mt-6 text-sm text-highland-soft">
          Your email app should open a message to {site.name}. If it did not,{" "}
          <a href={mailto.plain} className="underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
