import { Router, type IRouter, type Request, type Response } from "express";
import { rateLimit } from "express-rate-limit";
import { validateAdminPassword, createAdminToken, requireAdminToken } from "../middlewares/adminAuth.js";

const router: IRouter = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  validate: false,
  keyGenerator: (req) => req.ip ?? "unknown",
  message: {
    error: "RATE_LIMIT_EXCEEDED",
    message: "Too many login attempts. Please wait 15 minutes.",
  },
});

router.post("/admin/auth", authLimiter, (req: Request, res: Response) => {
  const { password } = req.body as { password?: string };

  if (!password || typeof password !== "string") {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Password is required." });
    return;
  }

  if (!validateAdminPassword(password)) {
    console.warn(`[Admin] Failed login attempt from ${req.ip}`);
    res.status(401).json({ error: "UNAUTHORIZED", message: "Invalid password." });
    return;
  }

  const token = createAdminToken();
  if (!token) {
    res.status(500).json({ error: "INTERNAL_ERROR", message: "Could not generate token." });
    return;
  }

  console.log(`[Admin] Successful login from ${req.ip}`);
  res.json({ success: true, token });
});

router.get("/admin/verify", requireAdminToken, (_req: Request, res: Response) => {
  res.json({ valid: true });
});

export default router;
