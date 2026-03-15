import fs from "fs";
import path from "path";
import { constants as zlibConstants } from "zlib";
import express, { type Express, type Request, type Response, type NextFunction } from "express";
import compression from "compression";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

const isProduction = process.env["NODE_ENV"] === "production";
const STATIC_DIR = path.resolve(process.cwd(), "artifacts", "immaculate-drywall", "dist", "public");

const app: Express = express();

app.set("trust proxy", 1);

// ── Security Headers (Helmet) ───────────────────────────────────────────────
// Sets X-Content-Type-Options, X-Frame-Options, X-XSS-Protection,
// Strict-Transport-Security, Referrer-Policy, and more.
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "https://maps.googleapis.com", "https://maps.gstatic.com"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:", "https://maps.gstatic.com", "https://maps.googleapis.com"],
        connectSrc: ["'self'", "https://maps.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);

// ── CORS ────────────────────────────────────────────────────────────────────
// Restrict to the same origin in production; allow all in development.
const allowedOrigins = process.env["NODE_ENV"] === "production"
  ? (process.env["REPLIT_DOMAINS"] ?? "").split(",").map((d) => `https://${d.trim()}`)
  : true;

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "X-Api-Key", "Authorization"],
    credentials: false,
  })
);

// ── Global Rate Limiter ─────────────────────────────────────────────────────
// 100 requests per 15 minutes per IP across all /api routes.
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "TOO_MANY_REQUESTS", message: "Too many requests, please slow down." },
});

app.use(globalLimiter);

// ── Compression ─────────────────────────────────────────────────────────────
// Brotli (br) is preferred where the client signals support; gzip is the
// fallback.  Both are applied to all compressible text responses ≥ 512 bytes:
// text/html, text/css, application/javascript, application/json, image/svg+xml,
// application/xml, text/plain, and any other type deemed compressible by the
// `compressible` package that backs this middleware.
app.use(
  compression({
    threshold: 512,
    level: 6,
    brotli: {
      params: {
        [zlibConstants.BROTLI_PARAM_QUALITY]: 5,
      },
    },
  }),
);

import { captureRawBody } from "./receptionist/middleware/retellAuth.js";

app.use(express.json({
  limit: "50kb",
  verify: captureRawBody,
}));
app.use(express.urlencoded({ extended: true, limit: "50kb" }));

// ── Routes ──────────────────────────────────────────────────────────────────
import router from "./routes/index.js";
app.use("/api", router);

if (isProduction) {
  app.use(express.static(STATIC_DIR, {
    index: false,
    etag: true,
    lastModified: true,
    setHeaders(res, filePath) {
      if (filePath.endsWith(".html")) {
        // HTML documents must not be cached so deploys are picked up immediately.
        res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
        res.setHeader("Pragma", "no-cache");
      } else if (/[/\\](assets|fonts|images)[/\\]/.test(filePath)) {
        // Content-hashed JS/CSS bundles, fonts, and local images — safe to
        // cache for one year.  The immutable directive tells browsers they
        // never need to revalidate as long as the entry is fresh.
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      } else {
        // Everything else (robots.txt, sitemap.xml, favicons …) — cache for
        // one hour so changes propagate reasonably quickly.
        res.setHeader("Cache-Control", "public, max-age=3600");
      }
    },
  }));

  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith("/api")) {
      return next();
    }
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    res.setHeader("Pragma", "no-cache");

    if (req.path !== "/") {
      const sanitized = path.normalize(req.path).replace(/^(\.\.[/\\])+/, "");
      const resolved = path.resolve(STATIC_DIR, sanitized.replace(/^\//, ""), "index.html");
      if (resolved.startsWith(STATIC_DIR + path.sep) && fs.existsSync(resolved)) {
        return res.sendFile(resolved);
      }
    }
    res.sendFile(path.join(STATIC_DIR, "index.html"));
  });
}

// ── 404 handler ─────────────────────────────────────────────────────────────
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "NOT_FOUND", message: "Resource not found" });
});

// ── Global error handler ─────────────────────────────────────────────────────
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[API Error]", err.message);
  res.status(500).json({ error: "INTERNAL_ERROR", message: "An unexpected error occurred" });
});

export default app;
