import { NextResponse } from "next/server";
import { Resend } from "resend";

import { site } from "@/content/site";
import {
  enquirySubject,
  enquiryText,
  parseEnquiry,
} from "@/lib/enquiry";

export const runtime = "nodejs";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;

  if (!apiKey || !from) {
    return NextResponse.json(
      { error: "Email is not configured yet." },
      { status: 500 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const body = json as Record<string, unknown>;
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const parsed = parseEnquiry(json);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const { values } = parsed;
  const text = enquiryText(values);
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: site.email,
    replyTo: values.email,
    subject: enquirySubject(values),
    text,
    html: `
      <p><strong>Name:</strong> ${escapeHtml(values.name)}</p>
      <p><strong>Business:</strong> ${escapeHtml(values.business || "—")}</p>
      <p><strong>Email:</strong> ${escapeHtml(values.email)}</p>
      <p><strong>Website:</strong> ${escapeHtml(values.website || "—")}</p>
      <p>${escapeHtml(values.message).replaceAll("\n", "<br />")}</p>
    `,
  });

  if (error) {
    return NextResponse.json(
      { error: "Could not send your message. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
