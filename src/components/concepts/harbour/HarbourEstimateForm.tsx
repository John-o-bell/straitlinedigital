"use client";

import { useState, type FormEvent } from "react";

import { harbour } from "@/content/concepts";
import { mailto, site } from "@/content/site";
import { submitDemoLead } from "@/lib/demo-lead";

const fieldClass =
  "w-full border border-harbour-line bg-harbour-void px-4 py-3 text-sm text-harbour-paper placeholder:text-harbour-muted/70 focus:border-harbour-copper focus:outline-none";

export function HarbourEstimateForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    submitDemoLead(harbour.name, {
      Name: String(data.get("name") ?? ""),
      Phone: String(data.get("phone") ?? ""),
      Email: String(data.get("email") ?? ""),
      Service: String(data.get("service") ?? ""),
      Notes: String(data.get("notes") ?? ""),
    });
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="border border-harbour-line bg-harbour-ink p-6 sm:p-8">
      <p className="font-harbour-display text-xs tracking-[0.22em] text-harbour-copper uppercase">
        Estimate request
      </p>
      <h3 className="mt-3 font-harbour-display text-3xl tracking-wide text-harbour-paper uppercase">
        Tell us about the roof
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-harbour-muted">
        This is a demonstration form. It does not contact a roofing company. You
        can send the details to {site.name} instead.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block text-xs tracking-[0.14em] text-harbour-muted uppercase">
          Name
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            className={`${fieldClass} mt-2`}
          />
        </label>
        <label className="block text-xs tracking-[0.14em] text-harbour-muted uppercase">
          Phone
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={`${fieldClass} mt-2`}
          />
        </label>
        <label className="block text-xs tracking-[0.14em] text-harbour-muted uppercase sm:col-span-2">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={`${fieldClass} mt-2`}
          />
        </label>
        <label className="block text-xs tracking-[0.14em] text-harbour-muted uppercase sm:col-span-2">
          Service needed
          <select name="service" required className={`${fieldClass} mt-2`}>
            <option value="">Select a service</option>
            <option>Asphalt Roofing</option>
            <option>Metal Roofing</option>
            <option>Siding</option>
            <option>Roof Repairs</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="block text-xs tracking-[0.14em] text-harbour-muted uppercase sm:col-span-2">
          Project notes
          <textarea
            name="notes"
            rows={4}
            placeholder="Roof age, leaks, storm damage, or the exterior work you have in mind."
            className={`${fieldClass} mt-2 resize-y`}
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-7 w-full bg-harbour-copper px-6 py-3.5 text-sm font-semibold tracking-[0.12em] text-harbour-void uppercase transition-colors hover:bg-harbour-paper sm:w-auto"
      >
        {harbour.primaryCta}
      </button>

      {sent ? (
        <p className="mt-5 border-t border-harbour-line pt-5 text-sm text-harbour-muted">
          Your email app should open a message to {site.name}. If nothing
          happened, write to{" "}
          <a href={mailto.plain} className="text-harbour-paper underline">
            {site.email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
