import type { Request, Response, NextFunction } from "express";
import crypto from "crypto";

export function retellWebhookAuth(req: Request, res: Response, next: NextFunction): void {
  const apiKey = process.env.RETELL_API_KEY;

  if (!apiKey) {
    console.error("[Receptionist] RETELL_API_KEY not set — cannot validate webhooks");
    res.status(500).json({ error: "SERVER_CONFIG_ERROR", message: "Webhook validation not configured" });
    return;
  }

  const signature = req.headers["x-retell-signature"] as string | undefined;

  if (!signature) {
    console.warn("[Receptionist] Webhook received without x-retell-signature header");
    res.status(401).json({ error: "UNAUTHORIZED", message: "Missing webhook signature" });
    return;
  }

  try {
    const body = JSON.stringify(req.body);
    const expectedSignature = crypto
      .createHmac("sha256", apiKey)
      .update(body)
      .digest("hex");

    const isValid = crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature),
    );

    if (!isValid) {
      console.warn("[Receptionist] Invalid webhook signature");
      res.status(401).json({ error: "UNAUTHORIZED", message: "Invalid webhook signature" });
      return;
    }

    next();
  } catch (err) {
    console.error("[Receptionist] Webhook signature validation error:", err);
    res.status(401).json({ error: "UNAUTHORIZED", message: "Signature validation failed" });
  }
}
