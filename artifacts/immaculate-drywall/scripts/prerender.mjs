import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST_PUBLIC = path.join(ROOT, "dist", "public");
const DIST_SSR = path.join(ROOT, "dist", "ssr");

const citySlugs = [
  "salt-lake-city", "west-valley-city", "sandy", "draper", "south-jordan",
  "riverton", "herriman", "taylorsville", "murray", "midvale", "lehi",
  "west-jordan", "cottonwood-heights", "holladay", "millcreek", "bluffdale",
  "magna", "kearns", "american-fork", "pleasant-grove", "lindon", "orem",
  "provo", "saratoga-springs", "eagle-mountain", "highland", "alpine",
  "cedar-hills", "vineyard", "spanish-fork", "springville", "mapleton",
];

const routes = [
  "/",
  "/services",
  "/drywall-repair",
  "/drywall-hole-repair",
  "/ceiling-drywall-repair",
  "/drywall-crack-repair",
  "/water-damage-drywall-repair",
  "/same-day-drywall-repair",
  "/drywall-repair-cost",
  "/gallery",
  "/contact",
  "/about",
  "/faq",
  "/service-areas",
  "/privacy-policy",
  "/terms-of-service",
  "/accessibility",
  "/service-repair-disclaimer",
  "/what-to-expect",
  "/drywall-texture-matching",
  "/drywall-repair-lehi",
  "/drywall-repair-salt-lake-city",
  "/drywall-repair-utah-county",
  "/blog",
  "/blog/cost-to-repair-drywall-in-utah",
  "/cookie-policy",
  "/privacy-request",
  ...citySlugs.map((slug) => `/service-areas/${slug}`),
];

const HEAD_TAG_RE = /^(<title>[^<]*<\/title>|<meta\s[^>]*\/>|<link\s[^>]*\/>|<script\s[^<]*<\/script>)/;

function extractHeadTags(html) {
  const headTags = [];
  let remaining = html;

  while (true) {
    const match = remaining.match(HEAD_TAG_RE);
    if (!match) break;
    headTags.push(match[0]);
    remaining = remaining.slice(match[0].length);
  }

  return { headTags, bodyHtml: remaining };
}

async function prerender() {
  const require = createRequire(import.meta.url);
  const { render } = require(path.join(DIST_SSR, "entry-ssr.js"));
  const template = fs.readFileSync(path.join(DIST_PUBLIC, "index.html"), "utf-8");
  let succeeded = 0;
  let failed = 0;

  for (const route of routes) {
    try {
      const { html: appHtml } = render(route);
      const { headTags, bodyHtml } = extractHeadTags(appHtml);

      let page = template;

      if (headTags.length > 0) {
        const existingTitle = page.match(/<title>[^<]*<\/title>/)?.[0];
        const existingDesc = page.match(/<meta name="description"[^/]*\/>/)?.[0];

        if (existingTitle) {
          page = page.replace(existingTitle, "");
        }
        if (existingDesc) {
          page = page.replace(existingDesc, "");
        }

        page = page.replace(
          "</head>",
          `    ${headTags.join("\n    ")}\n  </head>`
        );
      }

      page = page.replace(
        '<div id="root"></div>',
        `<div id="root">${bodyHtml}</div>`
      );

      const filePath = route === "/"
        ? path.join(DIST_PUBLIC, "index.html")
        : path.join(DIST_PUBLIC, route, "index.html");

      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, page, "utf-8");
      succeeded++;
    } catch (err) {
      console.error(`Failed to pre-render ${route}:`, err.message);
      failed++;
    }
  }

  console.log(`Pre-rendered ${succeeded}/${routes.length} routes${failed ? ` (${failed} failed)` : ""}`);

  if (failed > 0) {
    process.exit(1);
  }
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
