import { Router, type IRouter, type Request, type Response } from "express";
import { ObjectStorageService, ObjectNotFoundError } from "../lib/objectStorage.js";

const router: IRouter = Router();
const storageService = new ObjectStorageService();

router.get("/storage/objects/{*objectPath}", async (req: Request, res: Response) => {
  try {
    const rawPath = (req.params as Record<string, string | string[]>)["objectPath"];
    const pathStr = Array.isArray(rawPath) ? rawPath.join("/") : (rawPath ?? "");

    const { posix } = await import("path");
    const normalized = posix.normalize(pathStr);
    if (normalized.includes("..") || normalized.startsWith("/")) {
      res.status(400).json({ error: "BAD_REQUEST", message: "Invalid object path" });
      return;
    }

    const objectPath = "/objects/" + normalized;
    const objectFile = await storageService.getObjectEntityFile(objectPath);
    const response = await storageService.downloadObject(objectFile, 86400);

    res.setHeader("Content-Type", response.headers.get("Content-Type") || "application/octet-stream");
    res.setHeader("Cache-Control", response.headers.get("Cache-Control") || "public, max-age=86400");
    if (response.headers.get("Content-Length")) {
      res.setHeader("Content-Length", response.headers.get("Content-Length")!);
    }

    if (response.body) {
      const reader = response.body.getReader();
      const pump = async () => {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(value);
        }
        res.end();
      };
      await pump();
    } else {
      res.end();
    }
  } catch (err) {
    if (err instanceof ObjectNotFoundError) {
      res.status(404).json({ error: "NOT_FOUND", message: "Object not found" });
      return;
    }
    console.error("[Storage] Serve failed:", err);
    res.status(500).json({ error: "INTERNAL_ERROR", message: "Failed to serve object" });
  }
});

export default router;
