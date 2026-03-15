import type { CallStatus } from "../config/agent.js";
import type { LeadInput, ValidationResult } from "../types/lead.js";

const REQUIRED_FIELDS: (keyof LeadInput)[] = [
  "phoneNumber",
  "firstName",
  "serviceNameNormalized",
  "city",
  "desiredTimeline",
  "preferredContactMethod",
];

const PREFERRED_FIELDS: (keyof LeadInput)[] = ["lastName"];

export function validateLead(lead: LeadInput): ValidationResult {
  const missingRequired: string[] = [];
  const missingPreferred: string[] = [];

  for (const field of REQUIRED_FIELDS) {
    const val = lead[field];
    if (val === null || val === undefined || (typeof val === "string" && val.trim().length === 0)) {
      missingRequired.push(field);
    }
  }

  for (const field of PREFERRED_FIELDS) {
    const val = lead[field];
    if (val === null || val === undefined || (typeof val === "string" && val.trim().length === 0)) {
      missingPreferred.push(field);
    }
  }

  if (
    lead.preferredContactMethod === "email" &&
    (!lead.email || lead.email.trim().length === 0)
  ) {
    missingRequired.push("email");
  }

  let callStatus: CallStatus = "qualified";

  if (lead.spamFlag || lead.callStatus === "spam") {
    callStatus = "spam";
  } else if (lead.callStatus === "human_requested") {
    callStatus = "human_requested";
  } else if (lead.callStatus === "abandoned") {
    callStatus = "abandoned";
  } else if (missingRequired.length > 0) {
    callStatus = "partial";
  }

  return {
    isValid: missingRequired.length === 0,
    missingRequired,
    missingPreferred,
    callStatus,
  };
}
