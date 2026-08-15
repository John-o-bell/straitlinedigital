import { site } from "@/content/site";

export type EnquiryValues = {
  name: string;
  business: string;
  email: string;
  website: string;
  message: string;
};

export function enquiryToMailto(values: EnquiryValues): string {
  const subject = values.business
    ? `Website enquiry — ${values.business}`
    : "Website enquiry";

  const body = [
    `Name: ${values.name}`,
    `Business: ${values.business || "—"}`,
    `Email: ${values.email}`,
    `Website: ${values.website || "—"}`,
    "",
    values.message,
  ].join("\n");

  return `mailto:${site.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * The form has no backend yet: submissions are handed to the visitor's mail client.
 * To wire up a real handler, POST `values` to an API route or form service here
 * and return a success/failure result instead of opening a mailto link.
 */
export function submitEnquiry(values: EnquiryValues): void {
  window.location.href = enquiryToMailto(values);
}
