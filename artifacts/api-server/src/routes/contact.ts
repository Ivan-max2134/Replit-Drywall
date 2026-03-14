import { Router, type IRouter, type Request, type Response } from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod/v4";
import { db } from "@workspace/db";
import { contactsTable } from "@workspace/db/schema";
import { requireApiKey } from "../middlewares/apiKey.js";

const router: IRouter = Router();

// ── Per-route Rate Limiter ──────────────────────────────────────────────────
// 5 contact form submissions per 15 minutes per IP.
// This is the primary spam/abuse protection.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  validate: false,
  keyGenerator: (req) => {
    return (
      (req.headers["x-forwarded-for"] as string | undefined)?.split(",")[0]?.trim() ??
      req.ip ??
      "unknown"
    );
  },
  message: {
    error: "RATE_LIMIT_EXCEEDED",
    message: "Too many contact requests. Please wait 15 minutes before trying again.",
  },
});

// ── Input Validation Schema ─────────────────────────────────────────────────
// Server-side validation is independent of the frontend schema.
// All string inputs are trimmed and length-bounded to prevent oversized payloads.
const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(20),
  email: z.email().max(254),
  description: z.string().trim().min(10).max(2000),
  website: z.string().optional(),
});

// ── POST /api/contact ───────────────────────────────────────────────────────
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

    const { name, phone, email, description, website } = parsed.data;

    if (website && website.trim().length > 0) {
      console.log(`[Contact] Honeypot triggered from ${req.ip}`);
      res.status(201).json({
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

    try {
      const [inserted] = await db
        .insert(contactsTable)
        .values({ name, phone, email, description, ipAddress })
        .returning({ id: contactsTable.id });

      console.log(`[Contact] New submission #${inserted!.id} from ${ipAddress}`);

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
