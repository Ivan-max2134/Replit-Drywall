import type { Request, Response } from "express";
import { z } from "zod/v4";
import { createLead, getLeads, getLeadById } from "../services/leadService.js";
import { classifyService } from "../utils/serviceClassifier.js";
import { normalizeTimeline, normalizeContactMethod } from "../utils/normalizer.js";

const createLeadSchema = z.object({
  phoneNumber: z.string().min(7).max(20).optional(),
  firstName: z.string().min(1).max(100).optional(),
  lastName: z.string().max(100).optional(),
  email: z.string().email().max(254).optional(),
  preferredContactMethod: z.string().max(50).optional(),
  city: z.string().max(100).optional(),
  projectDescriptionRaw: z.string().max(2000).optional(),
  serviceNameNormalized: z.string().max(100).optional(),
  serviceNameSpoken: z.string().max(100).optional(),
  desiredTimeline: z.string().max(100).optional(),
  callStatus: z.string().max(50).optional(),
  spamFlag: z.boolean().optional(),
});

export async function handleCreateLead(req: Request, res: Response): Promise<void> {
  const parsed = createLeadSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: "Invalid lead data",
      details: parsed.error.issues.map((i) => ({
        field: i.path.join("."),
        message: i.message,
      })),
    });
    return;
  }

  const data = parsed.data;

  let serviceNormalized = data.serviceNameNormalized ?? null;
  let serviceSpoken = data.serviceNameSpoken ?? null;

  if (!serviceNormalized && data.projectDescriptionRaw) {
    const classified = classifyService(data.projectDescriptionRaw);
    if (classified) {
      serviceNormalized = classified.normalized;
      serviceSpoken = classified.spoken;
    }
  }

  const lead = await createLead({
    phoneNumber: data.phoneNumber,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    preferredContactMethod: normalizeContactMethod(data.preferredContactMethod),
    city: data.city,
    projectDescriptionRaw: data.projectDescriptionRaw,
    serviceNameNormalized: serviceNormalized,
    serviceNameSpoken: serviceSpoken,
    desiredTimeline: normalizeTimeline(data.desiredTimeline),
    callStatus: data.callStatus,
    spamFlag: data.spamFlag,
  });

  res.status(201).json({ success: true, lead });
}

export async function handleGetLeads(req: Request, res: Response): Promise<void> {
  const status = typeof req.query.status === "string" ? req.query.status : undefined;
  const leads = await getLeads(status);
  res.json({ success: true, count: leads.length, leads });
}

export async function handleGetLeadById(req: Request, res: Response): Promise<void> {
  const id = req.params.id as string | undefined;
  if (!id) {
    res.status(400).json({ error: "BAD_REQUEST", message: "Lead ID is required" });
    return;
  }

  const lead = await getLeadById(id);
  if (!lead) {
    res.status(404).json({ error: "NOT_FOUND", message: "Lead not found" });
    return;
  }

  res.json({ success: true, lead });
}
