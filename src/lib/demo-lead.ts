import { site } from "@/content/site";

export type DemoLeadValues = Record<string, string>;

/**
 * Concept-site forms have no backend and do not contact a fictional business.
 * Submissions open a draft email to Straitline Digital, clearly labelled as a demo.
 */
export function demoLeadMailto(
  conceptName: string,
  values: DemoLeadValues,
): string {
  const subject = `Concept demo — ${conceptName}`;
  const lines = [
    `This message came from the ${conceptName} concept project.`,
    "It is a demonstration form, not a request to a real company.",
    "",
    ...Object.entries(values).map(([key, value]) => `${key}: ${value || "—"}`),
  ];

  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function submitDemoLead(
  conceptName: string,
  values: DemoLeadValues,
): void {
  window.location.href = demoLeadMailto(conceptName, values);
}
