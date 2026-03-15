import type { Request, Response, NextFunction } from "express";

export function receptionistErrorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  console.error("[Receptionist] Unhandled error:", err.message, err.stack);
  res.status(500).json({
    error: "INTERNAL_ERROR",
    message: "An unexpected error occurred in the receptionist system",
  });
}
