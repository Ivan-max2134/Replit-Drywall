import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist", "public");
const BASE = "https://immaculatedrywallrepair.com";

const citySlugs = [
  "salt-lake-city", "west-valley-city", "sandy", "draper", "south-jordan",
  "riverton", "herriman", "taylorsville", "murray", "midvale", "lehi",
  "west-jordan", "cottonwood-heights", "holladay", "millcreek", "bluffdale",
  "magna", "kearns", "american-fork", "pleasant-grove", "lindon", "orem",
  "provo", "saratoga-springs", "eagle-mountain", "highland", "alpine",
  "cedar-hills", "vineyard", "spanish-fork", "springville", "mapleton",
];

const cityNames = {
  "salt-lake-city": "Salt Lake City", "west-valley-city": "West Valley City",
  "sandy": "Sandy", "draper": "Draper", "south-jordan": "South Jordan",
  "riverton": "Riverton", "herriman": "Herriman", "taylorsville": "Taylorsville",
  "murray": "Murray", "midvale": "Midvale", "lehi": "Lehi",
  "west-jordan": "West Jordan", "cottonwood-heights": "Cottonwood Heights",
  "holladay": "Holladay", "millcreek": "Millcreek", "bluffdale": "Bluffdale",
  "magna": "Magna", "kearns": "Kearns", "american-fork": "American Fork",
  "pleasant-grove": "Pleasant Grove", "lindon": "Lindon", "orem": "Orem",
  "provo": "Provo", "saratoga-springs": "Saratoga Springs",
  "eagle-mountain": "Eagle Mountain", "highland": "Highland", "alpine": "Alpine",
  "cedar-hills": "Cedar Hills", "vineyard": "Vineyard",
  "spanish-fork": "Spanish Fork", "springville": "Springville", "mapleton": "Mapleton",
};

const routes = {
  "/": {
    title: "Drywall Repair in Utah County & Salt Lake City | Immaculate Drywall",
    description: "Professional drywall repair in Salt Lake City and surrounding areas. Hole repair, ceiling repair, water damage repair, and same-day drywall service.",
    h1: "Professional Drywall Repair in Utah County & Salt Lake City",
  },
  "/services": {
    title: "Drywall Repair Services in Utah County & SLC | Immaculate Drywall",
    description: "Professional drywall repair services in Utah County & Salt Lake County. Hole repair, ceiling repair, water damage repair, texture matching, interior painting, and patch repair. Free estimates — call (720) 885-2838.",
    h1: "Our Drywall Repair Services",
  },
  "/drywall-repair": {
    title: "Drywall Repair Utah | Professional Wall & Ceiling Repair Experts",
    description: "Expert drywall repair including holes, cracks, ceilings, and water damage. Fast, professional drywall repair with seamless texture matching.",
    h1: "Professional Drywall Repair in Utah",
  },
  "/drywall-hole-repair": {
    title: "Drywall Hole Repair Utah | Professional Patching & Texture Match",
    description: "Professional drywall hole repair for small and large wall damage. Seamless patching and texture matching that restores your walls perfectly.",
    h1: "Drywall Hole Repair in Utah",
  },
  "/ceiling-drywall-repair": {
    title: "Ceiling Drywall Repair Utah | Fix Cracks, Holes & Water Damage",
    description: "Expert ceiling drywall repair for cracks, holes, and water damage. Professional repairs that blend perfectly with your ceiling texture.",
    h1: "Ceiling Drywall Repair in Utah",
  },
  "/drywall-crack-repair": {
    title: "Drywall Crack Repair in Utah | Settling & Stress Crack Experts",
    description: "Professional drywall crack repair for settling cracks, stress cracks, and damaged walls. Clean repairs that restore your wall's appearance.",
    h1: "Drywall Crack Repair in Utah",
  },
  "/water-damage-drywall-repair": {
    title: "Water Damage Drywall Repair Utah | Leak & Moisture Restoration",
    description: "Repair water damaged drywall after leaks or flooding. Remove damaged drywall and restore walls and ceilings with professional repairs.",
    h1: "Water Damage Drywall Repair in Utah",
  },
  "/same-day-drywall-repair": {
    title: "Same-Day Drywall Repair Utah | One-Visit Service, Lehi Based",
    description: "Need drywall repair today? Fast same-day drywall repair services for holes, cracks, and damaged walls.",
    h1: "Same-Day Drywall Repair in Utah",
  },
  "/drywall-repair-cost": {
    title: "Drywall Repair Cost Guide Utah | Pricing | Immaculate Drywall",
    description: "How much does drywall repair cost? See our pricing guide for small, medium, and large repairs. $100 minimum service call. Free estimates for all drywall repair projects in Utah.",
    h1: "Drywall Repair Cost Guide — Utah",
  },
  "/gallery": {
    title: "Drywall Repair Gallery | Before & After Photos | Utah Projects",
    description: "Before and after drywall repair photos from real projects in Utah County and Salt Lake County. See hole repairs, ceiling repairs, crack repairs, and texture matching examples.",
    h1: "Drywall Repair Before & After Gallery",
  },
  "/contact": {
    title: "Free Drywall Repair Estimate | Utah County & Salt Lake County",
    description: "Request a free drywall repair estimate in Utah County and Salt Lake County. Same-day service available. Call (720) 885-2838 or fill out our quick quote form.",
    h1: "Get a Free Drywall Repair Estimate",
  },
  "/about": {
    title: "About Immaculate Drywall Repair | 3rd Generation Craftsman, Lehi UT",
    description: "Meet Ivan Johnson, owner of Immaculate Drywall Repair. 3rd generation drywaller with 10+ years experience based in Lehi, Utah. Licensed & insured.",
    h1: "About Immaculate Drywall Repair",
  },
  "/faq": {
    title: "FAQ | Common Drywall Repair Questions | Immaculate Drywall Repair",
    description: "Answers to frequently asked questions about drywall repair in Utah. Learn about pricing, same-day service, texture matching, and more.",
    h1: "Frequently Asked Questions",
  },
  "/service-areas": {
    title: "Drywall Repair Service Areas in Utah | Immaculate Drywall Repair",
    description: "Immaculate Drywall Repair serves homeowners across Utah County and Salt Lake County. Drywall repair in Salt Lake City, Sandy, Draper, South Jordan, Lehi, and more.",
    h1: "Drywall Repair Service Areas in Utah",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Immaculate Drywall Repair – Lehi, Utah County",
    description: "Privacy policy for Immaculate Drywall Repair. Learn how we collect, use, and protect your personal information.",
    h1: "Privacy Policy",
  },
  "/terms-of-service": {
    title: "Terms of Service | Immaculate Drywall Repair – Lehi, Utah County",
    description: "Terms of service for the Immaculate Drywall Repair website. Review acceptable use, disclaimers, and limitations of liability.",
    h1: "Terms of Service",
  },
  "/accessibility": {
    title: "Accessibility Statement | Immaculate Drywall Repair – Lehi, UT",
    description: "Accessibility commitment for the Immaculate Drywall Repair website. Learn about our efforts to provide an accessible experience for all users.",
    h1: "Accessibility Statement",
  },
  "/service-repair-disclaimer": {
    title: "Service & Repair Disclaimer | Immaculate Drywall Repair – Utah",
    description: "Service and repair disclaimer for Immaculate Drywall Repair. Learn about our estimate policies, texture and paint matching limitations, and workmanship warranty.",
    h1: "Service & Repair Disclaimer",
  },
  "/what-to-expect": {
    title: "What to Expect During Your Drywall Repair | Immaculate Drywall Repair",
    description: "Learn what happens during a professional drywall repair. Understand the process, timelines, texture matching, and our 3-month workmanship warranty.",
    h1: "What to Expect During Your Drywall Repair",
  },
  "/drywall-texture-matching": {
    title: "Drywall Texture Matching Utah | Knockdown, Orange Peel & Smooth",
    description: "Professional drywall texture matching in Utah County and Salt Lake County. We match knockdown, orange peel, smooth, skip trowel, and any other wall texture perfectly.",
    h1: "Drywall Texture Matching in Utah",
  },
  "/drywall-repair-lehi": {
    title: "Drywall Repair in Lehi, Utah | Same-Day Service | Immaculate Drywall Repair",
    description: "Professional drywall repair in Lehi, Utah. Same-day service, texture matching, and paint included. Licensed and insured. Call (720) 885-2838.",
    h1: "Drywall Repair in Lehi, Utah",
  },
  "/drywall-repair-salt-lake-city": {
    title: "Drywall Repair in Salt Lake City | Same-Day | Immaculate Drywall Repair",
    description: "Professional drywall repair in Salt Lake City, Utah. Same-day service, texture matching, and paint included. Free estimates. Call (720) 885-2838.",
    h1: "Drywall Repair in Salt Lake City",
  },
  "/drywall-repair-utah-county": {
    title: "Drywall Repair in Utah County | Same-Day | Immaculate Drywall Repair",
    description: "Professional drywall repair across Utah County. Same-day service, texture matching, and painting included. Licensed and insured. Call (720) 885-2838.",
    h1: "Drywall Repair in Utah County",
  },
  "/blog": {
    title: "Drywall Repair Articles & Guides | Immaculate Drywall Repair",
    description: "Expert drywall repair guides, cost breakdowns, and homeowner tips from Immaculate Drywall Repair. Serving Utah County and Salt Lake County.",
    h1: "Drywall Repair Blog",
  },
  "/blog/cost-to-repair-drywall-in-utah": {
    title: "Cost to Repair Drywall in Utah | 2026 Homeowner Guide",
    description: "Learn how much drywall repair costs in Utah, what affects pricing, and when to repair holes, cracks, ceilings, or water-damaged drywall.",
    h1: "Cost to Repair Drywall in Utah (2026 Homeowner Guide)",
  },
  "/cookie-policy": {
    title: "Cookie Policy | Immaculate Drywall Repair – Lehi, Utah County",
    description: "Learn about the cookies used on the Immaculate Drywall Repair website, how to manage your preferences, and your choices regarding cookie usage.",
    h1: "Cookie Policy",
  },
  "/privacy-request": {
    title: "Privacy Data Request | Immaculate Drywall Repair – Lehi, Utah",
    description: "Submit a privacy request to access, correct, or delete your personal data held by Immaculate Drywall Repair.",
    h1: "Privacy Data Request",
  },
};

for (const slug of citySlugs) {
  const name = cityNames[slug] || slug;
  routes[`/service-areas/${slug}`] = {
    title: `Drywall Repair in ${name} | Same-Day Wall Repair`,
    description: `Professional drywall repair in ${name}, Utah. Same-day service, texture matching, and paint included. Free estimates — call (720) 885-2838.`,
    h1: `Drywall Repair in ${name}, Utah`,
  };
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function buildHeadTags(route, data) {
  const canonical = `${BASE}${route === "/" ? "/" : route}`;
  const ogImage = `${BASE}/opengraph.jpg`;

  return [
    `<title>${escapeHtml(data.title)}</title>`,
    `<meta name="description" content="${escapeHtml(data.description)}" />`,
    `<meta property="og:title" content="${escapeHtml(data.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(data.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(data.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(data.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  ].join("\n    ");
}

function buildPrerenderedContent(route, data) {
  const cityLinks = Object.entries(cityNames).slice(0, 12).map(
    ([slug, name]) => `<a href="/service-areas/${slug}">${escapeHtml(name)}</a>`
  ).join(" | ");

  const serviceLinks = [
    { href: "/drywall-repair", text: "Drywall Repair" },
    { href: "/drywall-hole-repair", text: "Hole Repair" },
    { href: "/ceiling-drywall-repair", text: "Ceiling Repair" },
    { href: "/drywall-crack-repair", text: "Crack Repair" },
    { href: "/water-damage-drywall-repair", text: "Water Damage Repair" },
    { href: "/same-day-drywall-repair", text: "Same-Day Repair" },
    { href: "/drywall-texture-matching", text: "Texture Matching" },
    { href: "/drywall-repair-cost", text: "Repair Cost Guide" },
  ].map(l => `<a href="${l.href}">${l.text}</a>`).join(" | ");

  return `<div style="max-width:960px;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <header>
    <a href="/" style="font-weight:800;font-size:1.5rem;text-decoration:none;color:#0B203C">IMMACULATE</a>
    <span style="display:block;font-size:0.75rem;font-weight:700;color:#1D6ED7;letter-spacing:0.2em;text-transform:uppercase">Drywall Repair</span>
    <nav style="margin-top:1rem;font-size:0.875rem">
      <a href="/drywall-repair">Drywall Repair</a> |
      <a href="/gallery">Gallery</a> |
      <a href="/service-areas">Service Areas</a> |
      <a href="/about">About Us</a> |
      <a href="/contact">Contact</a>
    </nav>
  </header>
  <main style="margin-top:2rem">
    <h1 style="font-size:2rem;font-weight:800;color:#0B203C">${escapeHtml(data.h1)}</h1>
    <p style="font-size:1.125rem;color:#555;margin-top:1rem">${escapeHtml(data.description)}</p>
    <p style="margin-top:1.5rem">
      <strong>Call for a free estimate:</strong>
      <a href="tel:+17208852838" style="color:#1D6ED7;font-weight:700">(720) 885-2838</a>
    </p>
    <p style="margin-top:0.5rem">
      <a href="/contact" style="color:#1D6ED7;font-weight:700">Request a Free Estimate Online →</a>
    </p>
    <section style="margin-top:2rem">
      <h2 style="font-size:1.25rem;font-weight:700;color:#0B203C">Our Services</h2>
      <p style="font-size:0.875rem;margin-top:0.5rem">${serviceLinks}</p>
    </section>
    <section style="margin-top:1.5rem">
      <h2 style="font-size:1.25rem;font-weight:700;color:#0B203C">Service Areas</h2>
      <p style="font-size:0.875rem;margin-top:0.5rem">${cityLinks} | <a href="/service-areas">View All →</a></p>
    </section>
  </main>
  <footer style="margin-top:3rem;padding-top:1.5rem;border-top:1px solid #ddd;font-size:0.75rem;color:#666">
    <p>Immaculate Drywall Repair — Professional drywall repair in Utah County and Salt Lake County.</p>
    <p>Based in Lehi, Utah. Licensed &amp; Insured. <a href="tel:+17208852838">(720) 885-2838</a></p>
    <p style="margin-top:0.5rem">© ${new Date().getFullYear()} Immaculate Drywall LLC. All rights reserved.</p>
  </footer>
</div>`;
}

async function prerender() {
  const template = fs.readFileSync(path.join(DIST, "index.html"), "utf-8");
  const allRoutes = Object.keys(routes);
  let succeeded = 0;

  for (const route of allRoutes) {
    const data = routes[route];

    let page = template;

    page = page.replace(
      /<title>[^<]*<\/title>/,
      `<title>${escapeHtml(data.title)}</title>`
    );

    page = page.replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${escapeHtml(data.description)}" />`
    );

    const ogTitleTag = `<meta property="og:title" content="${escapeHtml(data.title)}" />`;
    page = page.replace(
      /<meta property="og:title" content="[^"]*" \/>/,
      ogTitleTag
    );

    const ogDescTag = `<meta property="og:description" content="${escapeHtml(data.description)}" />`;
    page = page.replace(
      /<meta property="og:description" content="[^"]*" \/>/,
      ogDescTag
    );

    const ogUrlTag = `<meta property="og:url" content="${BASE}${route === "/" ? "/" : route}" />`;
    const twitterTitleTag = `<meta name="twitter:title" content="${escapeHtml(data.title)}" />`;
    const twitterDescTag = `<meta name="twitter:description" content="${escapeHtml(data.description)}" />`;
    const canonicalTag = `<link rel="canonical" href="${BASE}${route === "/" ? "/" : route}" />`;

    page = page.replace(
      /<meta name="twitter:title" content="[^"]*" \/>/,
      twitterTitleTag
    );
    page = page.replace(
      /<meta name="twitter:description" content="[^"]*" \/>/,
      twitterDescTag
    );

    page = page.replace(
      "</head>",
      `    ${ogUrlTag}\n    ${canonicalTag}\n  </head>`
    );

    const prerenderedContent = buildPrerenderedContent(route, data);
    page = page.replace(
      '<div id="root"></div>',
      `<div id="root">${prerenderedContent}</div>`
    );

    const filePath = route === "/"
      ? path.join(DIST, "index.html")
      : path.join(DIST, route, "index.html");

    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, page, "utf-8");
    succeeded++;
  }

  console.log(`Pre-rendered ${succeeded}/${allRoutes.length} routes`);
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
