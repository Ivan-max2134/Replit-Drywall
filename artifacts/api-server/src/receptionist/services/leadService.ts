import { db } from "@workspace/db";
import { phoneLeadsTable, type PhoneLead } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";
import { agentConfig } from "../config/agent.js";
import type { LeadInput } from "../types/lead.js";
import { validateLead } from "../utils/validator.js";
import { buildFullName, normalizePhoneNumber } from "../utils/normalizer.js";
import { generateCallSummary } from "./summaryService.js";

export async function createLead(input: LeadInput): Promise<PhoneLead> {
  const validation = validateLead(input);

  const fullName = input.fullName || buildFullName(input.firstName, input.lastName);
  const phoneNumber = normalizePhoneNumber(input.phoneNumber);

  const callSummary = input.callSummary || generateCallSummary({
    ...input,
    fullName,
    phoneNumber,
    callStatus: validation.callStatus,
  });

  const [lead] = await db
    .insert(phoneLeadsTable)
    .values({
      businessName: agentConfig.businessName,
      botName: agentConfig.botName,
      botGender: agentConfig.botGender,
      callerIdNumber: input.callerIdNumber ?? null,
      phoneNumber,
      phoneConfirmed: input.phoneConfirmed ?? false,
      firstName: input.firstName?.trim() ?? null,
      lastName: input.lastName?.trim() ?? null,
      fullName,
      email: input.email?.trim() ?? null,
      preferredContactMethod: input.preferredContactMethod ?? null,
      city: input.city?.trim() ?? null,
      projectDescriptionRaw: input.projectDescriptionRaw ?? null,
      serviceNameSpoken: input.serviceNameSpoken ?? null,
      serviceNameNormalized: input.serviceNameNormalized ?? null,
      desiredTimeline: input.desiredTimeline ?? null,
      callSummary,
      callTranscript: input.callTranscript ?? null,
      callStatus: validation.callStatus,
      leadSource: agentConfig.leadSource,
      spamFlag: input.spamFlag ?? false,
      retellCallId: input.retellCallId ?? null,
    })
    .returning();

  if (validation.missingRequired.length > 0) {
    console.warn(
      `[Receptionist] Lead ${lead!.leadId} missing required fields: ${validation.missingRequired.join(", ")}`,
    );
  }

  return lead!;
}

export async function getLeads(statusFilter?: string): Promise<PhoneLead[]> {
  if (statusFilter) {
    return db
      .select()
      .from(phoneLeadsTable)
      .where(eq(phoneLeadsTable.callStatus, statusFilter))
      .orderBy(desc(phoneLeadsTable.createdAt));
  }
  return db
    .select()
    .from(phoneLeadsTable)
    .orderBy(desc(phoneLeadsTable.createdAt));
}

export async function getLeadById(leadId: string): Promise<PhoneLead | null> {
  const [lead] = await db
    .select()
    .from(phoneLeadsTable)
    .where(eq(phoneLeadsTable.leadId, leadId));
  return lead ?? null;
}
