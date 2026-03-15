# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

- **Immaculate Drywall Repair** (`artifacts/immaculate-drywall`) — Contractor marketing website with React + Vite, TailwindCSS, Framer Motion, react-helmet-async. Pages: Home (`/`), About (`/about`), Contact (`/contact`), FAQ (`/faq`), Services (`/services`), Drywall Repair hub (`/drywall-repair`), 5 service sub-pages (`/drywall-hole-repair`, `/ceiling-drywall-repair`, `/drywall-crack-repair`, `/water-damage-drywall-repair`, `/same-day-drywall-repair`), Service Areas hub (`/service-areas`), 11 city landing pages (`/service-areas/:city` — salt-lake-city, west-valley-city, sandy, draper, south-jordan, riverton, herriman, taylorsville, murray, midvale, lehi), Blog (`/blog`) + article pages (`/blog/:slug`). City pages use shared `CityPage.tsx` template driven by `src/data/cityData.ts` with unique localized content per city. Blog system: data-driven registry in `src/data/blogPosts.ts`; article content in `src/content/blog/`; first article: "Cost to Repair Drywall in Utah (2026 Homeowner Guide)" at `/blog/cost-to-repair-drywall-in-utah`. Future articles require only a new content component + one entry in blogPosts.ts. Blog pages include Article + BreadcrumbList JSON-LD schema, `og:type=article`, and `article:published_time` meta. Owner: Ivan Johnson, Phone: (720) 885-2838, Email: immaculate.drywall.llc@gmail.com, Location: Lehi, UT, Service areas: Utah County & Salt Lake County. SEO: SeoHead component (per-page meta tags + canonical URLs via react-helmet-async, configurable `ogType`), LocalBusiness + FAQPage JSON-LD schema, SEO-optimized index.html. Conversion: FAQ accordion (8 Q&As), Areas We Serve (11 cities), sticky mobile call bar, enhanced contact form (city select, repair type, timeline, preferred contact method serialized into description field). Desktop nav: Drywall Repair → /drywall-repair | Gallery | Service Areas (hover dropdown with 11 city links) | About Us | Contact | Get Free Estimate. Footer has "Drywall Repair Service Areas:" text-link strip with all 11 city links + Blog link under Resources. FAQ removed from nav but page still exists at /faq. Google Review URL is a placeholder search link (owner must replace with real Google Business URL).
- **API Server** (`artifacts/api-server`) — Express 5 backend serving `/api/*`. Routes: `GET /api/reviews` (live Google reviews, 24h cache), `POST /api/contact`, gallery/storage routes, and the AI phone receptionist module at `/api/receptionist/*`. In production, serves the frontend SPA static files from `artifacts/immaculate-drywall/dist/public/` with pre-rendered HTML fallback: for each route, a route-specific `index.html` with correct `<title>`, `<meta description>`, canonical URL, and OG tags is served if available, otherwise falls back to root SPA `index.html`. Uses Brotli/gzip compression middleware (`compression` package) for all responses.

## Google Reviews Integration Setup

`GET /api/reviews` fetches live reviews from the Google Business listing via the Places API (New). Two Replit secrets are required:

| Secret | Description |
|---|---|
| `GOOGLE_PLACES_API_KEY` | Google Cloud API key with **Places API (New)** enabled. Set to **No application restrictions** (server-side only; never sent to browser). |
| `GOOGLE_PLACE_ID` | The verified Place ID for the business. Current value: `ChIJY1lEhr2Qs6kRNJNdvzVF1wI` ("Immaculate Contracting", Lehi UT). |

To find the Place ID: go to [Google Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder) and search for the business.

If either secret is missing, the reviews endpoint returns `{ source: "none" }` and the frontend falls back to the hardcoded placeholder reviews — no crash.

The "Leave Us a Review" CTA in `Home.tsx` links directly to `https://search.google.com/local/writereview?placeid=ChIJY1lEhr2Qs6kRNJNdvzVF1wI`. Update this if the Place ID changes.

## Google Places Address Autocomplete

The contact form on `/contact` includes Google Places address autocomplete on the Property Address field. When a user starts typing, Google suggests real street addresses; selecting one auto-fills the address field and sets the city dropdown.

| Secret | Description |
|---|---|
| `VITE_GOOGLE_MAPS_API_KEY` | Google Cloud API key with **Maps JavaScript API** + **Places API** enabled. Restrict by HTTP referrer to `https://immaculatedrywallrepair.com/*`. This key is exposed to the browser — use referrer restrictions, not IP restrictions. |

**Setup in Google Cloud Console:**
1. Go to APIs & Services → Credentials
2. Create a new API key (or use an existing one)
3. Enable **Maps JavaScript API** and **Places API** on the project
4. Add HTTP referrer restriction: `https://immaculatedrywallrepair.com/*`
5. (Optional for dev) Add `https://*.replit.dev/*` as an additional referrer, or use a separate dev-only key
6. Store the key as `VITE_GOOGLE_MAPS_API_KEY` in Replit Secrets

If the secret is missing, the address field falls back to a plain text input with no errors.

The CSP (Content Security Policy) in `artifacts/api-server/src/app.ts` allows `https://maps.googleapis.com` and `https://maps.gstatic.com` in `scriptSrc` and `connectSrc` for this feature.

## Security Architecture

### API Server
- **Helmet.js** — Sets CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy
- **CORS** — Restricted to same origin in production (REPLIT_DOMAINS); open in development
- **Global rate limiter** — 100 req / 15 min / IP across all `/api` routes
- **Contact rate limiter** — 5 req / 15 min / IP on `POST /api/contact`
- **Admin auth** — `POST /api/admin/auth` validates password against `ADMIN_SECRET` env var, returns HMAC-signed token (8h TTL). All gallery write/delete/hero routes require `Authorization: Bearer <token>` via `requireAdminToken` middleware. Login endpoint rate-limited to 5 attempts / 15 min / IP.
- **Gallery admin rate limiter** — 10 req / 15 min / IP on `POST /api/gallery`, `DELETE /api/gallery/:id`, `POST /api/gallery/:id/hero`
- **API Key auth** — `X-Api-Key` header validated via `API_KEY` env var for contact form submissions
- **Zod validation** — All contact and gallery inputs validated server-side with field-level error reporting. Gallery fields: title (max 150), location (max 100), damage/repair/completionTime (max 500).
- **Magic byte validation** — Gallery image uploads verified by checking file magic bytes (JPEG/PNG/WebP/GIF signatures), not just MIME type
- **Path traversal protection** — Storage route normalizes paths and rejects `..` segments before GCS lookup
- **Honeypot spam filter** — Hidden `website` field on contact form; if filled (by bots), returns fake 200 success without DB write
- **Verbose log suppression** — Google Reviews API errors log HTTP status only, not full response body
- **Request size limit** — JSON body capped at 50 KB

### Database
- `contacts` table — stores name, phone, email, description, IP address, timestamp
- `gallery_photos` table — stores before/after image pairs with title, location, hero flag, sort order
- `phone_leads` table — AI receptionist leads: lead_id (uuid PK), caller info, service classification, timeline, contact method, call transcript, call summary, call_status (qualified/partial/spam/human_requested/abandoned), spam_flag, retell_call_id
- IP address logged for abuse tracking

### Object Storage
- App Storage bucket provisioned for gallery images
- Images processed server-side: multer (memory, 15MB limit) → sharp (resize max 1400px, WebP 85%) → GCS upload
- Served via proxy route `GET /api/storage/objects/...` streaming from GCS with proper Content-Type and cache headers
- Env vars: `DEFAULT_OBJECT_STORAGE_BUCKET_ID`, `PUBLIC_OBJECT_SEARCH_PATHS`, `PRIVATE_OBJECT_DIR`

### FormanAI CRM Integration
- **FORMANAI_WEBHOOK_URL** — HTTPS POST endpoint on FormanAI that receives lead data
- **FORMANAI_WEBHOOK_SECRET** — Bearer token sent as `Authorization` header for authentication
- Integration is server-side only; secrets never reach the browser
- If either env var is missing, CRM step is skipped with a `[FormanAI]` warning log — form works normally
- Timeout: 5 seconds; idempotency key: DB submission ID sent as `X-Idempotency-Key` header
- CRM failure is logged but never surfaces to end users or blocks the form response
- Payload includes: source, leadType, submissionId, submittedAt, contact (name/phone/email/address/city), project (type/description/timeline), meta (contactMethod/referralSource), notes

### AI Phone Receptionist (Claire)
- **Module location**: `artifacts/api-server/src/receptionist/` — all routes mounted at `/api/receptionist/*`
- **Retell webhook**: `POST /api/receptionist/webhooks/retell/call-ended` — receives Retell call-ended payloads, validates HMAC-SHA256 signature via `RETELL_API_KEY`, extracts and normalizes lead fields, saves to DB
- **Webhook signature validation**: `x-retell-signature` header validated against `RETELL_API_KEY` using HMAC-SHA256 with timing-safe comparison
- **Leads API**: `POST /api/receptionist/leads` (manual create for testing), `GET /api/receptionist/leads` (list, optional `?status=` filter), `GET /api/receptionist/leads/:id` (single lead)
- **Admin page**: `GET /api/receptionist/admin/leads` — server-rendered HTML table with status badges and stats
- **Prompt endpoint**: `GET /api/receptionist/prompt` — returns Claire's full system prompt (copy into Retell dashboard)
- **Service classifier**: Maps caller descriptions to 10 normalized service slugs using keyword scoring in `utils/serviceClassifier.ts`
- **Lead validation**: Required fields checked; partial leads saved with `callStatus: "partial"`, never discarded
- **Database**: `phone_leads` table in shared PostgreSQL via `lib/db/src/schema/phone-leads.ts`
- **Env var**: `RETELL_API_KEY` (required for webhook validation; if missing, webhooks return 500)
- **Config**: `config/agent.ts` — business name, bot name, service categories, timeline options, contact methods
- **Prompt**: `prompts/claire.ts` — complete Claire system prompt for Retell AI (greeting, 10-step call flow, behavior rules, service matching, closing)
- **Future extensions**: CRM push, SMS/email notifications, calendar booking — architecture supports all without major rewrites

### Frontend
- Admin page (`/admin`) requires password login; token stored in `sessionStorage` (cleared on tab close)
- Sends `Authorization: Bearer <token>` header with every gallery admin mutation
- Sends `X-Api-Key` header with every contact form submission
- Handles 429 (rate limit) and 401 (unauthorized) distinctly with user-friendly messages; 401 on admin routes auto-redirects to login
- Client-side Zod validation as first line of defense before API call
- Hidden honeypot field in contact form (invisible to real users, traps bots)

## Deployment

- **Target**: Autoscale (stateless, scales with traffic)
- **Build**: `pnpm install --frozen-lockfile && pnpm run build` (builds all packages: typecheck → esbuild API server → Vite frontend)
- **Run**: `node artifacts/api-server/dist/index.cjs` (single process serves API + frontend)
- **Static files**: In production (`NODE_ENV=production`), the API server serves the Vite build output from `artifacts/immaculate-drywall/dist/public/` via `express.static` with 1-year immutable cache headers. Non-API routes fall through to `index.html` (with `Cache-Control: no-cache`) for SPA client-side routing.
- **Fonts**: Inter + Montserrat are self-hosted as WOFF2 in `public/fonts/` (latin + latin-ext subsets). No external Google Fonts CDN dependency.
- **Vite chunks**: `manualChunks` splits vendor-react (React/ReactDOM/wouter), vendor-motion (framer-motion), and vendor-ui (Radix UI) into separate cacheable chunks.
- **Gallery storage cache**: Object storage proxy serves images with `max-age=31536000, immutable` since UUID-based paths never change.
- **Path resolution**: Uses `process.cwd()` (workspace root) to locate the frontend build directory, compatible with esbuild CJS bundling.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Gallery routes: `POST /api/gallery` (upload, auth), `GET /api/gallery[?hero=true]` (list, public), `POST /api/gallery/:id/hero` (auth), `DELETE /api/gallery/:id` (auth)
- Storage route: `GET /api/storage/objects/{*path}` — proxy-serves objects from GCS
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.
