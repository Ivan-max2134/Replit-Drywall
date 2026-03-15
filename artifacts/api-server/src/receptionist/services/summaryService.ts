import type { LeadInput } from "../types/lead.js";
import { getSpokenLabel } from "../utils/serviceClassifier.js";

interface SummaryInput extends LeadInput {
  callStatus?: string | null;
}

export function generateCallSummary(input: SummaryInput): string {
  const name = input.fullName || input.firstName || "Unknown";
  const phone = input.phoneNumber || "not provided";
  const city = input.city || "not provided";

  const service = input.serviceNameNormalized
    ? capitalizeFirst(getSpokenLabel(input.serviceNameNormalized))
    : "not identified";

  const timeline = formatTimeline(input.desiredTimeline);
  const contact = formatContactMethod(input.preferredContactMethod);
  const email = input.email || "none provided";

  const projectNote = input.projectDescriptionRaw
    ? `Summary: ${input.projectDescriptionRaw.slice(0, 300)}`
    : "Summary: No additional details provided.";

  const lines = [
    "New AI Call Lead",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `City: ${city}`,
    `Service: ${service}`,
    `Timeline: ${timeline}`,
    `Preferred Contact: ${contact}`,
    `Email: ${email}`,
    projectNote,
  ];

  return lines.join("\n");
}

function formatTimeline(raw: string | null | undefined): string {
  if (!raw) return "not provided";
  const map: Record<string, string> = {
    asap: "ASAP",
    next_couple_days: "Within the next couple days",
    next_week: "Next week",
    flexible: "Flexible / no rush",
  };
  return map[raw] || raw;
}

function formatContactMethod(raw: string | null | undefined): string {
  if (!raw) return "not provided";
  const map: Record<string, string> = {
    phone: "Phone call",
    text: "Text message",
    email: "Email",
  };
  return map[raw] || raw;
}

function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
