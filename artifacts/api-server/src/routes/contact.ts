import { Router, type IRouter, type Request, type Response } from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod/v4";
import { db } from "@workspace/db";
import { contactsTable } from "@workspace/db/schema";
import { requireApiKey } from "../middlewares/apiKey.js";
import { sendLeadToFormanAI } from "../lib/formanai.js";
import nodemailer from "nodemailer";

const router: IRouter = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  validate: false,
  keyGenerator: (req) => req.ip ?? "unknown",
  message: {
    error: "RATE_LIMIT_EXCEEDED",
    message: "Too many contact requests. Please wait 15 minutes before trying again.",
  },
});

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(20),
  email: z.email().max(254),
  city: z.string().trim().max(100).optional(),
  repairType: z.string().trim().max(200).optional(),
  address: z.string().trim().max(300).optional(),
  timeline: z.string().trim().max(100).optional(),
  contactMethod: z.string().trim().max(50).optional(),
  referralSource: z.string().trim().max(100).optional(),
  description: z.string().trim().max(2000).optional(),
  website: z.string().optional(),
});

function buildDescriptionForDb(data: z.infer<typeof contactSchema>): string {
  const parts: string[] = [];
  if (data.city) parts.push(`City: ${data.city}`);
  if (data.repairType) parts.push(`Repair Type: ${data.repairType}`);
  if (data.address) parts.push(`Address: ${data.address}`);
  if (data.timeline) parts.push(`Timeline: ${data.timeline}`);
  if (data.contactMethod) parts.push(`Preferred Contact: ${data.contactMethod}`);
  if (data.referralSource) parts.push(`Found Us Via: ${data.referralSource}`);

  const desc = data.description?.trim() || "";
  if (parts.length > 0 && desc) {
    return `${parts.join(" | ")}\n\n${desc}`;
  }
  if (parts.length > 0) {
    return parts.join(" | ");
  }
  return desc || "Not provided";
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(data: z.infer<typeof contactSchema>, submittedAt: string): string {
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["City", data.city || "Not provided"],
    ["Type of Repair", data.repairType || "Not provided"],
    ["Address", data.address || "Not provided"],
    ["Timeline", data.timeline || "Not provided"],
    ["Preferred Contact", data.contactMethod || "Not provided"],
    ["How They Found Us", data.referralSource || "Not provided"],
    ["Project Details", data.description?.trim() || "Not provided"],
    ["Submitted At", submittedAt],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;font-weight:bold;border-bottom:1px solid #eee;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${escapeHtml(val)}</td></tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
      <h2 style="color:#1a3860;border-bottom:2px solid #1e6fd9;padding-bottom:8px;">New Free Quote Request</h2>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;">
        ${rowsHtml}
      </table>
      <p style="margin-top:24px;font-size:13px;color:#666;">This message was sent from the Immaculate Drywall Repair website contact form.</p>
    </div>
  `;
}

// SETUP: Email requires a Gmail App Password stored as Replit Secret GMAIL_APP_PASSWORD.
// 1. Go to myaccount.google.com → Security → 2-Step Verification (enable if needed)
// 2. Go to myaccount.google.com/apppasswords → create "Immaculate Website"
// 3. Copy the 16-char password and add as Replit Secret: GMAIL_APP_PASSWORD
async function sendQuoteEmail(data: z.infer<typeof contactSchema>): Promise<void> {
  const gmailPassword = process.env.GMAIL_APP_PASSWORD;
  if (!gmailPassword) {
    console.warn("[Contact] GMAIL_APP_PASSWORD not set — skipping email notification.");
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "immaculate.drywall.llc@gmail.com",
      pass: gmailPassword,
    },
  });

  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "America/Denver",
    dateStyle: "full",
    timeStyle: "short",
  });

  await transporter.sendMail({
    from: '"Immaculate Drywall Website" <immaculate.drywall.llc@gmail.com>',
    to: "immaculate.drywall.llc@gmail.com",
    subject: `New Free Quote Request – ${data.name}`,
    html: buildEmailHtml(data, submittedAt),
  });
}

router.post(
  "/contact",
  contactLimiter,
  requireApiKey,
  async (req: Request, res: Response) => {
    const parsed = contactSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        error: "VALIDATION_ERROR",
        message: "Invalid request data.",
        details: parsed.error.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      });
      return;
    }

    const { website } = parsed.data;

    if (website && website.trim().length > 0) {
      console.log(`[Contact] Honeypot triggered from ${req.ip}`);
      res.status(200).json({
        success: true,
        message: "Your request has been received. We will contact you shortly.",
        id: 0,
      });
      return;
    }

    const ipAddress =
      (req.headers["x-forwarded-for"] as string | undefined)?.split(",")[0]?.trim() ??
      req.ip ??
      null;

    const description = buildDescriptionForDb(parsed.data);

    try {
      const [inserted] = await db
        .insert(contactsTable)
        .values({
          name: parsed.data.name,
          phone: parsed.data.phone,
          email: parsed.data.email,
          description,
          ipAddress,
        })
        .returning({ id: contactsTable.id });

      console.log(`[Contact] New submission #${inserted!.id} from ${ipAddress}`);

      try {
        await sendQuoteEmail(parsed.data);
        console.log(`[Contact] Email notification sent for submission #${inserted!.id}`);
      } catch (emailErr) {
        console.error(`[Contact] Email failed for submission #${inserted!.id}:`, emailErr);
      }

      try {
        const crmResult = await sendLeadToFormanAI({
          source: "ImmaculateDrywallRepair.com",
          leadType: "Website Quote Request",
          submissionId: inserted!.id,
          submittedAt: new Date().toISOString(),
          contact: {
            name: parsed.data.name,
            phone: parsed.data.phone,
            email: parsed.data.email,
            address: parsed.data.address,
            city: parsed.data.city,
          },
          project: {
            type: parsed.data.repairType,
            description: parsed.data.description,
            timeline: parsed.data.timeline,
          },
          meta: {
            contactMethod: parsed.data.contactMethod,
            referralSource: parsed.data.referralSource,
          },
          notes: "New website lead submitted from Immaculate Drywall Repair website",
        });
        if (crmResult.success) {
          console.log(`[FormanAI] Lead #${inserted!.id} sent successfully`);
        } else {
          console.error(`[FormanAI] Lead #${inserted!.id} failed — check logs above`);
        }
      } catch (crmErr) {
        console.error(`[FormanAI] Unexpected error for lead #${inserted!.id}:`, crmErr);
      }

      res.status(201).json({
        success: true,
        message: "Your request has been received. We will contact you shortly.",
        id: inserted!.id,
      });
    } catch (err) {
      console.error("[Contact] DB insert failed:", err);
      res.status(500).json({
        error: "INTERNAL_ERROR",
        message: "Could not save your request. Please call us directly.",
      });
    }
  }
);

export default router;
