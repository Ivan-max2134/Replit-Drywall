export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  process: { step: number; title: string; description: string }[];
  benefits: string[];
}

export interface MainService {
  slug: string;
  title: string;
  categorySlug: string;
  shortDescription: string;
}

export interface SubService {
  slug: string;
  parentSlug: string;
  categorySlug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  fullDescription: string;
  process: { step: number; title: string; description: string }[];
  features: string[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
}

// ─── Service Categories ───────────────────────────────────────────────────────

export const serviceCategories: ServiceCategory[] = [
  {
    id: "drywall-repair",
    slug: "drywall-repair",
    title: "Drywall Repair",
    shortDescription: "From small nail holes to large damaged sections — invisible repairs on every job.",
    fullDescription:
      "Immaculate Drywall Repair has completed over 1,000 drywall repair projects across Utah County and Salt Lake County. Whether you're dealing with a doorknob hole, stress cracks, water damage, or a large section of damaged drywall, our third-generation craftsmen deliver repairs that are truly invisible — texture matched and paint blended so no one will ever know.",
    features: [
      "Small and large hole patching",
      "Stress and hairline crack repair",
      "Water damage and flood cut repair",
      "Nail pop and screw repair",
      "Corner bead and edge repair",
      "Invisible texture matching",
      "Paint matching and touch-up",
      "Same-day completion on most repairs",
    ],
    process: [
      { step: 1, title: "Free Estimate", description: "Text us a photo or we'll come assess the damage in person — always free, no obligation." },
      { step: 2, title: "Surface Prep", description: "We protect your floors and furniture before any work begins." },
      { step: 3, title: "Precision Repair", description: "Damaged drywall is removed or patched using the correct method for the damage type." },
      { step: 4, title: "Texture Match", description: "We match your existing texture — knockdown, orange peel, skip trowel, smooth, or any style." },
      { step: 5, title: "Paint & Cleanup", description: "We paint to match and leave your home spotless." },
    ],
    benefits: [
      "Truly invisible repairs — no humps, shadows, or texture mismatches",
      "Same-day completion available on most projects",
      "Third-generation craftsmanship — this is all we do",
      "Clean job sites — we protect your home throughout",
      "Honest transparent pricing before we start",
    ],
  },
  {
    id: "texture-finishing",
    slug: "texture-finishing",
    title: "Texture & Finishing",
    shortDescription: "Seamless texture matching that makes repairs completely disappear.",
    fullDescription:
      "Texture matching is one of the most difficult skills in drywall — and it's what Immaculate Drywall Repair is known for. Utah homes come with every texture style imaginable: knockdown, orange peel, skip trowel, hawk and trowel, popcorn, and smooth — and we replicate your existing texture so precisely that you'll never know a repair was made. We also offer full skim coat refinishing, popcorn ceiling removal, and smooth wall conversions for homeowners ready to update their space.",
    features: [
      "Knockdown texture matching",
      "Orange peel texture application",
      "Skip trowel and hawk and trowel",
      "Smooth / flat finish skim coating",
      "Popcorn ceiling removal",
      "Full room skim coat refinishing",
      "Texture blending on partial wall repairs",
      "New texture application on fresh drywall",
    ],
    process: [
      { step: 1, title: "Texture Assessment", description: "We identify your existing texture type and plan our matching approach." },
      { step: 2, title: "Surface Prep", description: "Repaired areas are sanded and primed for optimal texture adhesion." },
      { step: 3, title: "Texture Application", description: "We apply texture to match your existing walls — tested on a scrap piece first when needed." },
      { step: 4, title: "Blend & Feather", description: "Edges are carefully feathered to disappear into surrounding texture." },
      { step: 5, title: "Paint & Inspect", description: "Paint applied and final inspection confirms an invisible result." },
    ],
    benefits: [
      "Invisible results — texture matches you can't find even up close",
      "Works on any texture style found in Utah homes",
      "Popcorn removal refreshes dated ceilings instantly",
      "Skim coating gives old walls a brand-new smooth surface",
      "Completed in one visit on most projects",
    ],
  },
  {
    id: "drywall-installation",
    slug: "drywall-installation",
    title: "Drywall Installation",
    shortDescription: "New drywall installation for basements, additions, garages, and full room builds.",
    fullDescription:
      "When repair isn't enough — whether you're finishing a basement, adding a room, or replacing severely damaged walls — Immaculate Drywall Repair provides full drywall installation services. Our crews hang, tape, mud, and finish to a paint-ready surface, with texture matching to blend into existing rooms, bringing the same third-generation craftsmanship to every installation job.",
    features: [
      "Full room drywall hang and finish",
      "Basement drywall installation",
      "Garage drywall and ceiling",
      "Drywall replacement for severely damaged sections",
      "Ceiling drywall and drop ceiling removal",
      "Tape, mud, and finish to paint-ready surface",
      "Texture application to match existing rooms",
      "Fire-rated and moisture-resistant drywall options",
    ],
    process: [
      { step: 1, title: "Measurement & Planning", description: "We measure the space, calculate materials, and plan the hang layout." },
      { step: 2, title: "Board Installation", description: "Drywall panels are hung, screwed, and fitted to the framing." },
      { step: 3, title: "Taping & Mudding", description: "Seams, corners, and fasteners are taped and mudded in multiple coats." },
      { step: 4, title: "Sanding & Prep", description: "Surfaces are sanded smooth and primed for finishing or texture." },
      { step: 5, title: "Texture & Paint Ready", description: "Texture is applied to match existing rooms. Surfaces are paint-ready on completion." },
    ],
    benefits: [
      "Third-generation craftsmanship on every installation",
      "Seamless texture matching into existing spaces",
      "Basement and garage finishing to increase usable space",
      "Paint-ready finish — bring your own painter or we can paint too",
      "Licensed and insured — proper installation backed by experience",
    ],
  },
  {
    id: "painting",
    slug: "painting",
    title: "Interior Painting",
    shortDescription: "Interior painting and paint touch-up to complete your repair from start to finish.",
    fullDescription:
      "Most drywall repairs need paint to be truly complete — and Immaculate Drywall Repair offers interior painting and expert paint matching so you never have to coordinate a separate painter. We mix to match your existing wall color, feather the painted area to blend seamlessly, and ensure your repair is 100% invisible, all in one visit.",
    features: [
      "Paint color matching to existing walls",
      "Post-repair paint touch-up",
      "Full room interior painting",
      "Ceiling painting",
      "Primer and paint application",
      "Feathered blending on partial wall repairs",
      "Same-day paint completion with drywall repair",
      "Clean masking and edge work",
    ],
    process: [
      { step: 1, title: "Color Match", description: "We match your existing paint color as closely as possible — bring a chip or we sample the wall." },
      { step: 2, title: "Masking & Prep", description: "Trim, fixtures, and floors are masked before painting begins." },
      { step: 3, title: "Primer Coat", description: "Repaired areas receive a primer coat for even paint adhesion." },
      { step: 4, title: "Paint Application", description: "Paint is applied and feathered to blend with the surrounding wall." },
      { step: 5, title: "Final Inspection", description: "We inspect under multiple lighting conditions to confirm an invisible result." },
    ],
    benefits: [
      "One crew, one visit — repair and paint same day",
      "Expert color matching eliminates visible patch lines",
      "No need to coordinate a separate painter",
      "Ceiling and wall painting available",
      "Truly complete repair from damage to finished wall",
    ],
  },
];

// ─── Main Services ────────────────────────────────────────────────────────────

export const mainServices: MainService[] = [
  // Drywall Repair
  { slug: "hole-repair", title: "Hole Repair", categorySlug: "drywall-repair", shortDescription: "Any size hole patched, textured, and painted — invisible results every time." },
  { slug: "crack-repair", title: "Crack Repair", categorySlug: "drywall-repair", shortDescription: "Hairline to stress cracks repaired with flexible compound to prevent re-cracking." },
  { slug: "water-damage-repair", title: "Water Damage Repair", categorySlug: "drywall-repair", shortDescription: "Compromised drywall fully removed and restored — stain, mold risk, and all." },
  { slug: "drywall-patching", title: "Drywall Patching", categorySlug: "drywall-repair", shortDescription: "Professional patches for any damaged section — perfectly blended with existing walls." },
  // Texture & Finishing
  { slug: "texture-matching", title: "Texture Matching", categorySlug: "texture-finishing", shortDescription: "Knockdown, orange peel, skip trowel, smooth — matched invisibly to your existing walls." },
  { slug: "smooth-wall-finish", title: "Smooth Wall Finish", categorySlug: "texture-finishing", shortDescription: "Level 4 and Level 5 smooth finishes applied over existing textured walls." },
  { slug: "popcorn-ceiling-removal", title: "Popcorn Ceiling Removal", categorySlug: "texture-finishing", shortDescription: "Dated popcorn texture removed and resurfaced to a modern smooth or light finish." },
  { slug: "skim-coating", title: "Skim Coating", categorySlug: "texture-finishing", shortDescription: "Thin skim coat applied over entire walls to create a factory-smooth surface." },
  // Installation
  { slug: "new-drywall-installation", title: "New Drywall Installation", categorySlug: "drywall-installation", shortDescription: "Full hang, tape, mud, and finish for new rooms, additions, and renovations." },
  { slug: "ceiling-drywall", title: "Ceiling Drywall", categorySlug: "drywall-installation", shortDescription: "Ceiling drywall hung and finished — new installations and full replacements." },
  { slug: "drywall-replacement", title: "Drywall Replacement", categorySlug: "drywall-installation", shortDescription: "Large-section or full-room replacement when repair is no longer the right answer." },
  // Painting
  { slug: "interior-painting", title: "Interior Painting", categorySlug: "painting", shortDescription: "Full room interior painting with color matching and clean edge work." },
  { slug: "paint-touch-up", title: "Paint Touch-Up", categorySlug: "painting", shortDescription: "Precision paint touch-up to complete drywall repairs and blend patches invisibly." },
];

// ─── Sub-Services ─────────────────────────────────────────────────────────────

export const subServices: SubService[] = [
  // ── hole-repair ──────────────────────────────────────────────────────────────
  {
    slug: "small-hole-repair",
    parentSlug: "hole-repair",
    categorySlug: "drywall-repair",
    title: "Small Hole Repair",
    metaTitle: "Small Hole Repair in Utah | Immaculate Drywall Repair",
    metaDescription: "Professional small hole repair in Utah County and Salt Lake County. Nail holes, screw anchors, and drywall dings patched, textured, and painted. Same-day service. Call (720) 885-2838.",
    fullDescription:
      "Small holes — from picture hooks, door hardware, furniture scrapes, and cable runs — are the most common drywall repair we perform. We use the correct backing method for each hole size, apply compound in controlled coats, and match your existing texture so the repair disappears completely. Whether it's one nail hole or twenty anchor repairs after a TV mount removal, you'll never find where the damage was.",
    process: [
      { step: 1, title: "Assess the Damage", description: "We evaluate hole size, wall construction, and surrounding texture to choose the right repair method." },
      { step: 2, title: "Prep & Back", description: "Loose drywall is removed. Holes larger than 1\" receive a backing clip or patch panel for solid support." },
      { step: 3, title: "Compound Application", description: "Joint compound is applied in thin coats and feathered outward so no edge is visible after drying." },
      { step: 4, title: "Texture Match", description: "We spray or hand-apply texture to match your wall — knockdown, orange peel, smooth, or custom." },
      { step: 5, title: "Paint & Inspect", description: "Color-matched paint is applied and the repair is inspected under raking light to confirm invisibility." },
    ],
    features: [
      "Handles 1/4\" nail holes through 6\" patch holes",
      "Correct backing method for every size",
      "Multi-coat compound for flat, shadow-free result",
      "Texture matched to existing wall style",
      "Paint blended to match — no visible line",
      "Furniture and floor protection throughout",
      "Same-day completion in most cases",
    ],
    benefits: [
      "Invisible result — no dimple, no shadow, no texture mismatch",
      "Correct technique prevents future cracking around the patch",
      "Faster and cleaner than any DIY spackle attempt",
      "One visit covers repair, texture, and paint",
      "Priced per job — affordable even for multiple small holes",
    ],
    faqs: [
      { question: "Can you fix holes left by wall anchors and TV mounts?", answer: "Yes — this is one of our most common calls. TV mounts, curtain rods, and heavy shelving anchors leave multiple holes when removed, and standard spackle often cracks around them. We properly back each hole, apply compound in layers, and texture and paint to match so the wall looks like the mount was never there." },
      { question: "How long does a small hole repair take?", answer: "Most small hole repairs are completed in a single visit, typically 1–2 hours. That includes the patch, texture, and paint. Larger clusters of holes may take a bit longer, but we always complete the job in one trip." },
      { question: "Will the repair be visible after painting?", answer: "Not if done correctly. The key is feathering the compound thin enough that there's no raised edge, matching the surrounding texture precisely, and using paint that matches your wall color — that's what makes professional repair genuinely invisible under all lighting conditions." },
    ],
  },
  {
    slug: "large-hole-repair",
    parentSlug: "hole-repair",
    categorySlug: "drywall-repair",
    title: "Large Hole Repair",
    metaTitle: "Large Hole Repair in Utah | Immaculate Drywall Repair",
    metaDescription: "Large drywall hole repair in Utah County and Salt Lake County. Doorknob blowouts, punch-through damage, and contractor cutouts patched professionally. Free estimates.",
    fullDescription:
      "Large holes — typically 6 inches and up — require a stud-to-stud repair approach: we cut the damaged area to the nearest studs, install new drywall, tape the seams, and finish with compound in multiple coats. No matter the cause — a doorknob blowout, contractor access cutout, or accidental punch-through — this method creates a repair that is structurally sound, flat, and genuinely undetectable.",
    process: [
      { step: 1, title: "Cut to Clean Edges", description: "The damaged area is cut to a clean rectangle between studs, removing all broken or loose drywall." },
      { step: 2, title: "Install Backing", description: "Horizontal blocking or backing boards are secured between studs to support the patch panel edges." },
      { step: 3, title: "Hang New Drywall", description: "A new drywall panel is cut to fit, screwed in place, and checked for flush alignment." },
      { step: 4, title: "Tape & Mud", description: "Seams are taped and mudded in multiple coats, sanded between coats for a perfectly flat surface." },
      { step: 5, title: "Texture & Paint", description: "Existing texture is matched and paint is feathered in — repair is invisible in the finished wall." },
    ],
    features: [
      "Stud-to-stud replacement for holes over 6\"",
      "New drywall panel — not just a patch kit",
      "Proper backing for structural integrity",
      "Multi-coat tape and mud for flat seams",
      "Texture matched to surrounding wall",
      "Color-matched paint blended seamlessly",
      "Completed in one day for most sizes",
    ],
    benefits: [
      "Structurally sound repair — won't crack or sag",
      "Flat, seam-free finish with invisible texture match",
      "Faster than expected — most large holes done same-day",
      "One visit covers all phases of repair",
      "Professional result you can paint over immediately",
    ],
    faqs: [
      { question: "What counts as a \"large\" hole that needs a professional patch?", answer: "Any hole larger than about 6 inches — roughly the size of a fist — typically needs a stud-to-stud repair rather than a patch kit. We cut to clean edges and hang new drywall, which gives a flat, solid result that patch kits can't match." },
      { question: "How long does a large hole repair take?", answer: "Most large hole repairs — cut, hang, tape, texture, and paint — are completed in a single 3–5 hour visit. Very large repairs may require two visits to allow compound to dry between coats, and we'll tell you upfront what to expect." },
      { question: "Will you be able to match my texture on a large patch?", answer: "Yes. The stud-to-stud cut method means we have a clean, large surface to work with, which is actually easier to texture match than a small patch with tight edges. We match knockdown, orange peel, skip trowel, smooth, and any other Utah home texture style with precision." },
    ],
  },
  {
    slug: "doorknob-hole-repair",
    parentSlug: "hole-repair",
    categorySlug: "drywall-repair",
    title: "Doorknob Hole Repair",
    metaTitle: "Doorknob Hole Repair Utah | Immaculate Drywall Repair",
    metaDescription: "Fast doorknob hole repair in Utah County and Salt Lake County. Patch, texture, and paint completed same-day. Door stop installation recommendation included. Call (720) 885-2838.",
    fullDescription:
      "A door swung open too hard punches through the drywall core and leaves an irregular hole that spackle can't fix properly. We cut the damaged section to clean edges, hang a new drywall insert with proper backing, tape the seams, and match the existing texture and paint exactly — repair is invisible, structurally solid, and completed same-day. We'll also recommend the right door stop to prevent it from happening again.",
    process: [
      { step: 1, title: "Assess the Impact Zone", description: "We check the extent of damage — sometimes the impact cracks the drywall beyond the visible hole." },
      { step: 2, title: "Cut Clean", description: "The damaged area is cut to a precise rectangle with clean edges for a solid patch." },
      { step: 3, title: "Back & Hang", description: "A drywall insert is fitted with proper backing on all four sides for a flush, stable surface." },
      { step: 4, title: "Tape, Mud & Sand", description: "Seams are taped and finish coats applied — sanded flat between coats." },
      { step: 5, title: "Texture & Paint", description: "Texture matched and paint blended — result is invisible from any angle." },
    ],
    features: [
      "Stud or backing-supported patch — not a mesh kit",
      "Seams taped for long-lasting flat result",
      "Texture matched precisely to surrounding wall",
      "Paint blended — no visible patch edge",
      "Completed same-day in most cases",
      "Door stop recommendation included",
    ],
    benefits: [
      "Invisible result from any viewing angle",
      "More durable than patch kits or mesh repairs",
      "Same-day completion — no second trip",
      "Includes advice on preventing recurrence",
      "Priced fairly for a repair this common",
    ],
    faqs: [
      { question: "Can a doorknob hole be fixed in one visit?", answer: "Yes — almost always. A doorknob hole repair includes cutting clean edges, hanging a new drywall insert, taping the seams, matching texture, and painting. Our crew brings everything needed to complete all of these steps in a single visit, typically in 2–3 hours." },
      { question: "Should I install a door stop after the repair?", answer: "Absolutely — and we always recommend it. A wall-mounted or floor-mounted door stop prevents the knob from reaching the wall regardless of how hard the door is opened. Without a stop, the same repair will likely be needed again." },
      { question: "Is a doorknob hole repair expensive?", answer: "No — it's one of our most affordable repairs. The job is well-scoped, takes a predictable amount of time, and uses a modest amount of material. Call or text (720) 885-2838 for a free estimate — we can often quote over a photo." },
    ],
  },
  {
    slug: "nail-pop-repair",
    parentSlug: "hole-repair",
    categorySlug: "drywall-repair",
    title: "Nail Pop & Screw Repair",
    metaTitle: "Nail Pop Repair Utah | Screw Pop Drywall Fix | Immaculate Drywall",
    metaDescription: "Fix nail pops and screw pops in Utah homes. Fasteners set correctly and patched so they never come back. Serving Utah County and Salt Lake County. Call (720) 885-2838.",
    fullDescription:
      "As framing lumber dries and shrinks after construction, it pulls away from fasteners and pushes them through the drywall surface — a normal occurrence in Utah's low-humidity climate for homes 3–10 years old. We set each fastener correctly, add a second screw for a permanent hold, and apply compound in thin feathered coats so the spot is completely invisible. Done right, a nail pop repair never comes back.",
    process: [
      { step: 1, title: "Identify All Pops", description: "We walk the affected walls and ceiling to find every nail and screw pop — not just the obvious ones." },
      { step: 2, title: "Set the Fastener", description: "Each popped nail is driven below the surface. A new drywall screw is added nearby to secure the panel." },
      { step: 3, title: "Compound & Feather", description: "Joint compound is applied over each fastener in thin coats and feathered flat to the surrounding wall." },
      { step: 4, title: "Sand Smooth", description: "After drying, each area is sanded so there's no bump or ridge." },
      { step: 5, title: "Texture & Paint", description: "Texture is matched and paint applied — fastener locations disappear completely." },
    ],
    features: [
      "Fastener set below surface — not just tapped",
      "Second screw added for permanent hold",
      "Multi-coat compound for flat, seamless finish",
      "Sanded smooth — no bump after drying",
      "Texture matched to surrounding wall",
      "Paint blended — spot not visible after completion",
      "Batch pricing for multiple pops in one visit",
    ],
    benefits: [
      "Permanent fix — fastener won't re-pop",
      "Invisible result — no bump, dimple, or shadow",
      "Efficient batch repair — all pops in one visit",
      "Prevents larger damage from fastener migration",
      "Normal and expected for Utah's new construction",
    ],
    faqs: [
      { question: "Why do my walls have so many nail pops in a relatively new home?", answer: "This is completely normal for Utah homes built in the last 5–15 years. As framing lumber dries in Utah's low-humidity climate, it shrinks and pulls away from nails, pushing them outward. The fix is to drive the nail below the surface, add a screw for a permanent hold, and compound over the top — and done correctly, it won't happen again at that location." },
      { question: "Should I repair all the nail pops at once or one at a time?", answer: "All at once. We batch nail pop repairs — the more we fix in a single visit, the more efficient it is for both of us. We'll walk your entire home, identify every pop, fix them all in one session, and paint everything before we leave." },
      { question: "Will the nail pop come back after you fix it?", answer: "Not if it's done correctly. The key is adding a drywall screw near the popped nail — not just pounding the nail back in. The screw pulls the panel tight to the framing and holds even as the wood continues to dry." },
    ],
  },

  // ── crack-repair ─────────────────────────────────────────────────────────────
  {
    slug: "hairline-crack-repair",
    parentSlug: "crack-repair",
    categorySlug: "drywall-repair",
    title: "Hairline Crack Repair",
    metaTitle: "Hairline Crack Repair Utah | Drywall Crack Fix | Immaculate Drywall",
    metaDescription: "Hairline crack repair in Utah County and Salt Lake County. Stress cracks from settling and temperature cycling repaired with flexible compound. Same-day service.",
    fullDescription:
      "Hairline cracks are thin, surface-level fractures that commonly appear at paint seams, around window and door frames, and along ceiling-to-wall joints — extremely common in Utah due to the state's dramatic temperature swings and low humidity. We repair hairline cracks using flexible joint compound and fiberglass tape embedded properly into the crack, so the repair flexes with the wall rather than re-cracking with the seasons.",
    process: [
      { step: 1, title: "Trace & Open", description: "The crack is traced to its full length and slightly widened with a utility knife to create a V-channel for compound to grip." },
      { step: 2, title: "Prime the Surface", description: "Dusty crack edges are primed to ensure compound adhesion." },
      { step: 3, title: "Tape & Compound", description: "Fiberglass mesh tape is embedded in compound and feathered over the crack in controlled coats." },
      { step: 4, title: "Sand Flat", description: "After drying, the area is sanded flush with the surrounding wall." },
      { step: 5, title: "Texture & Paint", description: "Matching texture applied and paint blended so the crack location is completely invisible." },
    ],
    features: [
      "Crack opened and cleaned before repair — no surface-only fills",
      "Fiberglass mesh tape for flexible, lasting bond",
      "Flexible compound to accommodate seasonal movement",
      "Feathered thin — no ridge or bump after drying",
      "Texture matched to surrounding wall",
      "Paint blended — no visible repair line",
    ],
    benefits: [
      "Flexible repair — won't re-crack with seasonal movement",
      "Invisible result under all lighting conditions",
      "Proper technique prevents crack from migrating",
      "Same-day completion for most hairline crack repairs",
      "More durable than caulk or surface-only filler",
    ],
    faqs: [
      { question: "Why do I keep getting hairline cracks in the same places?", answer: "Recurring cracks in the same location indicate ongoing movement — usually from seasonal temperature cycling in Utah's climate, or from a joint that was never properly taped in the original construction. We open the crack, properly tape it with fiberglass mesh, and use flexible compound to address the root cause rather than just surfacing over it." },
      { question: "Are hairline cracks a sign of structural problems?", answer: "Usually not. The vast majority of hairline cracks are cosmetic — caused by normal settling, temperature expansion, or minor foundation movement within normal tolerances. If a crack is wider than 1/4\", grows over time, or is accompanied by doors that don't close properly, we'll flag it and recommend a structural inspection." },
      { question: "Can hairline cracks be painted over without repairing them first?", answer: "They can, but the crack will show through the paint and will typically get worse over time. Proper repair involves embedding tape and compound so there's a continuous, flexible surface for the paint to adhere to." },
    ],
  },
  {
    slug: "stress-crack-repair",
    parentSlug: "crack-repair",
    categorySlug: "drywall-repair",
    title: "Stress Crack Repair",
    metaTitle: "Stress Crack Repair Utah | Foundation & Settling Cracks | Immaculate Drywall",
    metaDescription: "Stress crack repair in Utah County and Salt Lake County. Diagonal settling cracks near windows and doors repaired with proper tape and flexible compound. Free estimates.",
    fullDescription:
      "Stress cracks are larger, more pronounced fractures that typically run diagonally from the corners of windows and doors, caused by differential settlement — very common in Utah's newer developments built on compacting fill soil. Unlike hairline cracks, they require more material, wider feathering, and sometimes re-taping of the original joint to absorb future movement and prevent the crack from returning.",
    process: [
      { step: 1, title: "Evaluate the Cause", description: "We assess whether the crack indicates ongoing movement or past settling that has stabilized." },
      { step: 2, title: "Open & Clean", description: "The crack is cut to a clean channel — any loose compound or failed tape is removed." },
      { step: 3, title: "Re-tape if Needed", description: "If the original joint tape has failed, it's removed and replaced with fiberglass mesh tape properly embedded in compound." },
      { step: 4, title: "Multi-Coat Compound", description: "Multiple coats of flexible compound are applied and feathered wide to eliminate any visible ridge." },
      { step: 5, title: "Sand, Texture & Paint", description: "Sanded smooth, textured to match, and painted — the diagonal crack location is invisible." },
    ],
    features: [
      "Root cause assessment before repair begins",
      "Old tape removed and properly replaced",
      "Wide feathering — no ridge under raking light",
      "Flexible compound specifically for moving joints",
      "Texture and paint matched — repair invisible",
      "Advisory on whether ongoing monitoring is recommended",
    ],
    benefits: [
      "Addresses root cause — not just surface filler",
      "Flexible repair absorbs minor future movement",
      "Honest assessment — we flag anything needing structural attention",
      "Invisible result even on large stress cracks",
      "Long-lasting repair in Utah's active soil conditions",
    ],
    faqs: [
      { question: "Should I be worried about diagonal cracks near my windows?", answer: "Diagonal cracks running from window and door corners are a classic sign of differential settlement — common in Utah's newer developments with compacting fill soil. It's typically not a structural concern, but if the crack is wider than 1/4\" or growing, we recommend a structural engineer evaluate the foundation before we repair the drywall." },
      { question: "How do you prevent the stress crack from coming back?", answer: "We use flexible joint compound and embed fiberglass mesh tape, creating a surface that can flex slightly with the wall. We also feather the compound wide — sometimes 12–18 inches on each side — so the transition is gradual and invisible. If the underlying movement has stabilized, properly done repairs last indefinitely." },
      { question: "Do I need to repair stress cracks before selling my home?", answer: "Yes — stress cracks are one of the first things home inspectors and buyers notice, and diagonal cracks near windows often trigger concern about foundation issues even when the cause is routine settling. A professional repair before listing eliminates buyer concern and protects your sale price." },
    ],
  },
  {
    slug: "ceiling-crack-repair",
    parentSlug: "crack-repair",
    categorySlug: "drywall-repair",
    title: "Ceiling Crack Repair",
    metaTitle: "Ceiling Crack Repair Utah | Immaculate Drywall Repair",
    metaDescription: "Ceiling crack repair in Utah County and Salt Lake County. Drywall seam cracks, joint separations, and spider cracks on ceilings repaired invisibly. Call (720) 885-2838.",
    fullDescription:
      "Ceiling cracks are among the most noticeable drywall defects because they're directly in your line of sight, ranging from fine hairline seams at drywall joints to wide separations at the wall-ceiling junction. Ceiling repairs require additional care because gravity works against fresh compound — we use overhead-rated formulas, correct tools, and proper drying times to ensure a flat, lasting repair that holds without sagging or re-cracking.",
    process: [
      { step: 1, title: "Safe Access Setup", description: "We set up scaffolding or staging appropriate to your ceiling height — safety first." },
      { step: 2, title: "Open the Crack", description: "The crack is cleaned and slightly widened so compound has a proper key to grip." },
      { step: 3, title: "Tape & Compound", description: "Fiberglass mesh tape is embedded in compound designed for overhead application." },
      { step: 4, title: "Multi-Coat Finish", description: "Thin coats applied and fully dried between applications — no shortcuts that cause sag." },
      { step: 5, title: "Texture & Paint", description: "Ceiling texture matched (smooth, orange peel, or knockdown) and painted to blend." },
    ],
    features: [
      "Proper staging for any ceiling height",
      "Overhead-rated compound — no sag during drying",
      "Correct tape for lasting adhesion on ceilings",
      "Matching ceiling texture — smooth or sprayed",
      "Paint matched so repair zone is invisible",
      "Floor and furniture protection throughout",
    ],
    benefits: [
      "Invisible repair — no seam line visible from any angle",
      "Proper technique prevents sagging or re-cracking",
      "We handle the access safely — no ladder risk for you",
      "Any ceiling height — standard to vaulted",
      "Same-day completion on most ceiling cracks",
    ],
    faqs: [
      { question: "What causes cracks along ceiling drywall seams?", answer: "Ceiling seam cracks are usually caused by inadequate original taping, seasonal temperature cycling, or minor structural deflection as floor joists above flex under load. In Utah's low-humidity winters, wood framing shrinks, pulling drywall away from joints — the fix is to open the seam, replace the tape if it has failed, and apply fresh compound in thin coats." },
      { question: "Is a ceiling crack a sign of a serious structural problem?", answer: "Most ceiling cracks are cosmetic — they're at drywall seams resulting from normal movement and original installation quality. However, a crack that runs across the middle of a ceiling panel (not along a seam), is accompanied by a visible sag, or widens rapidly may indicate a structural issue, and we'll tell you honestly what we see." },
      { question: "Can you match popcorn or textured ceiling finishes?", answer: "Yes. We carry the tools and materials to replicate popcorn, orange peel, knockdown, and smooth ceiling finishes. Matching popcorn on older ceilings requires testing material density before application, and if the texture can't be matched exactly we'll discuss options upfront." },
    ],
  },
  {
    slug: "corner-crack-repair",
    parentSlug: "crack-repair",
    categorySlug: "drywall-repair",
    title: "Corner & Seam Crack Repair",
    metaTitle: "Corner Crack Repair Utah | Drywall Seam Repair | Immaculate Drywall",
    metaDescription: "Corner bead and drywall seam crack repair in Utah County and Salt Lake County. Failing corner bead, seam tape lifting, and butt joint cracks fixed professionally.",
    fullDescription:
      "Corner cracks — along exterior corners, inside corners, and wall-to-ceiling joints — result from impact damage to corner bead, failing original tape, or ongoing settling movement. A cracked or dented corner bead can't be fixed with compound alone: we replace damaged bead, re-tape failing seams, and apply compound to create corners that are sharp, straight, and crack-resistant.",
    process: [
      { step: 1, title: "Diagnose the Source", description: "We determine whether the crack is from a damaged corner bead, failed tape, or ongoing movement." },
      { step: 2, title: "Remove Failing Material", description: "Damaged corner bead or lifted tape is removed back to a solid substrate." },
      { step: 3, title: "Install New Bead or Tape", description: "New metal or vinyl corner bead is installed and secured, or fresh tape is embedded in compound." },
      { step: 4, title: "Compound & Sand", description: "Multiple coats of compound are applied and feathered to match the original profile." },
      { step: 5, title: "Texture & Paint", description: "Matching texture applied and paint blended — the corner looks factory-new." },
    ],
    features: [
      "Corner bead replaced when damaged — not just patched over",
      "Proper tape removal and re-embedding",
      "Flexible compound for wall-movement joints",
      "Sharp, straight corners on completion",
      "Texture matched to surrounding wall",
      "Impact-resistant options available for high-traffic corners",
    ],
    benefits: [
      "Addresses root cause — cracked bead replaced, not hidden",
      "Sharp, professional corners after repair",
      "Longer-lasting result than surface-only treatment",
      "Invisible repair — corner looks original",
      "Available for inside and outside corners",
    ],
    faqs: [
      { question: "Why do corners crack more than the middle of walls?", answer: "Exterior wall corners use metal or vinyl corner bead that is nailed or screwed to the framing — if the bead shifts from impact or settling, the compound over it cracks. Inside corners and wall-ceiling joints use paper or fiberglass tape that can lift if it wasn't properly embedded in the original application. We fix both by removing the failed material and starting fresh." },
      { question: "Can you make a corner look straight again after impact damage?", answer: "Yes. If an exterior corner was dented by furniture or impact, the metal bead beneath may be bent. We remove the damaged section, install new bead, and compound to the original sharp profile — on completion the corner will be arrow-straight." },
      { question: "How long does a corner repair take?", answer: "Corner repairs typically take 1–3 hours depending on the length and number of corners affected. If we're replacing a full floor-to-ceiling corner bead it's toward the higher end, but most corner repairs are completed same-day including texture and paint." },
    ],
  },

  // ── water-damage-repair ───────────────────────────────────────────────────────
  {
    slug: "water-stain-repair",
    parentSlug: "water-damage-repair",
    categorySlug: "drywall-repair",
    title: "Water Stain Repair",
    metaTitle: "Water Stain Repair Utah | Ceiling & Wall Water Stains | Immaculate Drywall",
    metaDescription: "Water stain repair in Utah County and Salt Lake County. Ceiling and wall water stains primed and restored — we confirm the source is fixed before we repair.",
    fullDescription:
      "Water stains on ceilings and walls indicate that moisture reached the drywall — which can compromise the paper facing and create mold conditions if not fully addressed. We probe the drywall for softness, confirm the leak source has been repaired, apply stain-blocking primer to prevent bleed-through, and restore the texture and paint so the stain is gone completely and the wall is structurally sound.",
    process: [
      { step: 1, title: "Assess the Damage", description: "We probe the stained area to determine if the drywall core or facing is compromised — soft drywall must be replaced, not painted." },
      { step: 2, title: "Confirm Source is Fixed", description: "We verify the water source (roof, plumbing, HVAC) has been repaired before any cosmetic work." },
      { step: 3, title: "Stain-Block Prime", description: "A shellac or oil-based stain-blocking primer is applied to seal tannins so the stain doesn't bleed through paint." },
      { step: 4, title: "Compound & Texture", description: "If the surface texture was disturbed by moisture, we repair and re-texture to match the surrounding area." },
      { step: 5, title: "Paint & Match", description: "Color-matched paint is applied and blended — the stain location is indistinguishable from the surrounding wall." },
    ],
    features: [
      "Drywall probed for hidden softness — no guessing",
      "Source confirmation before cosmetic repair",
      "Shellac-based stain block — prevents bleed-through",
      "Texture restored if moisture caused surface damage",
      "Paint matched and blended — no ring visible",
      "Honest recommendation if replacement is needed",
    ],
    benefits: [
      "Stain won't bleed through — proper primer used",
      "No second-guessing the leak status — we confirm",
      "Protects against mold development from ignored moisture",
      "Single visit for most water stain repairs",
      "Honest assessment — we won't cover over wet drywall",
    ],
    faqs: [
      { question: "Can I just paint over a water stain?", answer: "Not with regular paint — the tannins and minerals in water stains bleed through standard latex paint, even after multiple coats. You need a shellac or oil-based stain-blocking primer first, and more importantly, you need to confirm the drywall isn't still wet or structurally compromised before painting over it." },
      { question: "How do you know if the drywall needs to be replaced vs. just primed and painted?", answer: "We probe the stained area with a moisture meter and physically press the surface. Drywall that got wet and fully dried out can often be primed and repainted, but drywall that is still soft, crumbling, or shows mold growth must be replaced — we always recommend the honest course of action." },
      { question: "Do I need to have the leak fixed before you come out?", answer: "Yes — always. Repairing a water stain before the source leak is fixed is a waste of money, because the stain will return and the drywall may become compromised again. If you're not sure the leak is fixed, tell us and we'll assess whether active moisture is present before doing any cosmetic work." },
    ],
  },
  {
    slug: "flood-cut-repair",
    parentSlug: "water-damage-repair",
    categorySlug: "drywall-repair",
    title: "Flood Cut Repair",
    metaTitle: "Flood Cut Drywall Repair Utah | Water Damage Restoration | Immaculate Drywall",
    metaDescription: "Flood cut drywall repair in Utah County and Salt Lake County. Replace drywall removed after flooding or burst pipes — hang, tape, texture, and paint. Call (720) 885-2838.",
    fullDescription:
      "After a flood or burst pipe, remediation companies perform a flood cut — removing drywall 12–24 inches above the water line to expose the framing for drying. Once the structure is cleared, we hang new drywall in the open section, tape and finish the seams, match the existing texture, and paint — restoring your home to its pre-damage condition. We work with insurance timelines and can provide documentation for adjusters when needed.",
    process: [
      { step: 1, title: "Verify Clearance", description: "We confirm the remediation company has cleared the structure as dry before any new drywall is installed." },
      { step: 2, title: "Measure & Cut Panels", description: "New drywall is measured, cut to fit the open section, and screwed to the exposed framing." },
      { step: 3, title: "Tape the Seams", description: "The horizontal seam between new and existing drywall is taped and mudded in multiple coats." },
      { step: 4, title: "Sand & Prime", description: "New drywall is primed before texture to prevent hot spots." },
      { step: 5, title: "Texture & Paint", description: "Existing texture matched and paint applied — the flood cut line is invisible in the finished wall." },
    ],
    features: [
      "Works with remediation company clearance timelines",
      "Hang new drywall in any flood cut configuration",
      "Proper priming of new board before texture",
      "Seam tape and multiple compound coats for flat joint",
      "Texture matched to existing wall style",
      "Insurance documentation provided on request",
    ],
    benefits: [
      "Familiar with insurance repair timelines and documentation",
      "Complete restoration — not just patching the cut line",
      "Coordinate directly with adjuster when needed",
      "New drywall — not patch material over old board",
      "Fast scheduling to minimize displacement time",
    ],
    faqs: [
      { question: "How long after a flood can you repair the drywall?", answer: "We can't install new drywall until the remediation company has cleared the structure as dry — typically 3–7 days after the flood cut depending on the extent of water damage. Installing drywall over wet framing traps moisture and causes mold, so we wait for the official clearance before scheduling." },
      { question: "Do you work with insurance companies for flood cut repairs?", answer: "Yes. We're experienced with insurance repair documentation — line items, scope of work descriptions, and photo documentation. We can work directly with your adjuster or restoration coordinator and price fairly within insurance scopes." },
      { question: "Can you make the flood cut seam invisible?", answer: "Yes — that's the goal. The horizontal seam between new and existing drywall is taped, mudded in multiple coats, sanded flat, textured, and painted to match the surrounding wall. When done correctly, you cannot find the seam in the finished wall even in strong raking light." },
    ],
  },
  {
    slug: "ceiling-water-damage",
    parentSlug: "water-damage-repair",
    categorySlug: "drywall-repair",
    title: "Ceiling Water Damage Repair",
    metaTitle: "Ceiling Water Damage Repair Utah | Immaculate Drywall",
    metaDescription: "Ceiling water damage repair in Utah County and Salt Lake County. Soft, stained, or sagging ceiling drywall replaced and restored. Texture matched. Call (720) 885-2838.",
    fullDescription:
      "Ceiling water damage from roof leaks, upstairs plumbing failures, or HVAC condensation lines causes wet drywall to lose structural integrity quickly — it sags, separates from tape, and creates mold risk if left in place. We remove all compromised ceiling drywall, confirm the moisture source has been addressed, install new board, and restore the ceiling texture and paint to match. Sagging or soft ceiling drywall should never be left in place.",
    process: [
      { step: 1, title: "Assess Extent of Damage", description: "We probe the ceiling to determine how far water traveled — damage often extends beyond the visible stain." },
      { step: 2, title: "Remove Compromised Drywall", description: "All soft, stained, or mold-affected ceiling drywall is removed — not just the stained face." },
      { step: 3, title: "Hang New Ceiling Board", description: "New 5/8\" ceiling drywall is hung and screwed to joists — properly supported throughout." },
      { step: 4, title: "Tape, Mud & Sand", description: "New seams are taped and mudded in multiple overhead coats with drying time between applications." },
      { step: 5, title: "Texture & Paint", description: "Ceiling texture matched — smooth, popcorn, orange peel — and painted to blend with the surrounding ceiling." },
    ],
    features: [
      "All compromised board removed — not just stained surface",
      "Proper 5/8\" ceiling board for overhead integrity",
      "Safe staging for any ceiling height",
      "Overhead compound formula — won't sag during curing",
      "Ceiling texture matched precisely",
      "Paired with stain-block primer before paint",
    ],
    benefits: [
      "Safe removal — compromised ceiling won't fall",
      "Full replacement — not cosmetic treatment over damaged board",
      "Invisible result — texture and paint matched completely",
      "Eliminates mold risk from wet drywall",
      "Typically completed same-day for standard ceiling sections",
    ],
    faqs: [
      { question: "Is it safe to leave a water-stained ceiling as-is?", answer: "It depends on whether the drywall is still structurally sound. A stain from a leak that dried out completely, where the drywall is still firm, can often be primed and repainted. But a ceiling that is soft, bubbling, or shows any sign of sagging is a safety concern — wet ceiling drywall can separate from the screws and fall." },
      { question: "How do you match a textured ceiling after replacing a section?", answer: "We identify the existing texture type — smooth, orange peel, knockdown, or popcorn — then apply the same texture method to the new board and blend the edges so there's no visible transition. For very old or unusual textures, we'll test-spray on a sample piece first." },
      { question: "What causes ceiling water damage in Utah homes?", answer: "The most common causes are roof leaks after heavy snow or ice dam events, upstairs bathroom plumbing failures, HVAC condensate line clogs, and water heater leaks from the floor above — we see a spike in ceiling repair calls every spring as mountain snow loads melt." },
    ],
  },
  {
    slug: "mold-damaged-drywall",
    parentSlug: "water-damage-repair",
    categorySlug: "drywall-repair",
    title: "Mold-Damaged Drywall Removal",
    metaTitle: "Mold Damaged Drywall Removal Utah | Immaculate Drywall Repair",
    metaDescription: "Mold-damaged drywall removal and replacement in Utah County and Salt Lake County. Remove, replace, and restore walls with visible mold damage. Call (720) 885-2838.",
    fullDescription:
      "Mold on drywall cannot be treated — it must be removed, because the paper facing is an ideal food source for mold spores and no amount of bleach or anti-mold paint will stop established growth. We remove all affected drywall, dispose of it safely, allow the framing to dry fully, and then restore the wall with new drywall, tape, texture, and paint. For extensive mold situations, we coordinate with certified remediation professionals before closing up the wall.",
    process: [
      { step: 1, title: "Assess the Extent", description: "We determine the full affected area — mold often extends beyond what's visible on the surface." },
      { step: 2, title: "Safe Removal", description: "Affected drywall is cut out and bagged for disposal — we don't disturb mold unnecessarily." },
      { step: 3, title: "Frame Inspection", description: "Exposed framing is inspected for mold penetration — significant framing mold requires a remediation specialist." },
      { step: 4, title: "Install New Drywall", description: "After the area is cleared and dry, new drywall is hung — moisture-resistant board in bathrooms and basements." },
      { step: 5, title: "Tape, Texture & Paint", description: "Seams taped, texture matched, and paint applied — room is restored to its original condition." },
    ],
    features: [
      "Full removal of all mold-affected drywall",
      "Safe disposal — no airborne spore spread during removal",
      "Moisture-resistant board in wet-area applications",
      "Coordination with remediation specialists for major cases",
      "Texture and paint matched after replacement",
      "Advice on preventing recurrence",
    ],
    benefits: [
      "Mold eliminated — not just treated or hidden",
      "Safe removal process minimizes airborne exposure",
      "Correct board selection for wet areas",
      "Full restoration — room looks like new when done",
      "Honest referral if mold scope exceeds drywall replacement",
    ],
    faqs: [
      { question: "Can mold on drywall be cleaned rather than removed?", answer: "No — not safely or permanently. Mold penetrates the paper facing and gypsum of drywall, and even after surface cleaning, spores remain embedded and will regrow when conditions permit. The only effective solution is removing the affected drywall entirely and replacing it with new board." },
      { question: "Do you handle the mold remediation or just the drywall replacement?", answer: "We handle the drywall removal and replacement. For small, isolated patches of mold on drywall — a few square feet — we can remove the affected board as part of our normal process. For more extensive mold growth that has reached the framing or insulation, we'll coordinate with or refer you to a certified mold remediation company first." },
      { question: "What type of drywall do you install in areas that had mold damage?", answer: "In areas prone to moisture — bathrooms, laundry rooms, basements — we install moisture-resistant (green board or purple board) drywall or cement board for tile areas. We also discuss vapor barriers and ventilation improvements as preventive measures." },
    ],
  },

  // ── texture-matching ──────────────────────────────────────────────────────────
  {
    slug: "knockdown-texture",
    parentSlug: "texture-matching",
    categorySlug: "texture-finishing",
    title: "Knockdown Texture Matching",
    metaTitle: "Knockdown Texture Matching Utah | Immaculate Drywall Repair",
    metaDescription: "Knockdown texture matching in Utah County and Salt Lake County. Seamless knockdown texture applied to repaired areas — invisible blend with existing walls. Call (720) 885-2838.",
    fullDescription:
      "Knockdown texture — one of the most common wall finishes in Utah homes built between the 1980s and 2010s — is applied by spraying joint compound and then flattening the peaks with a trowel, and it comes in a wide range of splatter sizes and trowel pressures that make it one of the harder textures to match. Our crews work exclusively with drywall texture and have matched thousands of knockdown patterns across Utah County and Salt Lake County, always testing on a sample board before touching your wall.",
    process: [
      { step: 1, title: "Analyze the Pattern", description: "We study the surrounding knockdown texture — splatter size, trowel angle, and density — to plan our replication." },
      { step: 2, title: "Prime the Patch", description: "The repaired area is primed so compound doesn't dry too fast and the texture matches the existing sheen." },
      { step: 3, title: "Test Spray", description: "We spray a test board and knockdown — comparing to the wall texture before applying to your surface." },
      { step: 4, title: "Apply & Knock Down", description: "Compound is sprayed at the correct pressure and density, then knocked down with a trowel to match your existing pattern." },
      { step: 5, title: "Paint to Blend", description: "After drying, paint is applied and feathered — the texture transition is invisible." },
    ],
    features: [
      "Test spray on sample board before wall application",
      "Adjustable splatter size and trowel pressure",
      "Matches light, medium, and heavy knockdown patterns",
      "Correct primer before texture — no hot spots",
      "Paint feathered for seamless transition",
      "Works on wall and ceiling knockdown texture",
    ],
    benefits: [
      "Invisible texture match — tested before applying",
      "Works on any knockdown density from 1980s to present",
      "Same-day repair including texture and paint",
      "No need to re-texture the entire wall",
      "Third-generation texture expertise",
    ],
    faqs: [
      { question: "Why is knockdown texture so hard to match?", answer: "Knockdown texture varies significantly based on sprayer pressure, compound consistency, drying time, and how the craftsman applies the trowel — two walls done the same day by the same crew can look slightly different. Matching an existing pattern requires replicating all of those variables, which is why we test on a sample board before touching your wall." },
      { question: "Can you match heavy knockdown texture from the 1980s and 1990s?", answer: "Yes — we see a lot of heavy knockdown in Utah homes from that era. Older knockdown was applied thicker with larger splatter and deeper trowel impressions than modern application, and we carry the right compound formulas and adjust our sprayer settings to replicate the heavier, coarser pattern." },
      { question: "Do I have to repaint the entire wall after a texture match?", answer: "No — and we avoid that whenever possible. We apply paint over just the repaired and re-textured area, feathering outward to blend with the existing paint. If your paint has faded significantly over time, we'll discuss options upfront." },
    ],
  },
  {
    slug: "orange-peel-texture",
    parentSlug: "texture-matching",
    categorySlug: "texture-finishing",
    title: "Orange Peel Texture Matching",
    metaTitle: "Orange Peel Texture Matching Utah | Immaculate Drywall Repair",
    metaDescription: "Orange peel texture matching in Utah County and Salt Lake County. Fine, medium, and heavy orange peel sprayed and matched to your existing walls. Same-day service.",
    fullDescription:
      "Orange peel texture — named for its resemblance to the skin of an orange — is applied entirely by spray gun without troweling, with the key variables being compound consistency, air pressure, and nozzle size to produce fine, medium, or heavy patterns. Getting the match right requires calibrating spray equipment to the existing texture, which is why a patch sprayed by a non-specialist almost always looks noticeably different — our crews calibrate and test before every orange peel application.",
    process: [
      { step: 1, title: "Assess Pattern Size", description: "We classify the orange peel as fine, medium, or heavy and note the overall density of the existing texture." },
      { step: 2, title: "Calibrate Equipment", description: "Spray gun pressure and nozzle size are set and tested on a scrap board to match the existing pattern." },
      { step: 3, title: "Prime the Surface", description: "Repair area is primed to prevent the drywall from absorbing compound too quickly." },
      { step: 4, title: "Spray & Dry", description: "Orange peel compound is applied at the calibrated settings — the pattern is inspected before it fully sets." },
      { step: 5, title: "Paint & Blend", description: "Paint applied over the textured area and feathered outward for a seamless result." },
    ],
    features: [
      "Fine, medium, and heavy orange peel all matched",
      "Calibrated spray settings tested before wall application",
      "Correct primer to prevent absorption variation",
      "Consistent density across the patched area",
      "Paintable within hours of application",
      "Ceiling and wall orange peel both available",
    ],
    benefits: [
      "Matched texture — no obvious patch zone",
      "Equipment calibrated per wall — not guessed",
      "Works for any orange peel density",
      "Same-day repair including texture and paint",
      "Professional result where DIY spray cans always fail",
    ],
    faqs: [
      { question: "Why does DIY orange peel spray can texture never match?", answer: "Spray can products apply at a fixed pressure with a fixed compound consistency — the result is almost always a noticeably different pattern from what's on your wall. Matching requires the same calibrated equipment control that was used in the original application, which is why we test before applying to your wall." },
      { question: "Can orange peel texture be applied to ceilings?", answer: "Yes. Orange peel is very common on ceilings in Utah homes, and ceiling application requires the same calibration as walls, plus adjustments for compound consistency to prevent dripping before it sets. We work overhead with proper staging and the right compound formula." },
      { question: "How long does orange peel texture take to dry before paint?", answer: "Orange peel texture typically dries to the touch within 30–60 minutes in Utah's low-humidity climate and is paintable within 2–4 hours. We monitor the drying condition and apply paint when the texture is fully set so it doesn't deform under the roller." },
    ],
  },
  {
    slug: "skip-trowel-texture",
    parentSlug: "texture-matching",
    categorySlug: "texture-finishing",
    title: "Skip Trowel Texture Matching",
    metaTitle: "Skip Trowel Texture Matching Utah | Immaculate Drywall Repair",
    metaDescription: "Skip trowel texture matching in Utah County and Salt Lake County. Hand-applied skip trowel matched to your existing walls — no visible patch. Call (720) 885-2838.",
    fullDescription:
      "Skip trowel is a hand-applied texture where joint compound is applied in thin, irregular skips across the wall with a curved trowel, leaving textured high points and smooth low areas — and because it's applied entirely by hand, no two walls look exactly alike. Our craftsmen vary their stroke pressure, compound load, and skip pattern to replicate your existing texture closely enough that the repair is undetectable, even on walls with unusual or highly irregular patterns.",
    process: [
      { step: 1, title: "Study the Pattern", description: "We closely examine the surrounding skip trowel — size of skips, thickness, density, and any directional pattern." },
      { step: 2, title: "Prime the Repair Area", description: "Surface primed to prevent compound from drying too fast at the patch edges." },
      { step: 3, title: "Practice Application", description: "For unusual or highly irregular patterns, we test on a sample board first." },
      { step: 4, title: "Hand-Apply Texture", description: "Compound is troweled on with the matching skip pattern — edge of the texture feathers into the surrounding area." },
      { step: 5, title: "Paint & Inspect", description: "Paint applied and the area is inspected at multiple angles to confirm the match is invisible." },
    ],
    features: [
      "Hand-applied — matched by skill, not equipment",
      "Adapts to any skip pattern density and size",
      "Feathered into surrounding texture at edges",
      "Works on partial wall repairs — no full-wall re-do needed",
      "Test board available for unusual patterns",
      "Third-generation handcraft skill",
    ],
    benefits: [
      "Closest possible match to a hand-applied texture",
      "No full wall re-texture needed for small repairs",
      "Experienced craftsmen — not automated equipment",
      "Invisible result for most skip trowel patterns",
      "Honest conversation if pattern is too irregular to match",
    ],
    faqs: [
      { question: "Can any texture applicator match skip trowel?", answer: "No — skip trowel is one of the most skill-dependent textures in drywall finishing. It's entirely hand-applied, and the result depends on the craftsman's technique, compound load, and trowel angle. Our crews have applied skip trowel on hundreds of Utah homes and can match most patterns with high accuracy." },
      { question: "What if the skip trowel in my home is an older, heavy pattern?", answer: "Older Utah homes — especially from the 1990s — often have heavier skip trowel with larger, thicker skips and more pronounced high points. These are actually somewhat easier to match than modern light skip trowel because the pattern is more forgiving of slight variation, and we adjust our compound load and technique accordingly." },
      { question: "Do you have to re-texture the entire wall for a skip trowel repair?", answer: "No. For repairs up to about 3 feet in diameter, we can feather the new texture into the existing skip pattern so the transition is invisible. For very large repairs taking up most of a wall panel, we may recommend re-doing the full panel for the cleanest result, and we'll discuss that with you before proceeding." },
    ],
  },
  {
    slug: "smooth-texture-match",
    parentSlug: "texture-matching",
    categorySlug: "texture-finishing",
    title: "Smooth / Flat Finish Matching",
    metaTitle: "Smooth Drywall Finish Utah | Level 5 Finish | Immaculate Drywall Repair",
    metaDescription: "Smooth and flat drywall finish matching in Utah County and Salt Lake County. Level 4 and Level 5 finish repair that blends invisibly with existing smooth walls.",
    fullDescription:
      "Smooth walls are the most demanding finish to repair because any imperfection is amplified under raking light — there's no texture to hide behind. A smooth wall repair requires skimming the patch area flat, feathering compound thin and wide, sanding progressively finer, and applying a skim coat across the full repair zone so there are no perceptible transitions. We specialize in Level 4 and Level 5 smooth finish repair for premium homes, condos, and modern builds.",
    process: [
      { step: 1, title: "Prime the Patch", description: "Bare drywall is sealed with PVA primer so compound doesn't shrink unevenly." },
      { step: 2, title: "Skim Coat — Round 1", description: "A thin skim coat is applied over the repair and feathered wide — dried completely before the next coat." },
      { step: 3, title: "Sand & Inspect", description: "Each coat is block-sanded under light to reveal any imperfections before the next application." },
      { step: 4, title: "Skim Coat — Round 2", description: "Second skim coat fills any remaining low spots and extends the feathering further into the surrounding wall." },
      { step: 5, title: "Final Sand & Prime", description: "Final sanding with fine-grit paper and a topping prime — wall is ready for finish paint." },
    ],
    features: [
      "Level 4 and Level 5 smooth finish capability",
      "PVA prime on bare drywall — no shrinkage hot spots",
      "Multiple skim coats — no shortcuts",
      "Block sanding under raking light between coats",
      "Wide feathering — transition invisible under any light",
      "Topping prime before final paint for even sheen",
    ],
    benefits: [
      "Invisible repair even under strong raking light",
      "Proper technique — no visible seam or lap mark",
      "Suitable for premium and modern home finishes",
      "Result holds up to close inspection and direct lighting",
      "One crew — no need to hire separate skim coat specialist",
    ],
    faqs: [
      { question: "Why are smooth wall repairs harder than textured wall repairs?", answer: "With textured walls, minor imperfections are hidden by the texture. Smooth walls have no such camouflage — every slight ridge, lap mark, or uneven transition is visible especially under raking light from windows or track lighting. Smooth finish repair requires more coats, more precise sanding, and wider feathering." },
      { question: "What is a Level 5 finish and do you do it?", answer: "A Level 5 finish is the highest quality drywall finish — a skim coat applied over the entire surface of the drywall, not just the joints and fasteners, creating a completely uniform surface that shows no joint lines or texture variation under any lighting. Yes, we apply Level 5 finish to individual panels or full rooms." },
      { question: "Can you match a smooth finish repair without repainting the whole wall?", answer: "Sometimes. If the existing paint is in good condition and the color is a close match, we can feather paint outward and avoid a visible transition. But smooth walls are particularly sensitive to sheen variation, and for premium smooth finish rooms, full wall repainting often gives the cleanest result — we'll be honest about that upfront." },
    ],
  },

  // ── new-drywall-installation ───────────────────────────────────────────────
  {
    slug: "room-drywall-install",
    parentSlug: "new-drywall-installation",
    categorySlug: "drywall-installation",
    title: "Full Room Drywall Install",
    metaTitle: "Full Room Drywall Installation Utah | Immaculate Drywall",
    metaDescription: "Full room drywall installation in Utah County and Salt Lake County. Hang, tape, mud, and finish for additions, room conversions, and new builds. Free estimates.",
    fullDescription:
      "A full room drywall installation is a multi-day project requiring precise measurement, proper board layout, and careful taping and finishing to achieve a paint-ready result. We hang panels in the correct orientation, stagger seams, tape all seams and corners, and apply multiple coats of compound with sanding between coats — delivering a paint-ready room, or we can handle texture and paint to complete the space entirely.",
    process: [
      { step: 1, title: "Measurement & Layout", description: "We measure the room, plan the board layout to minimize seams, and calculate materials accurately." },
      { step: 2, title: "Hang Ceiling First", description: "Ceiling panels are hung first — correctly supported at all edges and field points." },
      { step: 3, title: "Hang Walls", description: "Wall panels are hung and screwed on correct spacing — butt joints staggered from row to row." },
      { step: 4, title: "Tape & Mud", description: "All seams, corners, and fasteners taped and mudded in a minimum of three coats with full drying between coats." },
      { step: 5, title: "Sand & Prime Ready", description: "Final sanding leaves a smooth surface — texture applied if specified, or room is delivered paint-ready." },
    ],
    features: [
      "Ceiling panels hung first for correct support",
      "Staggered butt joints to prevent long seam cracks",
      "Minimum three coats on all seams and fasteners",
      "Correct corner bead on all outside corners",
      "Accessible and standard ceiling heights both available",
      "Moisture-resistant board in bathrooms and basements",
    ],
    benefits: [
      "Paint-ready result — no additional finishing needed",
      "Correct installation prevents seam cracking over time",
      "One crew handles hang, tape, and finish",
      "Licensed and insured — proper documentation available",
      "Optional texture and paint to deliver a complete room",
    ],
    faqs: [
      { question: "How long does a full room drywall installation take?", answer: "A standard bedroom takes 2–3 days: one day to hang, and 1–2 days to tape and finish with proper drying time between coats. Larger rooms or rooms with high ceilings take longer, and we give you a timeline before starting so you know exactly when the room will be ready." },
      { question: "Do you supply the drywall or do I need to have it delivered?", answer: "We handle material procurement and delivery — you don't need to coordinate a separate drywall order. We calculate the correct quantity, select the right board type for the application, and include materials in our project quote." },
      { question: "Can you match the texture in my existing rooms after installation?", answer: "Yes — texture matching from room to room is one of our strengths. After the drywall is finished and primed, we apply texture to match your existing rooms so the new space blends seamlessly, carrying tools for all common Utah texture types: knockdown, orange peel, skip trowel, and smooth." },
    ],
  },
  {
    slug: "basement-drywall",
    parentSlug: "new-drywall-installation",
    categorySlug: "drywall-installation",
    title: "Basement Drywall Installation",
    metaTitle: "Basement Drywall Installation Utah | Finishing | Immaculate Drywall",
    metaDescription: "Basement drywall installation in Utah County and Salt Lake County. Framed basement walls drywalled, taped, finished, and textured. Moisture-resistant board where needed.",
    fullDescription:
      "Finishing a basement is one of the highest-value home improvements in Utah, and drywall is the phase that transforms a framed shell into livable space. We hang, tape, and finish basement drywall to the same standard as above-grade rooms — using moisture-resistant board on exterior walls as a precaution against Utah's occasional basement moisture events — and handle ceiling, soffits, and stairwells as part of the scope.",
    process: [
      { step: 1, title: "Assess the Framing", description: "We verify framing is complete, blocking is in place for accessories, and rough-in inspections are done." },
      { step: 2, title: "Select Board Type", description: "Standard 1/2\" board for interior partitions; moisture-resistant board on exterior concrete-adjacent walls." },
      { step: 3, title: "Hang & Screw", description: "Panels hung on walls and ceiling — ceiling first, walls second, on correct framing spacing." },
      { step: 4, title: "Tape & Mud", description: "All seams and fasteners taped and finished in multiple coats — stairwells and soffits included." },
      { step: 5, title: "Sand & Deliver", description: "Final sand, ready for texture and paint — or we complete those phases and deliver a finished basement." },
    ],
    features: [
      "Moisture-resistant board on exterior walls",
      "Standard board for interior basement partitions",
      "Ceiling drywall included — not just walls",
      "Stairwell and soffit drywall handled",
      "Proper finishing at window wells and egress openings",
      "Optional texture and paint for complete delivery",
    ],
    benefits: [
      "Livable finish — not just closed walls",
      "Moisture precaution built in on exterior walls",
      "Complete basement phase from hang to paint-ready",
      "Fast timeline — most basements done in one week",
      "Licensed and insured — permit documentation available",
    ],
    faqs: [
      { question: "What type of drywall should be used in a basement?", answer: "For interior basement partitions between rooms and around utility areas, standard 1/2\" drywall is fine. For walls directly against the concrete foundation or within a few feet of exterior grade, we use moisture-resistant (green or purple board) as a precaution, and bathrooms in basements get cement board or purple board behind tile." },
      { question: "Do you do the ceiling drywall in basements as well?", answer: "Yes — basement ceiling drywall is included in our installation. Basement ceilings often have mechanical systems running across them (HVAC ducts, plumbing, electrical), requiring precise cuts and soffits to conceal them, and we handle all of these details as part of the scope." },
      { question: "Do I need permits for basement drywall installation?", answer: "In most Utah cities, finishing a basement requires a building permit. The drywall phase usually requires a framing inspection sign-off before board is hung, and we work within whatever permit process your city requires and can provide documentation of our work for inspection purposes." },
    ],
  },
  {
    slug: "garage-drywall",
    parentSlug: "new-drywall-installation",
    categorySlug: "drywall-installation",
    title: "Garage Drywall Installation",
    metaTitle: "Garage Drywall Installation Utah | Fire-Rated Drywall | Immaculate Drywall",
    metaDescription: "Garage drywall installation in Utah County and Salt Lake County. Fire-rated 5/8\" Type X board on garage-to-house walls. Hang, tape, and finish. Call (720) 885-2838.",
    fullDescription:
      "Garage drywall has one critical requirement that separates it from other installations: the wall and ceiling shared between the garage and living space must be fire-rated. Utah building code requires 5/8\" Type X drywall on garage-to-house walls and ceilings — a fire-resistant board that provides a 1-hour fire separation. We install fire-rated board correctly on the code-required surfaces, standard board on other garage walls, and tape and finish to a paint-ready result.",
    process: [
      { step: 1, title: "Identify Code Surfaces", description: "We identify which garage surfaces require fire-rated board — typically the wall and ceiling adjacent to living space." },
      { step: 2, title: "Hang Fire-Rated Board", description: "5/8\" Type X drywall is hung on code-required surfaces with correct screw spacing and edge support." },
      { step: 3, title: "Hang Standard Board", description: "Other garage walls receive standard 1/2\" board — finish-grade on insulated walls, utility-grade on uninsulated if specified." },
      { step: 4, title: "Tape & Finish", description: "All seams and fasteners taped and finished — utility-grade finish or paint-ready, depending on your goal." },
      { step: 5, title: "Paint Ready or Primed", description: "Garage drywall is delivered primer-ready — we apply paint if requested." },
    ],
    features: [
      "5/8\" Type X fire-rated board on code surfaces",
      "Correct screw spacing for fire-rated assembly",
      "Standard board on non-rated garage walls",
      "Tape and finish to paint-ready standard",
      "Permit-compliant installation",
      "Insulation coordination if adding before board",
    ],
    benefits: [
      "Code-compliant fire separation — no failed inspections",
      "Correct board type selection — no shortcuts",
      "Taped and finished — not just hung",
      "Permits and inspections supported",
      "One crew for hang, tape, and finish",
    ],
    faqs: [
      { question: "What type of drywall is required in a garage?", answer: "Utah building code requires 5/8\" Type X (fire-rated) drywall on all walls and ceilings shared between the garage and living space — including the door wall, any shared ceiling, and any wall adjacent to a bedroom. Standard 1/2\" board is acceptable on exterior garage walls that don't adjoin living space." },
      { question: "Does garage drywall need to be taped and finished?", answer: "Code doesn't require a finish-coat level of tape and mud in a garage — it just requires the board to be hung and the joints taped. However, if you're planning to paint the garage, a finish-grade tape and mud job looks significantly better and holds paint more evenly, and we'll discuss the finish level you want and price accordingly." },
      { question: "Can garage drywall be installed with an epoxy or painted concrete floor already in place?", answer: "Yes. We set up proper floor protection and work carefully around finished floors and existing garage equipment, and we stage our board delivery to minimize any impact on your garage during the installation process." },
    ],
  },

  // ── drywall-patching ──────────────────────────────────────────────────────────
  {
    slug: "ceiling-patch-repair",
    parentSlug: "drywall-patching",
    categorySlug: "drywall-repair",
    title: "Ceiling Patch Repair",
    metaTitle: "Ceiling Patch Repair Utah | Immaculate Drywall Repair",
    metaDescription: "Ceiling patch repair in Utah County and Salt Lake County. Access holes, plumbing cutouts, and damaged ceiling sections patched, textured, and painted. Call (720) 885-2838.",
    fullDescription:
      "Ceiling patches are required after plumber and electrician access cuts, HVAC damper installations, and any removal of ceiling fixtures that left drywall damage behind. We cut the damaged section to clean edges, fit and secure new drywall with proper backing from joists, tape and finish the seams, and match the ceiling texture and paint so the patch is invisible overhead. All ceiling work is done with safe, proper staging — never just a ladder.",
    process: [
      { step: 1, title: "Cut to Clean Edges", description: "The access hole or damaged area is cut to a clean rectangle, exposing joist edges for solid support." },
      { step: 2, title: "Back & Hang", description: "New drywall is fitted with backing on unsupported edges and screwed flush to the existing ceiling." },
      { step: 3, title: "Tape & Mud Seams", description: "All seams are taped and mudded in multiple overhead coats with proper drying time." },
      { step: 4, title: "Sand & Prime", description: "New board is primed before texture to prevent absorption variations." },
      { step: 5, title: "Texture & Paint", description: "Ceiling texture matched — smooth, orange peel, or knockdown — and painted to blend completely." },
    ],
    features: [
      "Proper joist-backed installation — no flex or sag",
      "Overhead-rated compound for ceiling seams",
      "Primed new board before texture application",
      "Ceiling texture matched precisely",
      "Safe staging for all ceiling heights",
      "Floor and furniture protection throughout",
    ],
    benefits: [
      "Invisible result overhead — no visible patch outline",
      "Structurally sound — properly backed to joists",
      "Correct overhead compound — won't sag during curing",
      "One visit for patch, texture, and paint",
      "Handles any size access hole from small to large",
    ],
    faqs: [
      { question: "Can ceiling patches from plumbing or electrical access be made invisible?", answer: "Yes — a ceiling patch done correctly is completely invisible. The key is cutting to clean edges so the new drywall has solid backing, taping the seams properly, and matching the ceiling texture and paint. The patch blends into the surrounding ceiling and you won't find it under normal lighting." },
      { question: "How do you support new drywall in a ceiling patch when there's no joist at the edge?", answer: "We install backing boards — wood blocking screwed between the nearest joists on each unsupported edge. This gives the new drywall panel a solid screw point along all four sides, so it sits flush and doesn't flex. Backing is essential for any ceiling patch larger than about 4 inches." },
      { question: "Do you work on popcorn and textured ceilings?", answer: "Yes. We match the existing ceiling texture — smooth, popcorn, orange peel, or knockdown — after installing the patch. Popcorn ceiling material requires testing density before application, and if the existing texture is an older asbestos-era popcorn, we'll discuss safe options before proceeding." },
    ],
  },
  {
    slug: "wall-section-patch",
    parentSlug: "drywall-patching",
    categorySlug: "drywall-repair",
    title: "Wall Section Patch",
    metaTitle: "Wall Section Patch Utah | Drywall Section Replacement | Immaculate Drywall",
    metaDescription: "Wall section patch repair in Utah County and Salt Lake County. Replace damaged drywall sections from plumbing access, contractor cuts, or large impact damage. Call (720) 885-2838.",
    fullDescription:
      "Wall section patches are needed after plumbers open walls for pipe repair, electricians run new circuits, or contractors make access cuts that leave large open sections. We cut the damaged area to the nearest studs, frame any unsupported edges, hang new drywall, and tape and finish the seams to a flat, paint-ready surface that matches the surrounding wall texture and paint perfectly. The result is a structurally sound, invisible repair — not a temporary cover-up.",
    process: [
      { step: 1, title: "Cut to Studs", description: "The damaged section is cut to the nearest studs to create clean, supported edges for the new panel." },
      { step: 2, title: "Frame Unsupported Edges", description: "Any horizontal cuts without stud support receive wood blocking between the studs." },
      { step: 3, title: "Hang New Panel", description: "A new drywall panel is cut to fit, screwed to studs and blocking, and checked flush with the existing wall." },
      { step: 4, title: "Tape & Mud", description: "All seams taped and mudded in multiple coats — sanded between each coat for a flat finish." },
      { step: 5, title: "Texture & Paint", description: "Existing wall texture matched and paint feathered in — the section repair is invisible." },
    ],
    features: [
      "Stud-to-stud cut for solid support",
      "Wood blocking on all unsupported horizontal edges",
      "Flush hang — no proud or recessed panel",
      "Multi-coat tape and mud for flat, seam-free result",
      "Texture matched to surrounding wall",
      "Paint blended — no visible transition",
    ],
    benefits: [
      "Structurally sound — screwed to framing throughout",
      "Flat, professional result with no seam telegraphing",
      "Invisible texture and paint match",
      "Completed same-day for most wall section patches",
      "Correct technique — won't crack at seams over time",
    ],
    faqs: [
      { question: "How large of a wall section can you patch in one visit?", answer: "Most wall section patches — from a single stud bay up to 8–10 linear feet of wall — can be completed same-day including tape, texture, and paint. Larger multi-bay sections may require two visits to allow compound to fully dry between coats, and we'll tell you the timeline upfront." },
      { question: "Will the patch seams crack over time?", answer: "Not if the installation is done correctly. The key is cutting to studs for a solid screw surface, framing any unsupported horizontal edges with blocking, and using fiberglass tape embedded in compound for the seams. This creates a durable joint that won't crack even as the house settles seasonally." },
      { question: "Can you access the wall for plumbing or electrical work and then close it back up after?", answer: "Yes — and this is a common sequence we handle. The tradesperson opens the wall, does their work, gets it inspected, and then we close it up after sign-off. We ask that the wall cavity be dry and the rough-in inspected before we hang new drywall, so the finished work won't need to be opened again." },
    ],
  },

  // ── interior-painting ─────────────────────────────────────────────────────────
  {
    slug: "interior-wall-painting",
    parentSlug: "interior-painting",
    categorySlug: "painting",
    title: "Interior Wall Painting",
    metaTitle: "Interior Wall Painting Utah | Immaculate Drywall Repair",
    metaDescription: "Interior wall painting in Utah County and Salt Lake County. Full room painting, color matching, and post-repair painting. Clean edge work. Call (720) 885-2838.",
    fullDescription:
      "Interior wall painting is often the final step in a drywall repair, and it's what determines whether the repair is truly invisible. We offer full room interior painting with precise color matching to your existing walls — meticulous masking, clean edge cuts at ceilings and trim, and even rolling with feathered edges on partial-wall applications so no boundary between old and new paint is visible.",
    process: [
      { step: 1, title: "Color Match", description: "We match your existing wall color using paint chips, digital matching, or sampling the wall." },
      { step: 2, title: "Mask & Protect", description: "Trim, ceilings, floors, and fixtures are masked — furniture covered and moved if needed." },
      { step: 3, title: "Primer if Needed", description: "Repaired areas or bare drywall receive a primer coat for even color coverage." },
      { step: 4, title: "Cut Edges", description: "Ceiling lines, trim, and corners are cut with a brush before rolling." },
      { step: 5, title: "Roll & Feather", description: "Walls are rolled evenly — partial-wall applications are feathered outward to eliminate the paint boundary." },
    ],
    features: [
      "Precise color matching — wall chip, digital, or sample",
      "Clean tape lines on all masking",
      "Brush-cut at ceilings, trim, and outlets",
      "Consistent roll technique — no lap marks",
      "Feathered application for patch-only painting",
      "Floor and furniture protection throughout",
    ],
    benefits: [
      "Color match eliminates visible patch boundaries",
      "Clean edge work — no overspray or bleed",
      "Feathering avoids full wall repaint when possible",
      "Repair and paint completed same-day in one visit",
      "Consistent sheen across the full painted area",
    ],
    faqs: [
      { question: "Can you match my existing wall paint color?", answer: "Most of the time, yes. If you have the original paint can or know the brand and color name, we can mix an exact match. If not, we can take a chip of paint from the wall to a paint store for digital matching — very old paint that has faded significantly may not match perfectly on a partial-wall application, and in that case painting the full wall gives the best result." },
      { question: "Do you need to paint the entire wall or just the patched area?", answer: "For most repairs with a good color match, we can paint just the patched area and feather outward — the transition is invisible. For walls with faded or aged paint, painting just the patch can leave a visible new-paint zone, and we'll tell you honestly before starting which approach will give you the best result." },
      { question: "Do you do full room painting jobs?", answer: "Yes — we offer full room interior painting, not just patch-and-touch-up. If you're refreshing a room after drywall repair, we can paint the entire space in the same visit for a consistent, fresh result, and full room pricing is available on request alongside any drywall repair estimate." },
    ],
  },
  {
    slug: "ceiling-painting",
    parentSlug: "interior-painting",
    categorySlug: "painting",
    title: "Ceiling Painting",
    metaTitle: "Ceiling Painting Utah | Post-Repair Ceiling Paint | Immaculate Drywall",
    metaDescription: "Ceiling painting in Utah County and Salt Lake County. Flat white ceiling paint applied after repairs — consistent coverage with no roller marks. Call (720) 885-2838.",
    fullDescription:
      "Painting a ceiling correctly requires different techniques than painting walls — flat sheen to avoid light reflection, a specific roller nap to prevent marks, and feathered edges before the paint starts to dry. After ceiling drywall repairs, we apply stain-blocking primer on the repair zone to prevent tannin bleed-through, then apply flat white ceiling paint with even coverage and clean edges at walls.",
    process: [
      { step: 1, title: "Stage for Ceiling Access", description: "Proper staging is set up for safe ceiling access — scaffolding or extension roller for high ceilings." },
      { step: 2, title: "Protect the Room", description: "Floors, furniture, and walls are protected from overspray and drips." },
      { step: 3, title: "Stain-Block Prime", description: "Repaired ceiling areas are primed with stain-blocking primer before finish paint." },
      { step: 4, title: "Cut the Edges", description: "Wall-to-ceiling line is cut cleanly with a brush before rolling." },
      { step: 5, title: "Roll the Ceiling", description: "Flat ceiling paint applied with a 3/4\" nap roller in overlapping passes — no visible roller lines on completion." },
    ],
    features: [
      "Flat sheen — correct for ceiling applications",
      "Stain-block prime on all repaired areas",
      "Clean wall-to-ceiling cut before rolling",
      "Correct roller nap — no stipple or roller marks",
      "Works on textured (popcorn, orange peel) and smooth ceilings",
      "Full ceiling painting available, not just patch zones",
    ],
    benefits: [
      "No visible repair zone after full ceiling paint",
      "Correct flat sheen — no light reflections",
      "Stain-blocking eliminates bleed-through",
      "Clean edge at walls — no overspray on paint",
      "Same-day completion with drywall repair",
    ],
    faqs: [
      { question: "What type of paint is used on ceilings?", answer: "Ceilings should always be painted with a flat-sheen paint. A flat finish doesn't reflect light, which is important on a ceiling where any sheen variation would be immediately obvious — using eggshell or satin paint on a ceiling creates a reflective surface that shows every imperfection and roller mark under overhead or raking light." },
      { question: "Can you match existing ceiling paint?", answer: "Standard ceiling paint is nearly always flat white and most ceiling paints are close enough that adding a new coat blends in well. If your ceiling is a custom color or off-white, we'll take a sample for color matching — the bigger challenge on ceilings is texture and sheen consistency, not color." },
      { question: "Can you paint popcorn or textured ceilings without damaging the texture?", answer: "Yes — with the right technique. Textured ceilings require a thicker nap roller (3/4\" or 1\") and lighter pressure to get into the texture valleys without pulling the texture off. Our ceiling painting technique preserves the texture while delivering even coverage." },
    ],
  },
  {
    slug: "paint-match-touch-up",
    parentSlug: "interior-painting",
    categorySlug: "painting",
    title: "Paint Match & Touch-Up",
    metaTitle: "Paint Match Touch-Up Utah | Post-Repair Paint Blending | Immaculate Drywall",
    metaDescription: "Paint match and touch-up in Utah County and Salt Lake County. Post-repair paint blending so drywall patches are completely invisible. Call (720) 885-2838.",
    fullDescription:
      "Paint touch-up after a drywall repair is where the repair either disappears or stays visible — and it's the step most people underestimate. Applying paint with the right sheen, correct dilution, and proper feathering technique is what makes a repair truly invisible versus obviously patched. We specialize in post-repair paint blending: color matched, feathered at the edges, and inspected under raking light before we leave.",
    process: [
      { step: 1, title: "Match the Color", description: "We match your wall color from a paint chip, original can, or in-store digital sample." },
      { step: 2, title: "Prime if Needed", description: "Bare compound or new drywall areas are spot-primed before finish paint." },
      { step: 3, title: "Apply & Feather", description: "Paint is applied over the repair and feathered outward with gradual pressure reduction to eliminate the boundary." },
      { step: 4, title: "Check Under Light", description: "We view the result under raking light from windows to confirm there's no visible transition." },
      { step: 5, title: "Touch as Needed", description: "Any slight transitions are addressed with a second feathered application before we leave." },
    ],
    features: [
      "Color match from chip, original can, or digital sample",
      "Spot prime on bare compound before finish paint",
      "Feathered application — no hard paint edge",
      "Raking light inspection before completion",
      "Correct sheen matched to existing paint",
      "Available as standalone touch-up service",
    ],
    benefits: [
      "Repair becomes invisible after proper touch-up",
      "Feathering avoids full wall repaint in most cases",
      "Correct sheen matching — no glossy spot on flat wall",
      "Final inspection under challenging light conditions",
      "Combined with drywall repair for one-visit completion",
    ],
    faqs: [
      { question: "Why does paint touch-up sometimes look worse than the repair?", answer: "Several reasons: the touch-up sheen doesn't match the existing paint, the paint is applied too thick creating a visible edge, or the color has drifted from the original due to fading. Professional touch-up addresses all of these — fresh paint in the correct sheen, applied thin and feathered, with a color match that accounts for age." },
      { question: "Will touch-up paint always match my existing walls?", answer: "Usually very closely, but not always perfectly — especially if the wall paint is more than 3–5 years old and has faded. Fresh paint from the original color will be slightly brighter than the aged paint around it, and for high-visibility repairs, painting the entire wall gives a more consistent result. We'll tell you honestly what to expect." },
      { question: "Can you just do paint touch-up without doing the drywall repair?", answer: "Yes — if the drywall repair has already been done and just needs paint, we offer paint-only touch-up service. We match the color, prime any bare areas, and feather the paint to blend — this is also useful if you've done your own drywall repair and just need professional paint to complete it." },
    ],
  },
];

// ─── Helper Functions ─────────────────────────────────────────────────────────

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.slug === slug);
}

export function getMainServiceBySlug(slug: string): MainService | undefined {
  return mainServices.find((s) => s.slug === slug);
}

export function getSubServiceBySlug(parentSlug: string, subSlug: string): SubService | undefined {
  return subServices.find((s) => s.parentSlug === parentSlug && s.slug === subSlug);
}

export function getSubServicesByParent(parentSlug: string): SubService[] {
  return subServices.filter((s) => s.parentSlug === parentSlug);
}

export function getMainServicesByCategory(categorySlug: string): MainService[] {
  return mainServices.filter((s) => s.categorySlug === categorySlug);
}

export function getAllSubServiceSlugs(): { parentSlug: string; subSlug: string }[] {
  return subServices.map((s) => ({ parentSlug: s.parentSlug, subSlug: s.slug }));
}
