"use client";

import { useState, type FormEvent } from "react";

import { northshore } from "@/content/concepts";
import { mailto, site } from "@/content/site";
import { submitDemoLead } from "@/lib/demo-lead";

const fieldClass =
  "w-full rounded-md border border-northshore-line bg-northshore-surface px-3 py-2.5 text-sm text-northshore-ink placeholder:text-northshore-soft focus:border-northshore-blue focus:outline-none";

const services = [
  "Plumbing",
  "Heating",
  "Heat Pumps",
  "Electrical",
  "Repairs & Maintenance",
] as const;

export function NorthshoreRequestForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    submitDemoLead(northshore.name, {
      Name: String(data.get("name") ?? ""),
      Phone: String(data.get("phone") ?? ""),
      Service: String(data.get("service") ?? ""),
      Issue: String(data.get("issue") ?? ""),
    });
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-northshore-line bg-northshore-surface p-4 sm:p-5">
      <h3 className="text-base font-semibold text-northshore-ink">Request service</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-northshore-soft">
        Demo form — it does not book a technician. You can send the details to{" "}
        {site.name} if you want a home-services site with this call-first
        layout.
      </p>

      <div className="mt-5 grid gap-3">
        <label className="text-xs font-medium text-northshore-ink">
          Name
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            className={`${fieldClass} mt-1.5`}
          />
        </label>
        <label className="text-xs font-medium text-northshore-ink">
          Phone
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={`${fieldClass} mt-1.5`}
          />
        </label>
        <fieldset>
          <legend className="text-xs font-medium text-northshore-ink">
            Service needed
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {services.map((service, index) => (
              <label
                key={service}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-northshore-line bg-northshore-paper px-2.5 py-1.5 text-xs text-northshore-ink has-[:checked]:border-northshore-blue has-[:checked]:bg-northshore-blue/10"
              >
                <input
                  type="radio"
                  name="service"
                  value={service}
                  required
                  defaultChecked={index === 0}
                  className="sr-only"
                />
                {service}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="text-xs font-medium text-northshore-ink">
          What is going on?
          <textarea
            name="issue"
            rows={3}
            required
            placeholder="Leak, no heat, breaker trip, or a maintenance visit."
            className={`${fieldClass} mt-1.5 resize-y`}
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-md bg-northshore-action px-4 py-3 text-sm font-semibold text-northshore-paper hover:bg-northshore-navy"
      >
        {northshore.primaryCta}
      </button>

      {sent ? (
        <p className="mt-4 text-sm text-northshore-soft">
          Your email app should open a message to {site.name}. If it did not,{" "}
          <a href={mailto.plain} className="font-medium text-northshore-blue underline">
            {site.email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
