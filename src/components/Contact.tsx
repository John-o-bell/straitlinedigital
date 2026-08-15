"use client";

import { useState, type FormEvent, type ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { contact, mailto, site } from "@/content/site";
import { submitEnquiry, type EnquiryValues } from "@/lib/enquiry";

const fieldClasses =
  "w-full rounded-lg border border-line bg-surface px-4 py-3 text-[0.9375rem] text-ink transition-colors placeholder:text-ink-soft hover:border-line-strong focus:border-accent focus:outline-none";

type FieldProps = {
  id: string;
  label: string;
  children: ReactNode;
  optional?: boolean;
  className?: string;
};

function Field({ id, label, children, optional, className }: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="flex items-baseline justify-between text-sm font-medium text-ink"
      >
        {label}
        {optional ? (
          <span className="text-xs font-normal text-ink-soft">Optional</span>
        ) : null}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(data) as Record<keyof EnquiryValues, string>;

    submitEnquiry(values);
    setSent(true);
  }

  return (
    <Section id="contact" aria-labelledby="contact-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title={contact.headline}
              lede={contact.body}
              id="contact-heading"
            />

            <dl className="mt-10 space-y-6 border-t border-line pt-8 text-sm">
              <div>
                <dt className="text-xs font-medium tracking-[0.18em] text-ink-soft uppercase">
                  Email
                </dt>
                <dd className="mt-2">
                  <a
                    href={mailto.plain}
                    className="text-base text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium tracking-[0.18em] text-ink-soft uppercase">
                  Based in
                </dt>
                <dd className="mt-2 text-base text-ink">{site.location}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Name">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className={fieldClasses}
                  />
                </Field>

                <Field id="business" label="Business" optional>
                  <input
                    id="business"
                    name="business"
                    type="text"
                    autoComplete="organization"
                    className={fieldClasses}
                  />
                </Field>

                <Field id="email" label="Email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={fieldClasses}
                  />
                </Field>

                <Field id="website" label="Website" optional>
                  <input
                    id="website"
                    name="website"
                    type="url"
                    inputMode="url"
                    placeholder="https://"
                    autoComplete="url"
                    className={fieldClasses}
                  />
                </Field>

                <Field id="message" label="Message" className="sm:col-span-2">
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="What are you hoping to improve?"
                    className={`${fieldClasses} resize-y`}
                  />
                </Field>
              </div>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" size="lg">
                  Send message
                </Button>
                <p className="text-xs leading-relaxed text-ink-soft sm:max-w-[22rem]">
                  Sending opens your email app with these details filled in. We
                  reply to everything within a business day.
                </p>
              </div>

              <p aria-live="polite" className="sr-only">
                {sent ? "Your email app should now be open with your message." : ""}
              </p>

              {sent ? (
                <p className="mt-5 border-t border-line pt-5 text-sm text-ink-soft">
                  Your email app should now be open. If nothing happened, email{" "}
                  <a
                    href={mailto.plain}
                    className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                  >
                    {site.email}
                  </a>{" "}
                  directly.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
