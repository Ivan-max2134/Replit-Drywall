import type { CallStatus, ContactMethodNormalized, ServiceNormalized, TimelineNormalized } from "../config/agent.js";

export interface LeadInput {
  callerIdNumber?: string | null;
  phoneNumber?: string | null;
  phoneConfirmed?: boolean;
  firstName?: string | null;
  lastName?: string | null;
  fullName?: string | null;
  email?: string | null;
  preferredContactMethod?: ContactMethodNormalized | string | null;
  city?: string | null;
  projectDescriptionRaw?: string | null;
  serviceNameSpoken?: string | null;
  serviceNameNormalized?: ServiceNormalized | string | null;
  desiredTimeline?: TimelineNormalized | string | null;
  callSummary?: string | null;
  callTranscript?: string | null;
  callStatus?: CallStatus | string | null;
  spamFlag?: boolean;
  retellCallId?: string | null;
}

export interface ValidationResult {
  isValid: boolean;
  missingRequired: string[];
  missingPreferred: string[];
  callStatus: CallStatus;
}
