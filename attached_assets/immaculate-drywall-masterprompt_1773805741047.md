# MASTERPROMPT: Immaculate Drywall Repair Website

## Complete Blueprint for Implementation Into Existing Site

This document is a comprehensive specification for expanding and enhancing the Immaculate Drywall Repair website at **immaculatedrywallrepair.com**. It covers content architecture, SEO infrastructure, routing, data layers, service pages, location pages, and all supporting systems.

> **CRITICAL BRANDING RULE:** This prompt is being implemented into an EXISTING website. You must NOT change anything the customer visually sees — this includes the color scheme, fonts, logo, header layout, footer layout, hero section design, existing page layouts, animations, or any other design element currently live on the site. Your job is to implement the content architecture, SEO infrastructure, new pages, and data layer described here INTO the existing design. At the end of implementation, produce a **Branding Conflict Report** listing every item in this prompt that you could not implement because it conflicted with the existing site's branding or layout.

---

## 1. TECH STACK

### Frontend
- **Framework:** React 18 with TypeScript (existing — do not change)
- **Routing:** Match existing router implementation
- **State Management:** TanStack React Query v5 (object-form queries only)
- **UI Components:** Match existing component library
- **Styling:** Match existing Tailwind CSS configuration — do NOT alter CSS variables or color tokens
- **Build Tool:** Vite (existing)
- **Icons:** Lucide React (match existing usage)
- **Forms:** React Hook Form + Zod validation + @hookform/resolvers

### Backend
- **Framework:** Match existing Express setup
- **API Pattern:** RESTful endpoints
- **Storage:** Match existing storage interface
- **Schema:** Match existing Drizzle ORM / Zod setup

> **Note:** Do not modify any existing configuration files (vite.config, tailwind.config, drizzle.config) unless absolutely required to support new pages. Flag any required changes in the Branding Conflict Report.

---

## 2. PROJECT STRUCTURE

New files to add alongside existing structure:

```
client/
  src/
    lib/
      data.ts                  # All services, locations, categories, sub-services
      sub-service-content.ts   # Detailed sub-service page content
      location-content.ts      # Unique content for each of 25 location pages
      blog-data.ts             # Existing blog posts — do not alter
    pages/
      ServicePage.tsx          # Dynamic service category pages (new)
      SubServicePage.tsx       # Individual sub-service detail pages (new)
      LocationPage.tsx         # 25 location-specific pages (new)
      Locations.tsx            # Location directory/index (new or expand existing)
    components/
      SEO.tsx                  # Dynamic meta tags, JSON-LD, canonical URLs (new)
      InstallationProcess.tsx  # 5-step process section (new, match existing style)
      SubServicesGrid.tsx      # Grid of sub-services for each service page (new)
```

---

## 3. ROUTING

Add the following routes to the existing router without removing any existing routes:

| Route Path | Component | Description |
|---|---|---|
| `/services/:slug` | ServicePage | Service category pages |
| `/services/:parentSlug/:subSlug` | SubServicePage | Sub-service detail pages |
| `/locations` | Locations | Directory of all 25 service areas (expand existing) |
| `/locations/:slug` | LocationPage | Individual location pages (expand existing) |

Existing routes to keep as-is:
- `/` — Home
- `/about` — About
- `/drywall-repair` — Main service page (keep, also hook into new ServicePage system)
- `/gallery` — Gallery
- `/contact` — Contact
- `/blog` — Blog
- `/blog/:slug` — Blog post
- `/what-to-expect` — What to Expect
- `/faq` — FAQ
- `/service-repair-disclaimer` — Disclaimer
- `/privacy-policy` — Privacy Policy
- `/terms-of-service` — Terms
- `/accessibility` — Accessibility
- `/privacy-request` — Privacy Request
- `/service-areas` — Service Areas (expand with new location pages)
- `/service-areas/:slug` — Individual service area pages (migrate to `/locations/:slug` or alias both)

---

## 4. DESIGN SYSTEM

> **DO NOT IMPLEMENT THIS SECTION.** The existing site's design system is already established and must not be changed. Do not alter any CSS variables, color tokens, border radius, shadow values, font families, or animation styles. Flag this entire section in the Branding Conflict Report and note that the existing design system remains in place.

For reference only — the existing site uses:
- Clean white/light background with dark text
- "IMMACULATE" wordmark in bold, "Drywall Repair" below in lighter weight
- Trust badges: Licensed & Insured · Same Day Completion · Clean Job Sites · Honest Pricing
- Before/After image slider hero
- Existing font and color system — do not touch

---

## 5. COMPANY INFORMATION

```typescript
const companyInfo = {
  name: "Immaculate Drywall Repair",
  legalName: "Immaculate Drywall LLC",
  tagline: "Flawless Walls. Done Right.",
  description: "Utah County and Salt Lake County's trusted experts in professional drywall repair, texture matching, and interior painting. From small holes to full room repairs, we deliver meticulous craftsmanship with same-day completion available on most projects.",
  phone: "(720) 885-2838",
  phoneTel: "+17208852838",
  email: "immaculate.drywall.llc@gmail.com",
  address: "3498 W Oak Crest Dr, Lehi, Utah",
  city: "Lehi",
  state: "Utah",
  zip: "84043",
  hours: "Mon–Sat: 8am–8pm",
  domain: "https://immaculatedrywallrepair.com",
  smsLink: "sms:+17208852838"
};
```

---

## 6. BRAND STORY (About Page)

Expand the existing About page with the following content. Match the existing page layout — do not redesign.

### Core Narrative
- Ivan Johnson began learning the drywall trade at approximately 13 years old under his father — who learned from his father before him. Immaculate Drywall Repair is a third-generation drywall operation rooted in a family tradition of craftsmanship.
- Central identity: **"Every repair done as if it's in our own home"** — precision, cleanliness, and pride in the finished product
- **10+ years of professional experience**

### Timeline / Milestones
- **Early years:** First drywall work at ~13 years old alongside his father
- **Family tradition:** Third-generation drywaller — grandfather and father both worked the trade
- **Professional expansion:** Established Immaculate Drywall LLC, serving Utah County and Salt Lake County
- **Growth:** Surpassed 1,000 completed projects across residential and commercial properties
- **Today:** Serving 25 cities across two counties with same-day repair capability

### Company Values (6)
1. **Precision** — Every patch, every texture match, every paint line done exactly right
2. **Craftsmanship** — A trade passed down through generations — we treat it that way
3. **Integrity** — Honest pricing, realistic timelines, no shortcuts
4. **Cleanliness** — We protect your home and leave no mess behind
5. **Reliability** — Same-day completion available, show up when we say we will
6. **Family** — A family trade serving Utah families and homeowners

### Stats Display
- **1,000+** Projects Completed
- **10+** Years Experience
- **31** 5-Star Reviews
- **25** Cities Served

---

## 7. SERVICES (11 Total)

### 7.1 Service Categories (4)

| Category | Slug | Description |
|---|---|---|
| **Drywall Repair** | `drywall-repair` | Expert repair of holes, cracks, water damage, and all drywall damage — invisible results on every job. |
| **Texture & Finishing** | `texture-finishing` | Seamless texture matching and professional finishing to make repairs completely disappear. |
| **Installation** | `drywall-installation` | New drywall installation, ceiling work, and full replacement for renovations and new builds. |
| **Painting** | `painting` | Interior painting and paint touch-up to complete your repair from start to finish in one visit. |

### 7.2 Main Services

#### Drywall Repair
| Slug | Title |
|---|---|
| `hole-repair` | Hole Repair |
| `crack-repair` | Crack Repair |
| `water-damage-repair` | Water Damage Repair |
| `drywall-patching` | Drywall Patching |

#### Texture & Finishing
| Slug | Title |
|---|---|
| `texture-matching` | Texture Matching |
| `smooth-wall-finish` | Smooth Wall Finish |
| `popcorn-ceiling-removal` | Popcorn Ceiling Removal |
| `skim-coating` | Skim Coating |

#### Installation
| Slug | Title |
|---|---|
| `new-drywall-installation` | New Drywall Installation |
| `ceiling-drywall` | Ceiling Drywall |
| `drywall-replacement` | Drywall Replacement |

#### Painting
| Slug | Title |
|---|---|
| `interior-painting` | Interior Painting |
| `paint-touch-up` | Paint Touch-Up |

### 7.3 Sub-Services

Each main service has sub-services displayed via `SubServicesGrid`. Each sub-service has its own dedicated page at `/services/{parentSlug}/{subSlug}` with: full description, step-by-step process, benefits list, features list, FAQ section, breadcrumbs, related services, and links to all 25 location pages.

#### Hole Repair Sub-Services (4)
| Slug | Title |
|---|---|
| `small-hole-repair` | Small Hole Repair |
| `large-hole-repair` | Large Hole Repair |
| `doorknob-hole-repair` | Doorknob Hole Repair |
| `nail-pop-repair` | Nail Pop & Screw Repair |

#### Crack Repair Sub-Services (4)
| Slug | Title |
|---|---|
| `hairline-crack-repair` | Hairline Crack Repair |
| `stress-crack-repair` | Stress Crack Repair |
| `ceiling-crack-repair` | Ceiling Crack Repair |
| `corner-crack-repair` | Corner & Seam Crack Repair |

#### Water Damage Repair Sub-Services (4)
| Slug | Title |
|---|---|
| `water-stain-repair` | Water Stain Repair |
| `flood-cut-repair` | Flood Cut Repair |
| `ceiling-water-damage` | Ceiling Water Damage |
| `mold-damaged-drywall` | Mold-Damaged Drywall Removal |

#### Texture Matching Sub-Services (4)
| Slug | Title |
|---|---|
| `knockdown-texture` | Knockdown Texture |
| `orange-peel-texture` | Orange Peel Texture |
| `skip-trowel-texture` | Skip Trowel Texture |
| `smooth-texture-match` | Smooth / Flat Finish Match |

#### New Drywall Installation Sub-Services (3)
| Slug | Title |
|---|---|
| `room-drywall-install` | Full Room Drywall Install |
| `basement-drywall` | Basement Drywall |
| `garage-drywall` | Garage Drywall |

#### Painting Sub-Services (3)
| Slug | Title |
|---|---|
| `interior-wall-painting` | Interior Wall Painting |
| `ceiling-painting` | Ceiling Painting |
| `paint-match-touch-up` | Paint Match & Touch-Up |

### 7.4 Sub-Service Page Structure
Each sub-service page (`SubServicePage.tsx`) includes:
1. **Breadcrumbs:** Home > Parent Service > Sub-Service
2. **Hero Section:** Full-width image with title overlay (match existing hero style)
3. **Full Description:** Detailed paragraph about the service
4. **Process Section:** Numbered steps (typically 4–5)
5. **Key Features:** Bulleted list of what's included
6. **Benefits:** Why choose this service
7. **FAQ Section:** 3–5 Q&A pairs with accordion UI, rendered as FAQPage schema
8. **Service Areas Section:** Links to all 25 location pages
9. **Related Services:** Links to other sub-services under the same parent
10. **CTA:** "Ready to get started?" with link to /contact

---

## 8. LOCATIONS (25 Total)

### 8.1 Salt Lake County (13)

| Slug | City | County |
|---|---|---|
| `salt-lake-city` | Salt Lake City | Salt Lake County |
| `west-valley-city` | West Valley City | Salt Lake County |
| `sandy` | Sandy | Salt Lake County |
| `south-jordan` | South Jordan | Salt Lake County |
| `draper` | Draper | Salt Lake County |
| `west-jordan` | West Jordan | Salt Lake County |
| `south-salt-lake` | South Salt Lake | Salt Lake County |
| `murray` | Murray | Salt Lake County |
| `midvale` | Midvale | Salt Lake County |
| `riverton` | Riverton | Salt Lake County |
| `herriman` | Herriman | Salt Lake County |
| `taylorsville` | Taylorsville | Salt Lake County |
| `millcreek` | Millcreek | Salt Lake County |

### 8.2 Utah County (12)

| Slug | City | County |
|---|---|---|
| `provo` | Provo | Utah County |
| `orem` | Orem | Utah County |
| `lehi` | Lehi | Utah County |
| `american-fork` | American Fork | Utah County |
| `springville` | Springville | Utah County |
| `spanish-fork` | Spanish Fork | Utah County |
| `pleasant-grove` | Pleasant Grove | Utah County |
| `lindon` | Lindon | Utah County |
| `saratoga-springs` | Saratoga Springs | Utah County |
| `eagle-mountain` | Eagle Mountain | Utah County |
| `highland` | Highland | Utah County |
| `mapleton` | Mapleton | Utah County |

### 8.3 Location Page Structure
Each location page (`LocationPage.tsx`) includes:
1. **Hero** with city name and "Professional Drywall Repair" tagline (match existing hero style)
2. **Unique city-specific content** (3–4 paragraphs referencing local neighborhoods, housing stock, common repair needs, and why Immaculate is the right fit)
3. **Core services section** with "Learn More" links to main service pages
4. **Sub-services section** with links to all sub-service pages
5. **Nearby Areas section** linking to neighboring location pages
6. **CTA** for free estimates
7. **Location-specific JSON-LD schema**

### 8.4 Location Content Themes
Each location has unique content addressing local context:

- **Salt Lake City:** Older housing stock (1950s–1980s), high density of plaster-to-drywall conversions, rental property repairs, water damage from older plumbing, condo and apartment drywall
- **West Valley City / Taylorsville / Midvale:** Working-class neighborhoods with high repair volume, rental turnovers, older homes needing patch and texture work
- **Sandy / Draper / South Jordan:** Newer suburban developments, builder-grade drywall, finishing upgrades, remodel and renovation drywall
- **West Jordan / Riverton / Herriman:** Fast-growing communities, new construction supplemental work, larger homes with high ceilings, water damage from sprinkler systems
- **South Salt Lake / Murray / Millcreek:** Mixed residential/commercial areas, condo repairs, mid-century homes with unique textures
- **Provo / Orem:** University housing repairs, rental turnovers, student housing patch work, BYU-area properties
- **Lehi / Saratoga Springs / Eagle Mountain:** Tech corridor boom — high-end new builds, large open-plan homes, premium texture and finish expectations
- **American Fork / Pleasant Grove / Lindon / Highland:** Established family neighborhoods, remodel-driven drywall, addition and basement finishing
- **Springville / Spanish Fork / Mapleton:** Southern Utah County, lower density but growing, new construction and rural property repair needs
- **General Utah themes:** Low humidity affects drywall drying times and texture behavior; freeze-thaw cycles in basements and garages; new construction boom across Wasatch Front; high demand for invisible texture matching in finished basements; water heater and pipe burst damage from cold snaps

---

## 9. HOMEPAGE SECTIONS

> **BRANDING RULE:** Do not redesign the existing homepage layout. Implement content updates and new sections only where they can be added without changing the existing visual design. Flag any sections below that cannot be added due to layout constraints.

### 9.1 Hero Section
- Keep existing before/after image slider hero exactly as-is
- Tagline: "Flawless Walls. Done Right."
- Heading: "Utah's Trusted Drywall Repair Specialists"
- Value props: "Same-Day Completion", "Invisible Repairs", "Honest Pricing"
- CTAs: "Get a Free Estimate" (→ /contact) + "Text Us a Photo" (→ sms:+17208852838)

### 9.2 Statistics Counter
Animated counters (update existing if present, add if not):
- **1,000+** Projects Completed
- **10+** Years Experience
- **31** 5-Star Reviews
- **25** Cities Served

### 9.3 Tabbed Services ("Our Services")
- 4 tabs: Drywall Repair, Texture & Finishing, Installation, Painting
- Each tab shows service cards in a grid with title, short description, 3 features, "Learn More" link
- Link each card to the appropriate `/services/{slug}` page

### 9.4 Installation Process ("How It Works")
5 numbered steps:
1. **Free Estimate** — Contact us by phone, text a photo, or request online. We assess the damage and give you a transparent quote.
2. **Schedule** — We work around your schedule. Same-day appointments available for most repairs.
3. **Surface Prep** — We protect your floors and furniture, then prep the damaged area for repair.
4. **Expert Repair** — Precision patching, texture matching, and finishing — invisible results every time.
5. **Paint & Cleanup** — We paint the repaired area to match and leave your home cleaner than we found it.

### 9.5 Trust Badges
Keep existing: Licensed Utah Contractor · Fully Insured · Google Guaranteed · Same-Day Completion Available

### 9.6 Why Choose Immaculate
Cards highlighting:
- Invisible Texture Matching
- Clean & Respectful Job Sites
- Transparent Honest Pricing
- Locally Owned & Operated
- Same-Day Completion Available
- 3rd Generation Craftsmanship

### 9.7 Transformation Reveal ("See the Difference")
Keep existing before/after slider — do not change.

### 9.8 Testimonials ("What Utah Homeowners Say")
6 testimonial cards with: client name, city, star rating, project type, and quote. Source from existing Google reviews.

### 9.9 Service Area Map ("Serving Utah County & Salt Lake County")
Embedded Google Map centered on Lehi/Utah County area + categorized city list organized by county (Salt Lake County / Utah County).

### 9.10 Partner & Trust Logos
- Licensed Utah Contractor
- Fully Insured
- Google Guaranteed

### 9.11 Final CTA
- Heading: "Ready for Flawless Walls?"
- Body: Free estimate, same-day availability
- Buttons: "Request a Free Estimate" (→ /contact) + "Text Us a Photo" (sms:+17208852838)

---

## 10. NAVIGATION

> **BRANDING RULE:** Keep the existing header and footer visual design exactly as-is. Only update navigation links and dropdown content to reflect the expanded service and location structure.

### 10.1 Desktop Header Updates
- Add dropdown for **Drywall Repair** linking to: Hole Repair, Crack Repair, Water Damage Repair, Drywall Patching
- Add dropdown for **Texture & Finishing** linking to: Texture Matching, Smooth Wall Finish, Popcorn Ceiling Removal, Skim Coating
- Add dropdown for **Installation** linking to: New Drywall Installation, Ceiling Drywall, Drywall Replacement
- Add dropdown for **Painting** linking to: Interior Painting, Paint Touch-Up
- **Service Areas** dropdown: scrollable list of all 25 cities grouped by county
- Keep: About, Gallery, Blog, Contact, Get Free Estimate

### 10.2 Mobile Navigation Updates
- Accordion sections for each service category with sub-service links
- Accordion for Service Areas with all 25 cities
- Keep existing CTA buttons

---

## 11. FOOTER

> **BRANDING RULE:** Keep existing footer visual design. Only update content/links as described below.

### Updated Footer Content
**Column 1:** Keep existing company profile, contact info, and description

**Column 2: Our Services**
- Hole Repair
- Crack Repair
- Water Damage Repair
- Texture Matching
- Popcorn Ceiling Removal
- Interior Painting
- "View All Services →"

**Column 3: Service Areas**
- Salt Lake City, Provo, Orem, Lehi, Sandy, South Jordan
- "View All Locations →" (→ /locations)

**Column 4: Quick Links**
Keep existing quick links, add:
- Service Areas (→ /locations)
- FAQ (→ /faq)
- What to Expect (→ /what-to-expect)

**Bottom Bar:**
- "© 2026 Immaculate Drywall LLC. All rights reserved."
- "Immaculate Drywall Repair is a registered trade name of Immaculate Drywall LLC."
- Keep existing legal links

---

## 12. CONTACT PAGE & FORM

Keep existing contact form and layout. Ensure the following fields are present:

| Field | Type | Required | Validation |
|---|---|---|---|
| Name | Text | Yes | Min 2 characters |
| Email | Email | Yes | Valid email format |
| Phone | Tel | No | — |
| Service Needed | Select | No | Populated from services list + "Other / Multiple Services" |
| Project Details | Textarea | Yes | Min 10 characters |
| Photo Upload | File | No | Optional — images only |

### Sidebar Content (keep existing layout)
- Phone: (720) 885-2838
- Text a Photo: (720) 885-2838
- Email: immaculate.drywall.llc@gmail.com
- Address: 3498 W Oak Crest Dr, Lehi, Utah
- Hours: Mon–Sat: 8am–8pm
- Service Areas: Utah County & Salt Lake County

---

## 13. BLOG

**Do not add new blog posts or change the existing blog structure.** Keep all existing posts as-is. Ensure the blog index and post pages have proper SEO meta tags and JSON-LD BlogPosting schema applied via the SEO component.

---

## 14. SEO CONFIGURATION

### 14.1 SEO Component (`SEO.tsx`)
Create a dynamic SEO component that updates document head on each page:
- `document.title`
- Meta description
- Open Graph tags: og:title, og:description, og:type, og:url, og:site_name
- Twitter card: summary_large_image
- Canonical URL (self-referencing per page)
- JSON-LD structured data script tag

### 14.2 JSON-LD Schemas

**Home / About — LocalBusiness:**
```json
{
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "name": "Immaculate Drywall Repair",
  "alternateName": "Immaculate Drywall LLC",
  "description": "Utah County and Salt Lake County's trusted experts in drywall repair, texture matching, and interior painting.",
  "url": "https://immaculatedrywallrepair.com",
  "telephone": "+17208852838",
  "email": "immaculate.drywall.llc@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "3498 W Oak Crest Dr",
    "addressLocality": "Lehi",
    "addressRegion": "UT",
    "postalCode": "84043",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.3916,
    "longitude": -111.8508
  },
  "openingHours": "Mo-Sa 08:00-20:00",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "31"
  },
  "areaServed": [
    "Salt Lake County, Utah",
    "Utah County, Utah"
  ],
  "priceRange": "$$"
}
```

**Location pages:** Location-specific schema linked to parent organization, including city name in address and geo coordinates for each city.

**Service pages:** Service schema with name, description, provider (Immaculate Drywall LLC), and areaServed.

**Sub-service pages:** Combined `@graph` with Service + BreadcrumbList + FAQPage schemas.

**Blog posts:** BlogPosting schema with headline, description, datePublished, author (Ivan Johnson), publisher (Immaculate Drywall LLC).

### 14.3 Page-Level Meta Targets

| Page | Title Format | Description Format |
|---|---|---|
| Home | Drywall Repair in Utah County & Salt Lake City \| Immaculate Drywall | Professional drywall repair, texture matching, and painting in Lehi, Utah County, and Salt Lake County. Same-day completion. Free estimates. |
| Service Category | {Service Name} in Utah County & Salt Lake City \| Immaculate Drywall | {Service description} serving Utah County and Salt Lake County homeowners. Licensed & insured. Call (720) 885-2838. |
| Sub-Service | {Sub-Service} \| Immaculate Drywall Repair Utah | {Sub-service description} by Immaculate Drywall — Utah County and Salt Lake County's drywall specialists. |
| Location | Drywall Repair in {City}, Utah \| Immaculate Drywall | Professional drywall repair in {City}, Utah. Hole repair, texture matching, water damage, painting. Free estimates. Call (720) 885-2838. |
| Blog Post | {Post Title} \| Immaculate Drywall Blog | {Post excerpt} |

### 14.4 Sitemap (`/sitemap.xml`)
Dynamically generated — include all:
- Static pages (home, about, contact, locations, gallery, blog, faq, what-to-expect)
- All 4 service category pages
- All sub-service pages (approximately 24 total)
- All 25 location pages
- All existing blog posts + blog index
- Includes `<lastmod>`, `<changefreq>`, and `<priority>` per URL

Priority values:
- Home: 1.0
- Service categories: 0.9
- Location pages: 0.8
- Sub-service pages: 0.8
- Blog posts: 0.6
- Static/utility pages: 0.5

### 14.5 Robots.txt (`/robots.txt`)
```
User-agent: *
Allow: /
Disallow: /api/
Disallow: /_vite/
Sitemap: https://immaculatedrywallrepair.com/sitemap.xml
Crawl-delay: 1
```

### 14.6 Image Optimization
- All new images: explicit `width` and `height` attributes
- `loading="lazy"` on all below-fold images
- Descriptive alt text on every image

### 14.7 H1 Tag Discipline
Every page must have exactly one `<h1>` tag. Audit existing pages and flag any violations.

---

## 15. ACCESSIBILITY (ADA / WCAG 2.1 AA)

Maintain all existing accessibility features. For new pages, ensure:
- **Skip-to-main content** link
- **Focus-visible states** on all interactive elements
- **Reduced motion support** on any new animations
- **Keyboard navigation** on new dropdowns and accordions
- **ARIA attributes** on new menus and interactive elements
- **Semantic HTML** — proper heading hierarchy on all new pages
- **Alt text** on all new images
- One `<h1>` per page

---

## 16. SERVICE PAGE STRUCTURE

### ServicePage.tsx (Category Level)
Each service category page includes:
1. **Breadcrumbs:** Home > Service Title
2. **Hero section** with title (match existing hero style — no redesign)
3. **Full description** of the service category
4. **SubServicesGrid** — grid of sub-service cards with "Learn More" links
5. **Process steps** section (match existing step/process component style if one exists)
6. **Benefits** list
7. **Key features** list
8. **Service areas** — links to all 25 location pages
9. **CTA** section linking to /contact

---

## 17. SERVICE CONTENT DETAILS

### Drywall Repair
```typescript
{
  id: "drywall-repair",
  title: "Drywall Repair",
  slug: "drywall-repair",
  category: "Drywall Repair",
  shortDescription: "From small nail holes to large damaged sections — invisible repairs on every job.",
  fullDescription: "Immaculate Drywall Repair has completed over 1,000 drywall repair projects across Utah County and Salt Lake County. Whether you're dealing with a doorknob hole, stress cracks, water damage, or a large section of damaged drywall, our third-generation craftsmen deliver repairs that are truly invisible. We match your existing texture perfectly, paint to blend, and leave no trace that any damage ever existed.",
  features: [
    "Small and large hole patching",
    "Stress and hairline crack repair",
    "Water damage and flood cut repair",
    "Nail pop and screw repair",
    "Corner bead and edge repair",
    "Invisible texture matching",
    "Paint matching and touch-up",
    "Same-day completion on most repairs"
  ],
  process: [
    { step: 1, title: "Free Estimate", description: "Text us a photo or we'll come assess the damage in person — always free, no obligation." },
    { step: 2, title: "Surface Prep", description: "We protect your floors and furniture before any work begins." },
    { step: 3, title: "Precision Repair", description: "Damaged drywall is removed or patched using the correct method for the damage type." },
    { step: 4, title: "Texture Match", description: "We match your existing texture — knockdown, orange peel, skip trowel, smooth, or any style." },
    { step: 5, title: "Paint & Cleanup", description: "We paint to match and leave your home spotless." }
  ],
  benefits: [
    "Truly invisible repairs — no humps, shadows, or texture mismatches",
    "Same-day completion available on most projects",
    "Third-generation craftsmanship — this is all we do",
    "Clean job sites — we protect your home throughout",
    "Honest transparent pricing before we start"
  ]
}
```

### Texture & Finishing
```typescript
{
  id: "texture-finishing",
  title: "Texture & Finishing",
  slug: "texture-finishing",
  category: "Texture & Finishing",
  shortDescription: "Seamless texture matching that makes repairs completely disappear.",
  fullDescription: "Texture matching is one of the most difficult skills in drywall — and it's what Immaculate Drywall Repair is known for. Utah homes come with every texture style imaginable: knockdown, orange peel, skip trowel, hawk and trowel, popcorn, and smooth. We replicate your existing texture so precisely that you'll never know a repair was made. We also offer full skim coat refinishing, popcorn ceiling removal, and smooth wall conversions for homeowners ready to update their space.",
  features: [
    "Knockdown texture matching",
    "Orange peel texture application",
    "Skip trowel and hawk and trowel",
    "Smooth / flat finish skim coating",
    "Popcorn ceiling removal",
    "Full room skim coat refinishing",
    "Texture blending on partial wall repairs",
    "New texture application on fresh drywall"
  ],
  process: [
    { step: 1, title: "Texture Assessment", description: "We identify your existing texture type and plan our matching approach." },
    { step: 2, title: "Surface Prep", description: "Repaired areas are sanded and primed for optimal texture adhesion." },
    { step: 3, title: "Texture Application", description: "We apply texture to match your existing walls — tested on a scrap piece first when needed." },
    { step: 4, title: "Blend & Feather", description: "Edges are carefully feathered to disappear into surrounding texture." },
    { step: 5, title: "Paint & Inspect", description: "Paint applied and final inspection confirms an invisible result." }
  ],
  benefits: [
    "Invisible results — texture matches you can't find even up close",
    "Works on any texture style found in Utah homes",
    "Popcorn removal refreshes dated ceilings instantly",
    "Skim coating gives old walls a brand-new smooth surface",
    "Completed in one visit on most projects"
  ]
}
```

### Drywall Installation
```typescript
{
  id: "drywall-installation",
  title: "Drywall Installation",
  slug: "drywall-installation",
  category: "Installation",
  shortDescription: "New drywall installation for basements, additions, garages, and full room builds.",
  fullDescription: "When repair isn't enough — whether you're finishing a basement, adding a room, or replacing severely damaged walls — Immaculate Drywall Repair provides full drywall installation services. Our crews hang, tape, mud, and finish to a paint-ready surface, with texture matching to blend into existing rooms. From a single garage wall to a complete basement build-out, we bring the same third-generation craftsmanship to every installation job.",
  features: [
    "Full room drywall hang and finish",
    "Basement drywall installation",
    "Garage drywall and ceiling",
    "Drywall replacement for severely damaged sections",
    "Ceiling drywall and drop ceiling removal",
    "Tape, mud, and finish to paint-ready surface",
    "Texture application to match existing rooms",
    "Fire-rated and moisture-resistant drywall options"
  ],
  process: [
    { step: 1, title: "Measurement & Planning", description: "We measure the space, calculate materials, and plan the hang layout." },
    { step: 2, title: "Board Installation", description: "Drywall panels are hung, screwed, and fitted to the framing." },
    { step: 3, title: "Taping & Mudding", description: "Seams, corners, and fasteners are taped and mudded in multiple coats." },
    { step: 4, title: "Sanding & Prep", description: "Surfaces are sanded smooth and primed for finishing or texture." },
    { step: 5, title: "Texture & Paint Ready", description: "Texture is applied to match existing rooms. Surfaces are paint-ready on completion." }
  ],
  benefits: [
    "Third-generation craftsmanship on every installation",
    "Seamless texture matching into existing spaces",
    "Basement and garage finishing to increase usable space",
    "Paint-ready finish — bring your own painter or we can paint too",
    "Licensed and insured — proper installation backed by experience"
  ]
}
```

### Painting
```typescript
{
  id: "painting",
  title: "Interior Painting",
  slug: "painting",
  category: "Painting",
  shortDescription: "Interior painting and paint touch-up to complete your repair from start to finish.",
  fullDescription: "Most drywall repairs need paint to be truly complete. Immaculate Drywall Repair offers interior painting and expert paint matching so you never have to coordinate a separate painter. We mix to match your existing wall color, feather the painted area to blend seamlessly, and ensure your repair is 100% invisible. Same-day repair and paint completion is available on most projects — one crew, one visit, done.",
  features: [
    "Paint color matching to existing walls",
    "Post-repair paint touch-up",
    "Full room interior painting",
    "Ceiling painting",
    "Primer and paint application",
    "Feathered blending on partial wall repairs",
    "Same-day paint completion with drywall repair",
    "Clean masking and edge work"
  ],
  process: [
    { step: 1, title: "Color Match", description: "We match your existing paint color as closely as possible — bring a chip or we sample the wall." },
    { step: 2, title: "Masking & Prep", description: "Trim, fixtures, and floors are masked before painting begins." },
    { step: 3, title: "Primer Coat", description: "Repaired areas receive a primer coat for even paint adhesion." },
    { step: 4, title: "Paint Application", description: "Paint is applied and feathered to blend with the surrounding wall." },
    { step: 5, title: "Final Inspection", description: "We inspect under multiple lighting conditions to confirm an invisible result." }
  ],
  benefits: [
    "One crew, one visit — repair and paint same day",
    "Expert color matching eliminates visible patch lines",
    "No need to coordinate a separate painter",
    "Ceiling and wall painting available",
    "Truly complete repair from damage to finished wall"
  ]
}
```

---

## 18. INTERNAL LINKING STRATEGY

### Hub-and-Spoke Model
- **Service category pages** (hubs) link to sub-service pages (spokes)
- **Sub-service pages** link laterally to related sub-services under the same parent
- **Sub-service pages** link to ALL 25 location pages (Service Areas section)
- **Location pages** link up to main service pages and to key sub-service pages
- **Location pages** link laterally to nearby location pages (Nearby Areas section)
- **Blog posts** link to relevant service/sub-service pages
- **Breadcrumbs** on every service and sub-service page

### Cross-Service Links
- Hole repair ↔ Texture matching ↔ Paint touch-up (natural repair flow)
- Water damage repair ↔ Mold-damaged drywall removal ↔ Drywall replacement
- Crack repair ↔ Skim coating ↔ Smooth wall finish
- Popcorn ceiling removal ↔ Ceiling painting ↔ Ceiling drywall
- New drywall installation ↔ Basement drywall ↔ Texture & finishing

---

## 19. DATABASE SCHEMA

Match existing schema. Ensure contact submissions table includes:

```typescript
const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  service: text("service"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
```

---

## 20. API ENDPOINTS

Keep existing endpoints. Ensure these exist:

| Method | Path | Description |
|---|---|---|
| POST | `/api/contact` | Submit contact form (validated with Zod) |
| GET | `/sitemap.xml` | Dynamic XML sitemap (update to include all new pages) |
| GET | `/robots.txt` | Robots.txt |

---

## 21. KEY IMPLEMENTATION NOTES

### Do's
- Use `data-testid` attributes on new interactive elements
- Use TanStack Query v5 object-form syntax: `useQuery({ queryKey: ['key'] })`
- Use `cn()` utility for merging Tailwind classes
- Use `@` path aliases for imports
- Every new page gets its own `<SEO>` component with unique title, description, and schema
- Match existing component patterns — don't introduce new UI frameworks or libraries
- Keep all existing pages, routes, and content exactly as-is

### Don'ts
- Do NOT change the color scheme, fonts, logo, or visual design
- Do NOT remove or alter any existing pages
- Do NOT modify Vite config, Tailwind config, or Drizzle config unless flagged in Branding Report
- Do NOT add a dark mode toggle if one doesn't exist
- Do NOT add a hero background video (existing site uses image-based hero)
- Do NOT add a CommercialProjectsBanner (removed per client direction)
- Do NOT change the existing before/after slider implementation

---

## 22. BRANDING CONFLICT REPORT (Required Output)

At the conclusion of implementation, produce a **Branding Conflict Report** in the following format:

```
## BRANDING CONFLICT REPORT — Immaculate Drywall Repair

Items from the masterprompt that could NOT be implemented due to the existing site's branding and layout constraints:

1. [Item name] — [Reason it conflicts with existing branding] — [What was done instead]
2. ...

Items that were MODIFIED to fit existing branding:

1. [Item name] — [Original spec] → [What was implemented instead]
2. ...

Items successfully implemented without branding conflicts:

1. [List]
```

---

## 23. IMPLEMENTATION CHECKLIST

Follow in order:

1. **Create the SEO component** — dynamic meta tags, JSON-LD, canonical URLs
2. **Update sitemap.xml** — add all new routes to dynamic generation
3. **Update robots.txt** — verify correct domain
4. **Create data.ts** — all services, sub-services, locations, company info
5. **Create location-content.ts** — unique content for all 25 cities
6. **Create sub-service-content.ts** — full content for all sub-service pages
7. **Build ServicePage.tsx** — service category template matching existing style
8. **Build SubServicePage.tsx** — sub-service detail template
9. **Build LocationPage.tsx** — location page template (expand existing if one exists)
10. **Build Locations.tsx** — location directory page (expand existing /service-areas)
11. **Update routing** — add all new routes without removing existing ones
12. **Update navigation** — add service dropdowns and expanded location list
13. **Update footer** — refresh service links and location links
14. **Update homepage** — add/update stats, services tabs, why-choose-us cards
15. **Apply SEO component** — add to every page (new and existing)
16. **Apply JSON-LD schemas** — LocalBusiness on home, Service on service pages, FAQPage on sub-services, Location on location pages
17. **Audit H1 tags** — ensure exactly one per page across all pages
18. **Test all routes** — verify no broken links, all 25 location pages render, all sub-service pages render
19. **Test mobile navigation** — accordion behavior, all new links reachable
20. **Produce Branding Conflict Report**
