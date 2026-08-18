export type EnquiryValues = {
  name: string;
  business: string;
  email: string;
  website: string;
  message: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function trim(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function parseEnquiry(
  input: unknown,
): { ok: true; values: EnquiryValues } | { ok: false; error: string } {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Invalid request." };
  }

  const body = input as Record<string, unknown>;
  const values: EnquiryValues = {
    name: trim(body.name, 120),
    business: trim(body.business, 120),
    email: trim(body.email, 254).toLowerCase(),
    website: trim(body.website, 200),
    message: String(body.message ?? "")
      .trim()
      .slice(0, 5000),
  };

  if (!values.name) return { ok: false, error: "Please add your name." };
  if (!EMAIL_PATTERN.test(values.email)) {
    return { ok: false, error: "Please add a valid email address." };
  }
  if (!values.message) return { ok: false, error: "Please add a message." };
  if (values.website && !/^https?:\/\/.+/i.test(values.website)) {
    return { ok: false, error: "Website should start with https://." };
  }

  return { ok: true, values };
}

export function enquirySubject(values: EnquiryValues): string {
  return values.business
    ? `Website enquiry — ${values.business}`
    : `Website enquiry — ${values.name}`;
}

export function enquiryText(values: EnquiryValues): string {
  return [
    `Name: ${values.name}`,
    `Business: ${values.business || "—"}`,
    `Email: ${values.email}`,
    `Website: ${values.website || "—"}`,
    "",
    values.message,
  ].join("\n");
}

export async function submitEnquiry(values: EnquiryValues): Promise<void> {
  const response = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const payload = (await response.json().catch(() => null)) as {
    error?: string;
  } | null;

  if (!response.ok) {
    throw new Error(payload?.error ?? "Could not send your message.");
  }
}
