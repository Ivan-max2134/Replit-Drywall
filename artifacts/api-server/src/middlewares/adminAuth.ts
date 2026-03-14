import { createHmac, timingSafeEqual } from "crypto";
import { type Request, type Response, type NextFunction } from "express";

const ADMIN_SECRET = process.env["ADMIN_SECRET"];
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000;

if (!ADMIN_SECRET) {
  console.warn("[Security] WARNING: ADMIN_SECRET not set. Admin routes will reject all requests.");
}

interface TokenPayload {
  iat: number;
  exp: number;
}

function sign(payload: TokenPayload): string {
  const data = JSON.stringify(payload);
  const encoded = Buffer.from(data).toString("base64url");
  const sig = createHmac("sha256", ADMIN_SECRET || "")
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

function verify(token: string): TokenPayload | null {
  if (!ADMIN_SECRET) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts as [string, string];
  const expectedSig = createHmac("sha256", ADMIN_SECRET)
    .update(encoded)
    .digest("base64url");

  try {
    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }

    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString()) as TokenPayload;
    if (Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export function createAdminToken(): string | null {
  if (!ADMIN_SECRET) return null;
  const now = Date.now();
  return sign({ iat: now, exp: now + TOKEN_TTL_MS });
}

export function validateAdminPassword(password: string): boolean {
  if (!ADMIN_SECRET) return false;
  try {
    return timingSafeEqual(
      Buffer.from(password),
      Buffer.from(ADMIN_SECRET)
    );
  } catch {
    return false;
  }
}

export function requireAdminToken(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "UNAUTHORIZED", message: "Admin authentication required." });
    return;
  }

  const token = authHeader.slice(7);
  const payload = verify(token);
  if (!payload) {
    res.status(401).json({ error: "UNAUTHORIZED", message: "Invalid or expired admin token." });
    return;
  }

  next();
}
