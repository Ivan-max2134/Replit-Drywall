import { agentConfig } from "../config/agent.js";

export function normalizeTimeline(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const lower = raw.toLowerCase().trim();

  if (/asap|as soon|immediate|urgent|right away|today/i.test(lower)) return "asap";
  if (/couple.*day|few.*day|2.*day|two.*day/i.test(lower)) return "next_couple_days";
  if (/next.*week|week/i.test(lower)) return "next_week";
  if (/flex|no.*rush|whenever|not.*hurry|month/i.test(lower)) return "flexible";

  const exact = agentConfig.timelineOptions.find((t) => t.normalized === lower);
  if (exact) return exact.normalized;

  return lower;
}

export function normalizeContactMethod(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const lower = raw.toLowerCase().trim();

  if (/^(phone|call|phone\s*call)$/i.test(lower)) return "phone";
  if (/^(text|sms|text\s*message)$/i.test(lower)) return "text";
  if (/^(email|e-mail)$/i.test(lower)) return "email";

  const exact = agentConfig.contactMethods.find((c) => c.normalized === lower);
  if (exact) return exact.normalized;

  return lower;
}

export function normalizePhoneNumber(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7) return raw.trim();

  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  if (digits.length === 11 && digits.startsWith("1")) {
    return `${digits.slice(1, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
  }

  return raw.trim();
}

export function buildFullName(
  firstName: string | null | undefined,
  lastName: string | null | undefined,
): string | null {
  const parts = [firstName?.trim(), lastName?.trim()].filter(Boolean);
  return parts.length > 0 ? parts.join(" ") : null;
}
