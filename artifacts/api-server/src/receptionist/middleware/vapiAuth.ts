import type { Request, Response, NextFunction } from "express";
import crypto from "crypto";
import { getOptionalEnv } from "../config/env.js";

export function vapiWebhookAuth(req: Request, res: Response, next: NextFunction): void {
  const secret = getOptionalEnv("VAPI_WEBHOOK_SECRET");

  if (!secret) {
    console.warn("[VAPI] VAPI_WEBHOOK_SECRET not set — skipping auth (dev mode)");
    next();
    return;
  }

  const headerSecret = req.headers["x-vapi-secret"] as string | undefined;

  if (!headerSecret) {
    console.warn("[VAPI] Webhook received without x-vapi-secret header");
    res.status(401).json({ error: "UNAUTHORIZED", message: "Missing webhook secret" });
    return;
  }

  try {
    const isValid = crypto.timingSafeEqual(
      Buffer.from(secret),
      Buffer.from(headerSecret),
    );

    if (!isValid) {
      console.warn("[VAPI] Invalid webhook secret");
      res.status(401).json({ error: "UNAUTHORIZED", message: "Invalid webhook secret" });
      return;
    }

    next();
  } catch {
    console.warn("[VAPI] Webhook secret validation failed (length mismatch)");
    res.status(401).json({ error: "UNAUTHORIZED", message: "Invalid webhook secret" });
  }
}
