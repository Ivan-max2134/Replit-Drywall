export interface LocationPageData {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  heroTitle: string;
  heroDescription: string;
  h2: string;
  intro: string[];
  features: string[];
  faqs: { question: string; answer: string }[];
}

export const locationPages: Record<string, LocationPageData> = {
  lehi: {
    slug: "lehi",
    name: "Lehi",
    metaTitle: "Drywall Repair in Lehi, Utah | Same-Day Service | Immaculate Drywall Repair",
    metaDescription:
      "Professional drywall repair in Lehi, Utah. Hole patching, crack repair, texture matching, and ceiling repair. Same-day completion. Licensed & insured. Call (720) 885-2838.",
    canonical: "https://immaculatedrywallrepair.com/drywall-repair-lehi",
    heroTitle: "Drywall Repair in Lehi, Utah",
    heroDescription:
      "Lehi is our home base. We're minutes from most neighborhoods — which means faster response, same-day service, and no travel fees for Lehi homeowners.",
    h2: "Professional Drywall Repair for Lehi Homeowners",
    intro: [
      "Lehi is where Immaculate Drywall Repair was built. As a Lehi-based business, we know the neighborhoods, the common construction styles, and the specific repair needs that come up for homeowners in Silicon Slopes and beyond. When you call us in Lehi, you're getting your neighbor — not a contractor driving in from out of the area.",
      "Lehi's rapid growth over the past decade means the city has homes ranging from 1980s construction in established neighborhoods to brand-new builds in developments like Holbrook Farms and Traverse Mountain. Each era of construction uses different drywall products, finishing compounds, and texture styles — and we know how to work with all of them. Whether your home was built in 1985 or 2023, we can match the original finish exactly.",
      "Most Lehi drywall repairs — hole patching, crack repair, water damage, and ceiling repairs — are completed in a single same-day visit. We arrive with all the materials needed to patch, texture, and paint, so you don't have to live with an unfinished wall while waiting for a second appointment.",
    ],
    features: [
      "Lehi-based — minutes from most neighborhoods",
      "Same-day patch, texture, and paint for most repairs",
      "Knockdown, orange peel, and smooth texture matching",
      "Serving Traverse Mountain, Holbrook Farms, and surrounding areas",
      "Water damage, hole repair, crack repair, and ceiling work",
      "Free estimates — in person, by phone, or by texted photo",
    ],
    faqs: [
      {
        question: "Do you charge a travel fee for Lehi repairs?",
        answer:
          "No. Lehi is our home base, so there's no travel fee for Lehi homeowners. We're typically minutes away from any address in the city.",
      },
      {
        question: "How quickly can you get to my Lehi home for a repair?",
        answer:
          "Because we're local, we're often able to schedule same-day or next-day visits. For urgent repairs — like a large hole before a showing or water damage that needs immediate attention — call us directly at (720) 885-2838 and we'll do our best to get there the same day.",
      },
      {
        question: "Can you match the texture in my newer Lehi home?",
        answer:
          "Absolutely. Newer Lehi builds in developments like Traverse Mountain and Holbrook Farms commonly use knockdown, orange peel, or smooth finishes. We evaluate the exact texture on-site and replicate it precisely before painting, so the repair is completely invisible.",
      },
      {
        question: "What types of drywall repairs do Lehi homeowners most often need?",
        answer:
          "The most common calls we get in Lehi are hole repairs (doorknob punch-throughs, plumbing access holes), settling cracks near windows and doors, and water-damaged ceilings from roof or plumbing leaks. All of these are typically completed same-day.",
      },
    ],
  },

  "salt-lake-city": {
    slug: "salt-lake-city",
    name: "Salt Lake City",
    metaTitle:
      "Drywall Repair in Salt Lake City, Utah | Professional Patching & Texture | Immaculate Drywall Repair",
    metaDescription:
      "Professional drywall repair in Salt Lake City. Serving the Avenues, Sugar House, Liberty Park, Capitol Hill, and all SLC neighborhoods. Same-day service. Call (720) 885-2838.",
    canonical: "https://immaculatedrywallrepair.com/drywall-repair-salt-lake-city",
    heroTitle: "Drywall Repair in Salt Lake City, Utah",
    heroDescription:
      "From century-old Avenues homes to modern downtown condos, we repair drywall throughout Salt Lake City with same-day service, invisible texture matching, and color-matched paint.",
    h2: "Expert Drywall Repair Serving All of Salt Lake City",
    intro: [
      "Salt Lake City homeowners face a unique range of drywall challenges. The city's housing stock spans more than a century — from plaster-over-lath construction in the Avenues and Federal Heights to modern lightweight drywall in downtown condos and east-bench custom homes. Each type of construction requires different materials and techniques, and we've worked in all of them.",
      "The valley's dramatic seasonal temperature swings cause expansion and contraction that leads to stress cracks, especially around windows and door frames. Many older Salt Lake City homes also have distinctive hand-applied textures — skip trowel, sand finish, or original plaster — that require specialist matching skills. We've repaired walls in Liberty Park bungalows, Sugar House Craftsmans, Capitol Hill Victorians, and modern South Temple condos.",
      "Whether you need water damage repair from a rooftop leak, a hole patched before a real estate showing, or a settling crack that's been growing for years, we provide same-day service with texture matching and interior paint included. Our Utah County base puts us an easy drive from any Salt Lake City neighborhood.",
    ],
    features: [
      "Serving all Salt Lake City neighborhoods — Avenues to Sugar House",
      "Same-day hole repair, crack repair, and ceiling work",
      "Plaster and drywall texture matching for older SLC homes",
      "Water damage repair with moisture assessment",
      "Free estimates — call, text a photo, or schedule in person",
      "Licensed, insured, and background-checked",
    ],
    faqs: [
      {
        question: "Can you match the unusual plaster textures in older Salt Lake City homes?",
        answer:
          "Yes. Many homes in the Avenues, Federal Heights, and Capitol Hill have original plaster-over-lath or heavy hand-applied finishes from the early 1900s. We specialize in blending patches into legacy textures so repairs are completely invisible, even on irregular hand-troweled walls.",
      },
      {
        question: "Do you work in Salt Lake City condos and apartments?",
        answer:
          "Absolutely. We work in condos, apartments, and HOA communities throughout Salt Lake City. We're familiar with the access and building management requirements in most downtown and midtown buildings, and we take extra care to protect common areas and neighboring units.",
      },
      {
        question: "How far in advance do I need to schedule in Salt Lake City?",
        answer:
          "We're typically able to schedule Salt Lake City jobs within 1–2 business days, and often same-day for urgent situations. Call us at (720) 885-2838 or text a photo of your damage for a fast estimate and scheduling.",
      },
      {
        question: "What's the most common drywall problem in Salt Lake City homes?",
        answer:
          "Settling cracks near windows and doors are extremely common in SLC due to the soil conditions and seasonal temperature swings. Water damage from aging roofs is also very frequent, particularly in older Avenues and East Bench neighborhoods. Both are same-day fixes for us.",
      },
    ],
  },

  "utah-county": {
    slug: "utah-county",
    name: "Utah County",
    metaTitle:
      "Drywall Repair in Utah County, Utah | Lehi, Provo, Orem & More | Immaculate Drywall Repair",
    metaDescription:
      "Professional drywall repair serving all of Utah County — Lehi, Provo, Orem, Spanish Fork, Springville, American Fork, and more. Same-day service. Call (720) 885-2838.",
    canonical: "https://immaculatedrywallrepair.com/drywall-repair-utah-county",
    heroTitle: "Drywall Repair in Utah County, Utah",
    heroDescription:
      "Serving homeowners throughout Utah County from our Lehi base — Provo, Orem, American Fork, Springville, Spanish Fork, and beyond. Same-day service with texture matching and paint included.",
    h2: "Drywall Repair Across All of Utah County",
    intro: [
      "Utah County is our primary service territory, and we know it well. Based in Lehi, we serve homeowners from the northern tip of the county in Saratoga Springs and Eagle Mountain down through American Fork, Pleasant Grove, Orem, Provo, Springville, and Spanish Fork. Whether you're in a new-construction home in Santaquin or a 1970s ranch in central Orem, we provide the same high-quality repair with same-day completion.",
      "Utah County's rapid growth means a wide variety of construction styles and finishes. Newer builds in developments across Lehi, Eagle Mountain, and Vineyard often use lighter-weight drywall and modern spray textures. Older homes in Provo, Orem, and American Fork may have heavier compound applications, knock-down ceilings, or even original plaster in some cases. We've worked in all of them and know how to match each finish exactly.",
      "Drywall problems in Utah County often stem from the region's seismic activity, temperature extremes, and the settling common in fast-growing subdivisions built on compacted fill. We see a lot of diagonal cracks at window and door corners, horizontal stress cracks from ceiling settling, and water damage from the freeze-thaw cycles that stress rooflines in mountain-adjacent neighborhoods.",
    ],
    features: [
      "Serving all Utah County cities — Lehi to Spanish Fork",
      "Same-day patch, texture, and paint for most repairs",
      "Familiar with Utah County construction and common repair types",
      "Seismic settling crack repair with flex compound treatment",
      "Water damage, hole repair, ceiling work, and texture matching",
      "Free estimates — call, text a photo, or schedule in person",
    ],
    faqs: [
      {
        question: "What Utah County cities do you serve?",
        answer:
          "We serve all cities in Utah County including Lehi, American Fork, Pleasant Grove, Lindon, Orem, Provo, Springville, Spanish Fork, Payson, Santaquin, Eagle Mountain, Saratoga Springs, Vineyard, and surrounding areas. Call us at (720) 885-2838 or text a photo for a fast estimate.",
      },
      {
        question: "Why do Utah County homes get so many drywall cracks?",
        answer:
          "Several factors contribute to drywall cracking in Utah County: seasonal temperature extremes that cause expansion and contraction, seismic activity that puts stress on wall joints, and the settling common in rapidly-built new subdivisions. Most of these cracks are cosmetic and easy to repair, though we always assess whether a crack signals a structural concern before patching.",
      },
      {
        question: "Can you repair drywall in new construction homes in Eagle Mountain or Lehi?",
        answer:
          "Absolutely. New construction drywall repairs are common — nail pops, seam cracking, and minor settling appear in most new homes within the first few years. We patch, re-texture, and paint so the repairs are invisible. We're also familiar with the builder-grade textures used in most Utah County subdivisions.",
      },
      {
        question: "How quickly can you get to Provo or Spanish Fork?",
        answer:
          "From our Lehi base, we're typically 20–35 minutes from Provo and Spanish Fork. We schedule Utah County jobs within 1–2 business days, and often same-day for urgent situations.",
      },
    ],
  },
};
