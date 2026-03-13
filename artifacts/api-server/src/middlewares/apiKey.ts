import { type Request, type Response, type NextFunction } from "express";

const API_KEY = process.env["API_KEY"];

if (!API_KEY) {
  console.warn("[Security] WARNING: API_KEY environment variable is not set. All protected routes will reject requests.");
}

/**
 * Middleware that validates the X-Api-Key header against the server's API_KEY env var.
 * Returns 401 if the key is missing or does not match.
 *
 * This prevents unauthorized callers from submitting data to protected endpoints.
 * Note: the key is also present in the frontend bundle, so it acts as an
 * anti-scraping measure combined with rate limiting rather than a hard secret.
 */
export function requireApiKey(req: Request, res: Response, next: NextFunction): void {
  const provided = req.headers["x-api-key"];

  if (!provided || typeof provided !== "string") {
    res.status(401).json({
      error: "UNAUTHORIZED",
      message: "Missing X-Api-Key header.",
    });
    return;
  }

  if (!API_KEY || provided !== API_KEY) {
    res.status(401).json({
      error: "UNAUTHORIZED",
      message: "Invalid API key.",
    });
    return;
  }

  next();
}
