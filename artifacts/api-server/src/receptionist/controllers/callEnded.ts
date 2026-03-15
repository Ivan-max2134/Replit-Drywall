import type { Request, Response } from "express";
import { classifyService } from "../utils/serviceClassifier.js";
import { normalizeTimeline, normalizeContactMethod, buildFullName } from "../utils/normalizer.js";
import { createLead } from "../services/leadService.js";
import type { LeadInput } from "../types/lead.js";

interface RetellCallEndedPayload {
  call_id?: string;
  call_status?: string;
  transcript?: string;
  transcript_object?: Array<{ role: string; content: string }>;
  call_analysis?: {
    call_summary?: string;
    custom_analysis_data?: Record<string, unknown>;
    user_sentiment?: string;
    agent_sentiment?: string;
    in_voicemail?: boolean;
  };
  from_number?: string;
  to_number?: string;
  metadata?: Record<string, unknown>;
  disconnection_reason?: string;
  start_timestamp?: number;
  end_timestamp?: number;
}

export async function handleCallEnded(req: Request, res: Response): Promise<void> {
  try {
    const payload = req.body as RetellCallEndedPayload;
    console.log(`[Receptionist] Call ended webhook received — call_id: ${payload.call_id}`);

    const analysis = payload.call_analysis?.custom_analysis_data ?? {};

    const rawDescription = extractString(analysis, "project_description_raw");
    const serviceResult = extractString(analysis, "service_name_normalized")
      ? {
          normalized: extractString(analysis, "service_name_normalized")!,
          spoken: extractString(analysis, "service_name_spoken") ?? extractString(analysis, "service_name_normalized")!.replace(/_/g, " "),
        }
      : rawDescription
        ? classifyService(rawDescription)
        : null;

    const firstName = extractString(analysis, "first_name");
    const lastName = extractString(analysis, "last_name");
    const fullNameRaw = extractString(analysis, "full_name");
    const fullName = fullNameRaw || buildFullName(firstName, lastName);

    const isSpam = extractBoolean(analysis, "spam_flag") ||
      payload.call_analysis?.user_sentiment === "Negative" && !firstName;

    const callStatusRaw = extractString(analysis, "call_status");
    let callStatus = callStatusRaw;
    if (!callStatus) {
      if (isSpam) {
        callStatus = "spam";
      } else if (payload.disconnection_reason === "user_hangup" && !firstName) {
        callStatus = "abandoned";
      } else if (extractBoolean(analysis, "human_requested")) {
        callStatus = "human_requested";
      }
    }

    const transcript = payload.transcript_object
      ? payload.transcript_object
          .map((t) => `${t.role === "agent" ? "Claire" : "Caller"}: ${t.content}`)
          .join("\n")
      : payload.transcript ?? null;

    const leadInput: LeadInput = {
      retellCallId: payload.call_id ?? null,
      callerIdNumber: payload.from_number ?? null,
      phoneNumber: extractString(analysis, "phone_number") || payload.from_number || null,
      phoneConfirmed: extractBoolean(analysis, "phone_confirmed"),
      firstName,
      lastName,
      fullName,
      email: extractString(analysis, "email"),
      preferredContactMethod: normalizeContactMethod(
        extractString(analysis, "preferred_contact_method"),
      ),
      city: extractString(analysis, "city"),
      projectDescriptionRaw: rawDescription,
      serviceNameSpoken: serviceResult?.spoken ?? null,
      serviceNameNormalized: serviceResult?.normalized ?? null,
      desiredTimeline: normalizeTimeline(extractString(analysis, "desired_timeline")),
      callSummary: payload.call_analysis?.call_summary ?? null,
      callTranscript: transcript,
      callStatus,
      spamFlag: isSpam,
    };

    const lead = await createLead(leadInput);

    console.log(
      `[Receptionist] Lead saved — id: ${lead.leadId}, status: ${lead.callStatus}, name: ${lead.fullName ?? "unknown"}`,
    );

    res.status(200).json({ success: true, leadId: lead.leadId });
  } catch (err) {
    console.error("[Receptionist] Error processing call-ended webhook:", err);
    res.status(500).json({ error: "PROCESSING_ERROR", message: "Failed to process call data" });
  }
}

export async function handleCallUpdated(req: Request, res: Response): Promise<void> {
  const callId = req.body?.call_id ?? "unknown";
  console.log(`[Receptionist] Call updated event — call_id: ${callId}`);
  res.status(200).json({ success: true });
}

function extractString(obj: Record<string, unknown>, key: string): string | null {
  const val = obj[key];
  if (typeof val === "string" && val.trim().length > 0) return val.trim();
  return null;
}

function extractBoolean(obj: Record<string, unknown>, key: string): boolean {
  const val = obj[key];
  if (typeof val === "boolean") return val;
  if (val === "true") return true;
  return false;
}
