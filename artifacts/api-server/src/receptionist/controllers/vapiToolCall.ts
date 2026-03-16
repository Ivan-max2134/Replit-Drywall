import type { Request, Response } from "express";
import { classifyService } from "../utils/serviceClassifier.js";
import { normalizeTimeline, normalizeContactMethod, buildFullName } from "../utils/normalizer.js";
import { createLead } from "../services/leadService.js";
import type { LeadInput } from "../types/lead.js";

interface VapiToolCallPayload {
  message: {
    type: string;
    toolCallList?: Array<{
      id: string;
      type: string;
      function: {
        name: string;
        arguments: Record<string, unknown>;
      };
    }>;
    call?: {
      id?: string;
      customer?: {
        number?: string;
      };
    };
  };
}

interface ToolCallResult {
  toolCallId: string;
  result: string;
}

export async function handleVapiToolCall(req: Request, res: Response): Promise<void> {
  try {
    const payload = req.body as VapiToolCallPayload;
    const messageType = payload.message?.type;

    if (messageType !== "tool-calls") {
      console.log(`[VAPI] Received non-tool-call message type: ${messageType}`);
      res.status(200).json({ results: [] });
      return;
    }

    const toolCalls = payload.message.toolCallList ?? [];
    const callId = payload.message.call?.id ?? null;
    const callerNumber = payload.message.call?.customer?.number ?? null;

    console.log(`[VAPI] Tool-call webhook received — call_id: ${callId}, tools: ${toolCalls.length}`);

    const results: ToolCallResult[] = [];

    for (const toolCall of toolCalls) {
      const toolName = toolCall.function?.name;
      const toolCallId = toolCall.id;

      if (toolName === "submitLead") {
        const result = await processSubmitLead(toolCall.function.arguments, callId, callerNumber);
        results.push({ toolCallId, result });
      } else {
        console.warn(`[VAPI] Unknown tool name: ${toolName}`);
        results.push({ toolCallId, result: "Tool not recognized" });
      }
    }

    res.status(200).json({ results });
  } catch (err) {
    console.error("[VAPI] Error processing tool-call webhook:", err);
    const toolCalls = (req.body as VapiToolCallPayload)?.message?.toolCallList ?? [];
    const errorResults = toolCalls.map((tc) => ({
      toolCallId: tc.id ?? "unknown",
      result: "Internal error — lead not saved",
    }));
    res.status(500).json({
      results: errorResults.length > 0 ? errorResults : [{ toolCallId: "unknown", result: "Internal error — lead not saved" }],
    });
  }
}

async function processSubmitLead(
  args: Record<string, unknown>,
  callId: string | null,
  callerNumber: string | null,
): Promise<string> {
  const firstName = extractString(args, "first_name");
  const lastName = extractString(args, "last_name");
  const fullName = buildFullName(firstName, lastName);

  const rawDescription = extractString(args, "project_description_raw");
  const serviceNormalized = extractString(args, "service_name_normalized");
  const serviceSpoken = extractString(args, "service_name_spoken");

  let finalNormalized = serviceNormalized;
  let finalSpoken = serviceSpoken;

  if (!finalNormalized && rawDescription) {
    const classified = classifyService(rawDescription);
    if (classified) {
      finalNormalized = classified.normalized;
      finalSpoken = classified.spoken;
    }
  }

  if (finalNormalized && !finalSpoken) {
    finalSpoken = finalNormalized.replace(/_/g, " ");
  }

  const leadInput: LeadInput = {
    retellCallId: callId,
    callerIdNumber: callerNumber,
    phoneNumber: extractString(args, "phone_number") || callerNumber,
    phoneConfirmed: true,
    firstName,
    lastName,
    fullName,
    email: extractString(args, "email"),
    preferredContactMethod: normalizeContactMethod(extractString(args, "preferred_contact_method")),
    city: extractString(args, "city"),
    projectDescriptionRaw: rawDescription,
    serviceNameSpoken: finalSpoken,
    serviceNameNormalized: finalNormalized,
    desiredTimeline: normalizeTimeline(extractString(args, "desired_timeline")),
    callSummary: extractString(args, "call_summary"),
    callTranscript: null,
    callStatus: extractString(args, "call_status") ?? "qualified",
    spamFlag: false,
  };

  const lead = await createLead(leadInput);

  console.log(
    `[VAPI] Lead saved — id: ${lead.leadId}, status: ${lead.callStatus}, name: ${lead.fullName ?? "unknown"}`,
  );

  return `Lead submitted successfully. Reference: ${lead.leadId}`;
}

function extractString(obj: Record<string, unknown>, key: string): string | null {
  const val = obj[key];
  if (typeof val === "string" && val.trim().length > 0) return val.trim();
  return null;
}
