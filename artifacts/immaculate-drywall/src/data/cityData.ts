export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityData {
  name: string;
  slug: string;
  county: "Salt Lake County" | "Utah County";
  subtitle: string;
  metaDescription: string;
  intro: string[];
  whyChooseHeading: string;
  faqs: CityFaq[];
}

export const cityData: Record<string, CityData> = {
  "salt-lake-city": {
    name: "Salt Lake City",
    slug: "salt-lake-city",
    county: "Salt Lake County",
    subtitle: "Professional drywall repair for homes across Salt Lake City — from the Avenues to Sugar House and beyond.",
    metaDescription: "Drywall repair in Salt Lake City for century-old Avenues plaster, Sugar House bungalows, and modern downtown condos. Same-day texture matching and paint. Free estimates.",
    intro: [
      "Salt Lake City homeowners face a unique range of drywall challenges. From century-old homes in the Avenues and Federal Heights with original plaster-over-lath walls to modern downtown condos with lightweight drywall, the repair approach needs to match the construction. At Immaculate Drywall Repair, we have the experience to work with both — delivering seamless results regardless of your home's age or style.",
      "The valley's dramatic seasonal temperature shifts cause expansion and contraction that leads to stress cracks, especially around windows and doors. Many older Salt Lake City homes also have unique plaster textures that require specialized matching techniques. We've repaired drywall in homes across Liberty Park, the 9th & 9th neighborhood, Capitol Hill, and throughout the east and west benches.",
      "Whether you're dealing with water damage from an aging roof, settling cracks in a 1920s bungalow, or need fast hole repair before listing a Sugar House home for sale, we provide same-day service with texture matching and paint included. Our central Utah location means we're just a short drive from anywhere in Salt Lake City.",
    ],
    whyChooseHeading: "Why Salt Lake City Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you match the plaster textures found in older Salt Lake City homes?", answer: "Absolutely. Many homes in the Avenues, Federal Heights, and Capitol Hill have original plaster-over-lath or heavy hand-applied textures from the early 1900s. We specialize in blending drywall patches into these legacy finishes so the repair is completely invisible — even on walls with irregular, hand-troweled surfaces." },
      { question: "Do Salt Lake City's temperature swings cause drywall damage?", answer: "Yes — the valley routinely sees 100°F+ summers and sub-zero winters. That cycling causes framing lumber and drywall to expand and contract, which leads to stress cracks near windows, along ceiling joints, and around door frames. We use flexible compounds and proper taping methods that accommodate seasonal movement and prevent re-cracking." },
      { question: "How fast can you complete a drywall repair in Salt Lake City?", answer: "Most Salt Lake City repairs are completed same-day in a single visit — including repair, texture matching, and paint. We serve the entire city from the Avenues to the west side, and our central Utah location means short travel times and fast scheduling. Call or text (720) 885-2838 for availability." },
    ],
  },
  "west-valley-city": {
    name: "West Valley City",
    slug: "west-valley-city",
    county: "Salt Lake County",
    subtitle: "Fast, reliable drywall repair for West Valley City's growing neighborhoods.",
    metaDescription: "Drywall repair in West Valley City — fixing nail pops, seam cracks, and builder-grade issues in newer homes near Hunter, Granger, and Valley Fair. Same-day service.",
    intro: [
      "West Valley City is one of Utah's fastest-growing communities, and that rapid development means a lot of newer construction that can develop drywall issues early. Builder-grade drywall work sometimes shows nail pops, seam cracks, and texture inconsistencies within the first few years as the home settles. At Immaculate Drywall Repair, we specialize in correcting these common new-construction issues so your walls look truly finished.",
      "Beyond new builds, West Valley City's established neighborhoods near Hunter and Granger have homes that need maintenance repairs — from doorknob holes and furniture damage to ceiling water stains from aging plumbing. We serve homeowners across the entire city, from the areas near Valley Fair Mall to the residential streets off 3500 South and beyond.",
      "Our efficient same-day repair process is perfect for busy West Valley City families. We arrive, complete the repair, match your texture, and paint — all in one visit. No return trips, no waiting, no disruption to your schedule. And with a $100 minimum service call, even small repairs are worth the call.",
    ],
    whyChooseHeading: "Why West Valley City Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Why do newer West Valley City homes already have drywall cracks and nail pops?", answer: "Homes built during West Valley City's construction booms often used fast-dried framing lumber. As that lumber continues to dry and shrink over the first 3–5 years, nail heads push through the drywall surface and seams pull apart. It's completely normal but doesn't fix itself — professional repair stops the problem and prevents it from worsening." },
      { question: "Do you repair drywall in the Hunter and Granger neighborhoods?", answer: "Yes — we serve all of West Valley City, including the Hunter, Granger, and Chesterfield areas, as well as homes near Valley Fair Mall and along 3500 South. We're familiar with the mix of 1980s–2000s construction common in these neighborhoods and can match any existing wall texture." },
      { question: "What's the minimum cost for a drywall repair in West Valley City?", answer: "Our minimum service call is $100, which covers small repairs like doorknob holes and minor cracks. Larger projects are priced per-job based on scope. Every repair includes compound, texture matching, and paint — no additional charges. Call or text (720) 885-2838 for a free estimate." },
    ],
  },
  "sandy": {
    name: "Sandy",
    slug: "sandy",
    county: "Salt Lake County",
    subtitle: "Expert drywall repair for Sandy's family neighborhoods — HOA-standard finishes every time.",
    metaDescription: "HOA-compliant drywall repair in Sandy, UT. Invisible patches and texture matching for homes near Dimple Dell, Wasatch Boulevard, and the east bench. Free estimates.",
    intro: [
      "Sandy homeowners take pride in their homes, and many neighborhoods have HOA standards that demand professional-quality finishes. A visible patch or mismatched texture isn't just an eyesore — it can be a compliance issue. At Immaculate Drywall Repair, every repair we complete meets the highest finish standards, with texture matching so precise you'll never find the repair once we're done.",
      "From the family neighborhoods near Dimple Dell Regional Park to the homes along the Wasatch Boulevard corridor, Sandy properties cover a wide range of construction eras. Whether your home was built in the 1980s with heavy knockdown texture or in the 2010s with smooth modern finishes, we have the expertise to match any style perfectly.",
      "Sandy's location at the base of the Wasatch Mountains means homes here are more exposed to temperature extremes and moisture-related issues. We frequently repair settling cracks near windows, water-damaged ceilings from ice dam leaks, and stress fractures caused by seasonal ground movement. Every repair includes our full process: compound, texture match, and color-matched paint — typically completed same-day.",
    ],
    whyChooseHeading: "Why Sandy Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Will your drywall repairs pass HOA inspection in Sandy?", answer: "Yes. Many Sandy neighborhoods — including communities along the east bench and near Dimple Dell — have strict HOA standards for exterior and interior appearance. Our repairs use professional-grade compounds and precision texture matching, so the finished result is indistinguishable from the surrounding wall. We regularly work with Sandy homeowners preparing for HOA inspections or property sales." },
      { question: "Do ice dams and mountain moisture cause drywall problems in Sandy homes?", answer: "Absolutely. Sandy's proximity to the Wasatch Mountains means heavier snowfall and freeze-thaw cycles that can cause ice dams on roofs. When water backs up under shingles, it often seeps into ceilings and walls. We remove all water-compromised drywall — not just the stain — to prevent mold and structural issues before restoring the area to its original finish." },
      { question: "Can you match the older knockdown texture in 1980s Sandy homes?", answer: "Yes — knockdown texture was extremely common in Sandy homes built during the 1980s and 1990s. We carry specialized tools and have extensive experience replicating knockdown, orange peel, skip trowel, and other period textures. The patch blends seamlessly with the existing wall so you can't tell where the repair was made." },
    ],
  },
  "draper": {
    name: "Draper",
    slug: "draper",
    county: "Salt Lake County",
    subtitle: "Premium drywall repair in Draper — upscale finishes for the Silicon Slopes community.",
    metaDescription: "Premium drywall repair in Draper for upscale Silicon Slopes homes. Custom texture matching for SunCrest, Hidden Canyon, and Corner Canyon. Same-day completion.",
    intro: [
      "Draper sits at the heart of Utah's Silicon Slopes tech corridor, and the homes here reflect that — upscale finishes, modern construction, and homeowners who expect nothing less than perfection. At Immaculate Drywall Repair, we understand that a visible patch in a Draper home isn't acceptable. Our repairs are genuinely invisible, with texture and paint matching that holds up under any scrutiny.",
      "Many Draper homes feature custom textures, high ceilings, and premium interior finishes that require specialized repair techniques. Whether it's a smooth finish in a SunCrest mountain home, knockdown texture in a Hidden Canyon neighborhood, or delicate work around custom molding in a Corner Canyon residence, we have the skill to match it perfectly.",
      "Draper's hillside location and newer construction mean we frequently address settling cracks from grading shifts, nail pops from rapid drying of new framing lumber, and occasional water intrusion from mountain runoff. Our same-day service means minimal disruption to your busy schedule — repair, texture, and paint completed before you get home from work.",
    ],
    whyChooseHeading: "Why Draper Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Do hillside Draper homes like those in SunCrest have special drywall issues?", answer: "Yes. Hillside construction on Draper's east side — including SunCrest and the Traverse Ridge area — involves cut-and-fill grading that can settle unevenly over time. This causes diagonal cracks near windows and along ceiling-wall joints. We use flexible compounds and proper re-taping techniques that absorb ongoing settlement movement, so the repair lasts." },
      { question: "Can you work with the smooth and custom finishes common in newer Draper homes?", answer: "Absolutely. Many Draper homes, especially in Corner Canyon and Hidden Canyon, feature Level 5 smooth finishes or custom trowel textures. These require precise skim-coating technique to blend invisibly. Our crew has extensive experience with high-end finishes and uses the same professional materials and methods the original finishers employed." },
      { question: "How do you handle high-ceiling drywall repairs in Draper homes?", answer: "Many Draper homes have vaulted ceilings, two-story entryways, and great rooms with 15–20 foot ceilings. We bring professional scaffolding and have the equipment to safely reach any height. The repair process — compound, sand, texture, paint — is the same quality regardless of ceiling height." },
    ],
  },
  "south-jordan": {
    name: "South Jordan",
    slug: "south-jordan",
    county: "Salt Lake County",
    subtitle: "Trusted drywall repair for South Jordan's expanding neighborhoods and newer builds.",
    metaDescription: "Drywall repair in South Jordan for Daybreak townhomes and single-family homes. Fixing settling cracks, nail pops, and seam separations. Same-day, one-visit service.",
    intro: [
      "South Jordan has experienced tremendous growth over the past two decades, and that means a large number of homes in the 5-to-20-year age range — exactly when builder-grade drywall work starts showing its weaknesses. Settling cracks, nail pops, and seam separations are extremely common in South Jordan homes, and they don't improve with time. At Immaculate Drywall Repair, we fix these issues correctly so they don't come back.",
      "The Daybreak community, one of Utah's largest master-planned developments, is home to thousands of South Jordan families. We've repaired drywall in Daybreak townhomes, single-family homes, and multi-story residences throughout the community. Beyond Daybreak, we serve homeowners in the neighborhoods along Redwood Road, near the Jordan River corridor, and throughout the South Jordan Hills area.",
      "Expansion and settling are the primary drywall concerns in South Jordan. New construction settles as the soil compacts, causing cracks that run diagonally from window corners and along ceiling-to-wall joints. We use flexible compounds and proper re-taping techniques that absorb future movement, preventing the repair from re-cracking. Every repair is finished with matched texture and paint — typically in a single visit.",
    ],
    whyChooseHeading: "Why South Jordan Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Why are settling cracks so common in Daybreak and other South Jordan neighborhoods?", answer: "Daybreak and much of South Jordan were built on previously undeveloped farmland. When homes are built on newly graded soil, the ground continues to compact for several years, causing the foundation to shift slightly. That movement transfers to the framing and shows up as diagonal cracks near window corners, along ceiling seams, and at wall-to-wall joints. Professional repair with flexible compounds prevents re-cracking." },
      { question: "Do you repair drywall in South Jordan townhomes and multi-story homes?", answer: "Yes — we work in all types of South Jordan residences, including Daybreak townhomes, attached homes, and multi-story single-family properties. Townhomes often share walls, so we take extra care to repair only the affected drywall without impacting adjacent units. We bring all necessary equipment, including scaffolding for stairwells and high ceilings." },
      { question: "Can drywall repairs in South Jordan be completed in one visit?", answer: "Most South Jordan repairs are completed same-day in a single visit. We arrive with everything needed — compound, texture tools, and paint — to finish the job without scheduling a return trip. For larger projects involving multiple rooms or extensive water damage, we'll provide a timeline upfront so you know exactly what to expect." },
    ],
  },
  "riverton": {
    name: "Riverton",
    slug: "riverton",
    county: "Salt Lake County",
    subtitle: "Reliable drywall repair for Riverton's fast-growing community.",
    metaDescription: "Drywall repair in Riverton, UT — correcting builder-grade nail pops, seam tape, and settling cracks in homes from Old Towne to western Riverton. Same-day service.",
    intro: [
      "Riverton has transformed from a quiet farming community into one of South Salt Lake County's most desirable suburbs, and the rapid pace of development means many homes were built quickly during construction booms. Builder-grade drywall finishing — while functional — often shows its limitations within a few years as nail pops appear, seam tape lifts, and settling cracks develop. At Immaculate Drywall Repair, we bring these finishes up to a professional standard.",
      "We serve Riverton homeowners from the neighborhoods near Mountain View Corridor to the established areas around Old Towne Riverton. Whether your home is a 2005-era tract build or a brand-new construction in Western Riverton, we have the right repair approach for your walls. Our three-generation drywall expertise means we can match any texture — orange peel, knockdown, skip trowel, or smooth — with precision.",
      "Riverton families are busy, and multi-day repair projects don't fit the schedule. That's why our same-day completion service is so popular here. We arrive in the morning, complete the full repair including texture and paint, and leave you with flawless walls by the afternoon. No return visits, no scheduling hassle, no living with half-finished repairs.",
    ],
    whyChooseHeading: "Why Riverton Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Why do Riverton homes built during the 2000s boom have so many drywall issues?", answer: "During the mid-2000s construction boom, many Riverton homes were framed and finished on accelerated timelines. Faster builds often mean lumber that hasn't fully dried, thinner compound applications, and less attention to taping details. As these homes age, nail pops appear, tape bubbles, and seams crack. We correct these issues with proper re-taping and compound work that brings the finish up to a lasting professional standard." },
      { question: "Do you serve the Old Towne Riverton area?", answer: "Yes — we serve all of Riverton, including Old Towne, the neighborhoods along Mountain View Corridor, and the newer developments in western Riverton. Older homes near Old Towne often have different textures and materials than newer builds, and we have the experience to match both seamlessly." },
      { question: "Can you fix texture mismatches from a previous repair in my Riverton home?", answer: "Absolutely. Mismatched texture from a prior DIY or handyman repair is one of the most common calls we get. We remove the poorly matched area, re-apply compound, and recreate the correct texture to blend with your existing walls. The result looks like the patch was never there." },
    ],
  },
  "herriman": {
    name: "Herriman",
    slug: "herriman",
    county: "Salt Lake County",
    subtitle: "Professional drywall repair for Herriman's newest neighborhoods.",
    metaDescription: "New-construction drywall repair in Herriman — fixing nail pops, settling cracks, and builder-grade texture in Blackridge, Rosecrest, and Mountain View communities.",
    intro: [
      "Herriman is one of Utah's newest and fastest-growing cities, which means most homes here are relatively new construction — and that comes with a specific set of drywall challenges. New framing lumber shrinks as it dries, causing nail pops. Fresh foundations settle, creating cracks along drywall seams and around window frames. Builder-grade finishing sometimes leaves inconsistent texture that becomes more noticeable as the home ages.",
      "For many Herriman residents, this is their first home, and seeing cracks or pops can be alarming. The good news: these issues are completely normal and very fixable. At Immaculate Drywall Repair, we've worked extensively in Herriman's master-planned communities, from the Blackridge area to the neighborhoods off Mountain View Corridor and along Herriman Main Street. We know exactly what to expect and how to fix it right.",
      "Our approach to new-construction drywall repair uses flexible compounds and proper taping methods that accommodate the continued settling your Herriman home will experience. This means our repairs last — they don't re-crack six months later. Combined with our same-day service (repair, texture, and paint in one visit), getting your walls looking perfect has never been easier.",
    ],
    whyChooseHeading: "Why Herriman Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Is it normal for brand-new Herriman homes to have nail pops and cracks?", answer: "Yes — and it's not a sign of poor construction. New homes in Herriman's Blackridge, Rosecrest, and other communities are built with lumber that still contains moisture. As it dries over 2–5 years, it shrinks slightly, pushing nail heads through the drywall surface and creating hairline cracks along seams. Professional repair with properly set screws and flexible compound resolves the issue permanently." },
      { question: "Should I wait until my Herriman home finishes settling before repairing drywall?", answer: "Most settling occurs within the first 3–5 years. If your home is older than 2–3 years, there's no benefit to waiting — the cracks will only get more noticeable. We use flexible compounds specifically designed to absorb minor future movement, so even if some settling continues, the repair will hold. For very new homes (under 1 year), we may recommend addressing the worst areas now and rechecking in 6–12 months." },
      { question: "Do you work in Herriman's Blackridge and Rosecrest communities?", answer: "Yes — we serve all Herriman neighborhoods, including Blackridge, Rosecrest, the areas along Mountain View Corridor, and the newer developments near Herriman Town Center. We're very familiar with the construction styles and builder finishes common in these communities, which allows us to match textures quickly and accurately." },
    ],
  },
  "taylorsville": {
    name: "Taylorsville",
    slug: "taylorsville",
    county: "Salt Lake County",
    subtitle: "Dependable drywall repair for Taylorsville's established homes and neighborhoods.",
    metaDescription: "Drywall repair in Taylorsville for 1970s–1990s homes — water damage restoration, aging plumbing repairs, and crack fixes near Valley Regional Park and Redwood Road.",
    intro: [
      "Taylorsville's established neighborhoods — many built in the 1970s through 1990s — have reached the age where drywall maintenance becomes a regular need. Aging plumbing leads to water damage on ceilings and behind walls. Decades of temperature cycling create persistent cracks. Previous patch attempts by handymen or DIY efforts often need to be redone properly. At Immaculate Drywall Repair, we specialize in exactly these types of repairs.",
      "Water damage is particularly common in Taylorsville homes. Older supply lines, drain connections, and roof flashing reach the end of their service life, and when they fail, the drywall pays the price. We've repaired water-damaged ceilings and walls throughout Taylorsville — from the neighborhoods near Valley Regional Park to the residential areas along Redwood Road and 4700 South. Our water damage process includes removing all compromised material, not just the visible stain.",
      "Taylorsville homeowners appreciate our straightforward approach: honest assessment, transparent pricing, and same-day completion. We'll tell you exactly what needs to be fixed, what it will cost, and when we can do it. Most repairs — including texture matching and paint — are completed in a single visit. $100 minimum service call, no hidden fees, no surprises.",
    ],
    whyChooseHeading: "Why Taylorsville Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "How do you handle water-damaged drywall in older Taylorsville homes?", answer: "We remove all water-compromised drywall — not just the stained surface. In Taylorsville homes built in the 1970s–1990s, water damage often extends behind the visible stain, especially when it originates from aging plumbing or failing roof flashing. After removing the damaged material and ensuring the area is dry, we install new drywall, tape, compound, match the texture, and paint — all typically in one visit." },
      { question: "Can you fix a bad patch job from a previous handyman in my Taylorsville home?", answer: "Yes — this is one of the most common requests we get in Taylorsville. Previous DIY or handyman repairs often leave visible seams, mismatched texture, or bumpy surfaces. We remove the poor-quality work, re-apply compound properly, and recreate the correct wall texture so it blends seamlessly with the surrounding area." },
      { question: "Do Taylorsville's older homes have different drywall textures than newer construction?", answer: "Yes. Homes built in the 1970s and 1980s often have heavier textures — thick knockdown, heavy orange peel, or hand-swirled patterns — that aren't used in modern construction. We carry specialized tools and have the experience to replicate these vintage textures precisely, which is critical for making repairs invisible in older Taylorsville homes." },
    ],
  },
  "murray": {
    name: "Murray",
    slug: "murray",
    county: "Salt Lake County",
    subtitle: "Versatile drywall repair for Murray's diverse mix of homes — from classic to contemporary.",
    metaDescription: "Drywall repair in Murray for mid-century homes near Murray Park and modern condos along the TRAX corridor. Plaster blending, smooth finishes, and same-day service.",
    intro: [
      "Murray sits in the heart of the Salt Lake Valley, and its housing stock reflects decades of development — from charming mid-century homes near Murray Park to modern builds along State Street and the TRAX corridor. This diversity means the drywall repair needs are equally varied, requiring a contractor who can handle both traditional textures and contemporary finishes. That's exactly what Immaculate Drywall Repair delivers.",
      "Older Murray homes often have heavier textures, thicker compound applications, and sometimes a mix of plaster and drywall. Repairing these walls requires understanding how the original finish was applied so the patch blends invisibly. Newer Murray homes and condos near Fashion Place or the Murray Station area typically feature lighter textures or smooth finishes that demand precise skim coating and sanding technique.",
      "Whatever your Murray home needs — a doorknob hole fixed before a showing, a ceiling water stain restored after a plumbing repair, or a series of settling cracks addressed throughout the house — we provide the same professional service: assess, repair, texture match, and paint. Most projects are completed same-day, so you can get back to enjoying your home without delay.",
    ],
    whyChooseHeading: "Why Murray Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you blend drywall repairs into the plaster walls found in older Murray homes?", answer: "Yes. Many mid-century Murray homes — particularly those near Murray Park and east of State Street — have original plaster walls or a mix of plaster and drywall from past renovations. We specialize in feathering drywall patches into plaster surfaces so the transition is invisible, matching both the thickness and texture of the surrounding finish." },
      { question: "Do you serve the condos and newer developments near Murray TRAX stations?", answer: "Absolutely. We repair drywall in all types of Murray residences — from single-family homes to condos and townhomes near Fashion Place Mall, Murray Central Station, and the Fireclay District. Newer condos typically have smooth or light-texture finishes that require precise skim-coat technique, which is one of our specialties." },
      { question: "How do you handle drywall repairs in Murray homes that are being prepped for sale?", answer: "Pre-sale repairs are time-sensitive, and we treat them accordingly. We prioritize fast scheduling, complete the repair same-day with texture and paint included, and ensure the finished result passes buyer inspection scrutiny. Patched holes, crack repairs, and water stain restoration are the most common pre-listing requests we handle in Murray." },
    ],
  },
  "midvale": {
    name: "Midvale",
    slug: "midvale",
    county: "Salt Lake County",
    subtitle: "Skilled drywall repair for Midvale's unique mix of older homes and modern renovations.",
    metaDescription: "Drywall repair in Midvale for 1940s–1970s homes and modern renovations along Fort Union Blvd. Plaster-to-drywall transitions, water damage, and texture matching.",
    intro: [
      "Midvale's housing stock includes some of the oldest homes in the south valley, many built from the 1940s through the 1970s. These homes often feature original plaster walls, lath-and-plaster ceilings, and drywall additions from later renovations — creating a patchwork of materials that requires specialized repair knowledge. At Immaculate Drywall Repair, we're comfortable working with plaster-to-drywall transitions and can match the finish so the repair is completely seamless.",
      "The Midvale area has seen significant revitalization in recent years, with older homes being renovated and new development along Fort Union Boulevard and near the Midvale TRAX station. Whether you're updating an older home and need drywall repairs before painting, or you've just completed a renovation that left access holes and unfinished patches, we can bring your walls to a finished, professional state.",
      "Midvale homeowners deal with the full spectrum of drywall issues: water damage from aging roofs and plumbing, cracks from foundation settling in older construction, nail pops in renovated sections, and texture mismatches where additions meet original walls. We handle all of these with the same attention to detail and same-day completion that defines every Immaculate Drywall Repair project.",
    ],
    whyChooseHeading: "Why Midvale Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "How do you handle drywall repairs where old plaster meets newer drywall in Midvale homes?", answer: "Many Midvale homes built in the 1940s–1960s have had rooms added or remodeled over the decades, creating transitions between original plaster walls and newer drywall. We feather the repair compound across both surfaces and match the texture on each side, so the patch disappears into both the plaster and drywall sections without a visible seam." },
      { question: "Are foundation-related cracks common in older Midvale homes?", answer: "Yes. Midvale has some of the oldest residential foundations in the south valley, and decades of soil movement, freeze-thaw cycles, and minor settling create cracks that telegraph through the drywall — typically as diagonal lines running from window and door corners. We repair these with flexible compounds and proper tape reinforcement to prevent re-cracking." },
      { question: "Do you repair drywall in homes being renovated near Fort Union Boulevard?", answer: "Absolutely. Midvale's ongoing revitalization means we frequently work in homes undergoing renovation — from patching access holes cut for plumbing and electrical work to finishing new drywall in remodeled rooms. We ensure the new work matches the existing finish throughout the home for a cohesive, professional result." },
    ],
  },
  "lehi": {
    name: "Lehi",
    slug: "lehi",
    county: "Utah County",
    subtitle: "Our home base — Lehi homeowners get the fastest response times and deepest community commitment.",
    metaDescription: "Lehi's local drywall repair team — fastest response times for Traverse Mountain, Holbrook Farms, and downtown Lehi homes. Settling cracks, plaster, and same-day paint.",
    intro: [
      "Lehi is home base for Immaculate Drywall Repair, and that means Lehi homeowners benefit from the fastest response times, the most flexible scheduling, and a contractor who is genuinely invested in the community. When you call from Lehi, we can often be at your door the same day — sometimes the same morning. No one gets faster service than our neighbors.",
      "Lehi has grown dramatically over the past decade, transforming from a quiet town into a thriving city with a mix of historic homes near Main Street and brand-new construction in Traverse Mountain, the Holbrook Farms area, and the neighborhoods along the tech corridor. We've repaired drywall in homes across all of these areas — from the settling cracks common in Traverse Mountain's hillside builds to the aging plaster in Lehi's original downtown homes.",
      "As a Lehi-based business, our reputation here matters more than anywhere else. That's why every repair we complete in Lehi receives the same meticulous attention to detail that has earned us five-star reviews from homeowners throughout the valley. Repair, texture match, and paint — completed same-day, every time. We're proud to call Lehi home and to serve the community where we live and work.",
    ],
    whyChooseHeading: "Why Lehi Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Why do Traverse Mountain homes in Lehi develop settling cracks?", answer: "Traverse Mountain's hillside lots involve significant grading and fill work during construction. As that disturbed soil compacts over the first several years, the foundation shifts slightly, causing diagonal stress cracks near windows and along ceiling seams. We use flexible compounds and reinforced taping designed to absorb this ongoing movement, so the repair holds up long-term." },
      { question: "Can you repair the plaster walls in older downtown Lehi homes?", answer: "Yes. Lehi's historic homes near Main Street and the original town center often have plaster-over-lath construction from the early 1900s. We blend drywall patches into plaster finishes by matching the thickness, texture, and surface feel of the original material — so the repair is invisible, even on walls with hand-applied textures that haven't been produced in decades." },
      { question: "How quickly can you get to a drywall repair job in Lehi?", answer: "Lehi is our home base, so response times here are the fastest we offer. We can often schedule same-day service, and for urgent requests, same-morning arrival is frequently available. Call or text (720) 885-2838 and let us know you're in Lehi — we'll get you on the schedule as quickly as possible." },
    ],
  },
  "west-jordan": {
    name: "West Jordan",
    slug: "west-jordan",
    county: "Salt Lake County",
    subtitle: "Trusted drywall repair for West Jordan — serving families from Oquirrh Mountain views to the Jordan River.",
    metaDescription: "Drywall repair in West Jordan, UT. Nail pops, settling cracks, and texture matching for homes near Gardner Village, Oquirrh Hills, and west-side neighborhoods. Free estimates.",
    intro: [
      "West Jordan is one of the largest cities in Salt Lake County, home to a broad mix of housing from the 1970s ranch-style properties along Redwood Road to the newer master-planned communities climbing the western benches. Each era of construction brings its own drywall issues, and at Immaculate Drywall Repair, we have hands-on experience with every one of them — from popcorn ceiling removal in older homes to settling-crack correction in recent builds.",
      "The western neighborhoods near Oquirrh Mountain see more ground movement than the valley floor, which translates into diagonal stress cracks near window corners and along ceiling seams. Meanwhile, mid-valley subdivisions around Gardner Village and the 7800 South corridor deal with the predictable wear of daily life — doorknob holes, furniture scrapes, and water stains from aging plumbing. We address all of it with the same precision and same-day turnaround.",
      "West Jordan families juggle packed schedules, which is why our one-visit repair process works so well here. We arrive with compound, texture tools, and paint, complete the repair, and leave your walls looking flawless — all before dinner. No follow-up appointments, no half-finished patches, no excuses. Call or text (720) 885-2838 to get on the schedule.",
    ],
    whyChooseHeading: "Why West Jordan Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Why do homes on West Jordan's west side develop more cracks than valley-floor homes?", answer: "Homes built on the benches near the Oquirrh Mountains sit on fill soil that compacts unevenly over time. That differential settling puts stress on framing, which shows up as diagonal cracks around windows and along ceiling-to-wall seams. We use flexible compounds and reinforced taping to absorb future movement so the repair lasts." },
      { question: "Do you repair drywall in older West Jordan neighborhoods along Redwood Road?", answer: "Yes — we serve all of West Jordan, including the established neighborhoods along Redwood Road, the areas near Gardner Village, and the newer communities to the west. Older homes here often have heavier knockdown or orange peel textures from the 1980s and 1990s that require specialized matching skills." },
      { question: "What hours are you available for West Jordan drywall repairs?", answer: "We're available Monday through Saturday, 8 am to 8 pm. Most West Jordan repairs are completed same-day in a single visit — including compound, texture match, and paint. Call or text (720) 885-2838 to schedule." },
    ],
  },
  "cottonwood-heights": {
    name: "Cottonwood Heights",
    slug: "cottonwood-heights",
    county: "Salt Lake County",
    subtitle: "Meticulous drywall repair for Cottonwood Heights — protecting your mountain-view investment.",
    metaDescription: "Drywall repair in Cottonwood Heights near Big and Little Cottonwood Canyons. Freeze-thaw crack repair, smooth-finish matching, and same-day service. Free estimates.",
    intro: [
      "Cottonwood Heights sits at the mouth of Big and Little Cottonwood Canyons, and the homes here reflect the area's premium location — well-maintained properties with high-quality finishes and owners who expect flawless results. At Immaculate Drywall Repair, we deliver exactly that: invisible repairs with texture and paint matching so precise that not even the homeowner can locate the patch once we're finished.",
      "The canyon-adjacent location exposes Cottonwood Heights homes to more intense freeze-thaw cycling than the valley floor. Moisture-laden canyon breezes, heavier snowfall, and rapid temperature swings put extra stress on exterior-facing walls and ceilings, leading to hairline cracks and occasional water intrusion. We repair these issues at their source — removing compromised material, re-taping with flexible compounds, and restoring the finish to its original condition.",
      "Whether your Cottonwood Heights home features a Level 5 smooth finish, a light orange peel, or a custom trowel texture, our three-generation drywall expertise ensures a seamless match. From the neighborhoods along Wasatch Boulevard to the homes near Whitmore Library and the east-bench hillside lots, we serve every corner of this community with same-day professionalism.",
    ],
    whyChooseHeading: "Why Cottonwood Heights Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Does Cottonwood Heights' canyon location cause unique drywall problems?", answer: "Yes. Proximity to Big and Little Cottonwood Canyons brings heavier snowfall, faster temperature swings, and more moisture exposure than valley communities. These conditions accelerate freeze-thaw cracking — especially on north-facing walls — and can cause condensation-related water spots on ceilings. We use flexible compounds designed for environments with high thermal stress." },
      { question: "Can you match smooth finishes common in Cottonwood Heights homes?", answer: "Absolutely. Many Cottonwood Heights homes feature Level 4 or Level 5 smooth wall finishes that require precise skim-coating and sanding to repair invisibly. A poorly matched smooth wall is obvious under any lighting. Our crew has the technique and patience to feather repairs so the surface is perfectly flat and free of ridges." },
      { question: "How quickly can you schedule a drywall repair in Cottonwood Heights?", answer: "We offer same-day and next-day scheduling for most Cottonwood Heights projects. We're available Monday through Saturday, 8 am to 8 pm. Call or text (720) 885-2838 — we'll find a time that fits your schedule." },
    ],
  },
  "holladay": {
    name: "Holladay",
    slug: "holladay",
    county: "Salt Lake County",
    subtitle: "Refined drywall repair for Holladay's established east-bench homes.",
    metaDescription: "Drywall repair in Holladay for east-bench homes near Olympus Hills and Holladay Village. Plaster-to-drywall blending, crack repair, and same-day texture matching.",
    intro: [
      "Holladay is one of the most established residential communities on Salt Lake's east bench, with tree-lined streets and homes that range from mid-century brick ramblers to contemporary custom builds. The drywall in these homes varies just as widely — original plaster finishes from the 1950s sit alongside modern drywall from additions and remodels. At Immaculate Drywall Repair, we have the cross-era experience to work with every type of wall surface found in Holladay.",
      "Many Holladay homes near Olympus Hills and the Cottonwood Mall corridor have undergone partial renovations over the decades, creating transitions between plaster and drywall that can be difficult to repair invisibly. We specialize in feathering compound across these material boundaries so the finished result looks uniform. Settling cracks along window and door frames are also common in homes of this vintage, and we address them with flexible compounds that prevent re-cracking.",
      "Holladay homeowners value discretion and quality — they want the repair done right, done quickly, and done without disruption. Our same-day process (repair, texture, paint) is designed for exactly this expectation. We arrive prepared, protect your floors and furnishings, and leave your walls looking better than they have in years.",
    ],
    whyChooseHeading: "Why Holladay Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you work with the plaster walls in older Holladay homes?", answer: "Yes. Many homes near Olympus Hills and the original Holladay village have plaster-over-lath construction from the 1950s and 1960s. We blend drywall patches into plaster by matching both the thickness and surface texture of the surrounding wall. The result is invisible — even under raking light." },
      { question: "Are settling cracks in Holladay east-bench homes a sign of structural problems?", answer: "Usually not. Hairline cracks running diagonally from window corners or along ceiling seams are caused by normal thermal expansion and minor soil settling over decades. They're cosmetic, not structural. We repair them with flexible compound and proper re-taping so they won't return. If we ever notice signs of deeper structural movement, we'll let you know before proceeding." },
      { question: "Do you handle pre-sale drywall touch-ups for Holladay listings?", answer: "Absolutely. Pre-listing repairs are time-sensitive, and we prioritize them accordingly. We patch holes, repair cracks, fix water stains, and match texture and paint — typically in a single same-day visit. The finished result holds up under buyer scrutiny and home-inspection review." },
    ],
  },
  "millcreek": {
    name: "Millcreek",
    slug: "millcreek",
    county: "Salt Lake County",
    subtitle: "Neighborhood-focused drywall repair for Millcreek's charming bungalows and updated homes.",
    metaDescription: "Drywall repair in Millcreek for bungalows, split-levels, and renovated homes near Evergreen Avenue and 3300 South. Vintage texture matching and same-day service.",
    intro: [
      "Millcreek's residential character is defined by its walkable streets, mature trees, and a housing stock heavy on 1940s-through-1970s bungalows, split-levels, and brick ramblers. These homes have charm — and they also have decades of drywall wear. At Immaculate Drywall Repair, we understand the unique textures, materials, and construction details found in Millcreek homes, and we repair them with the care they deserve.",
      "Renovation activity in Millcreek has surged as homeowners update kitchens, bathrooms, and basements while preserving the original character of their homes. These projects frequently leave behind access holes, unfinished patches, and texture mismatches that need professional attention. We bring these areas up to a finished standard that matches the rest of the home — whether the existing walls are smooth plaster, heavy knockdown, or anything in between.",
      "The neighborhoods near Evergreen Avenue, along 3300 South, and east toward Mount Olympus each have their own housing vintage and texture style. We've worked in homes throughout Millcreek and can identify and replicate the correct finish on sight. Same-day service means your repair is completed — compound, texture, and paint — before your evening plans.",
    ],
    whyChooseHeading: "Why Millcreek Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you replicate the vintage textures found in 1950s and 1960s Millcreek homes?", answer: "Yes. Many Millcreek bungalows and split-levels have hand-applied textures — heavy swirl patterns, thick knockdown, or sand-float finishes — that haven't been standard since the mid-20th century. We carry specialized tools and have extensive experience recreating these vintage finishes so the repair blends seamlessly with the surrounding wall." },
      { question: "Do you repair drywall after renovation projects in Millcreek?", answer: "Absolutely. Kitchen and bathroom remodels, basement finishing, and electrical upgrades frequently leave behind access holes and unfinished patches. We close these up with proper compound work, match the existing texture, and paint — so the renovated area looks completely finished and consistent with the rest of the home." },
      { question: "How do you handle plaster-and-drywall mix walls in Millcreek?", answer: "Many Millcreek homes have had additions or partial remodels where drywall was installed alongside original plaster. We feather compound across both surfaces and match the texture on each side, creating an invisible transition. This kind of cross-material blending is one of our specialties." },
    ],
  },
  "bluffdale": {
    name: "Bluffdale",
    slug: "bluffdale",
    county: "Salt Lake County",
    subtitle: "Professional drywall repair for Bluffdale's growing community — from new builds to equestrian estates.",
    metaDescription: "Drywall repair in Bluffdale for new construction and larger estate homes. Settling cracks, nail pops, and texture matching near 14600 South and Porter Rockwell Blvd.",
    intro: [
      "Bluffdale has evolved from a quiet equestrian community into one of the south valley's most sought-after addresses, blending large-lot properties with modern master-planned neighborhoods. New construction dominates much of the city, and with it come the predictable drywall issues: nail pops as framing lumber dries, settling cracks along seams, and builder-grade texture that doesn't always hold up. At Immaculate Drywall Repair, we correct these problems so your walls match the quality of your home.",
      "Larger Bluffdale homes and estate properties present unique repair considerations. High ceilings, open floor plans, and expansive wall surfaces mean that even a small crack or mismatched patch is visible from across the room. We bring professional scaffolding for vaulted spaces and take extra care to match texture across large, uninterrupted surfaces where inconsistencies are easy to spot.",
      "From the neighborhoods near 14600 South and Porter Rockwell Boulevard to the newer developments in western Bluffdale, we serve the entire city with the same commitment to invisible repairs. Compound, texture, and paint — completed in one visit, on your schedule. Call or text (720) 885-2838 to get started.",
    ],
    whyChooseHeading: "Why Bluffdale Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Why do new Bluffdale homes develop nail pops and cracks so quickly?", answer: "New construction in Bluffdale uses framing lumber that still contains moisture. As the wood dries over 2–5 years, it shrinks slightly, pushing nail heads through the drywall and creating hairline cracks along seams. This is normal for any new home and resolves permanently with professional repair — properly set screws, flexible compound, and correct texture matching." },
      { question: "Can you handle high-ceiling repairs in Bluffdale estate homes?", answer: "Yes. Many Bluffdale homes have vaulted great rooms, two-story entryways, and ceilings above 15 feet. We bring professional scaffolding and have the equipment and experience to work safely at any height. The finished quality is identical whether the repair is at 8 feet or 20 feet." },
      { question: "Do you serve western Bluffdale and the newer neighborhoods?", answer: "Absolutely. We serve all of Bluffdale — from the established properties near 14600 South to the newer developments along Porter Rockwell Boulevard and the western growth areas. We're available Monday through Saturday, 8 am to 8 pm. Call or text (720) 885-2838 for a free estimate." },
    ],
  },
  "magna": {
    name: "Magna",
    slug: "magna",
    county: "Salt Lake County",
    subtitle: "Honest, affordable drywall repair for Magna's hardworking homeowners.",
    metaDescription: "Drywall repair in Magna, UT — affordable fixes for water damage, aging plaster, and settling cracks in homes near Main Street and the Oquirrh foothills. $100 minimum.",
    intro: [
      "Magna is a tight-knit community on Salt Lake County's west side, and the homes here reflect generations of working families who take pride in their properties. Many houses were built between the 1940s and 1980s, which means original plaster, aging drywall, and repair needs that compound over time. At Immaculate Drywall Repair, we provide the same professional-grade workmanship in Magna that we deliver in any community — because every homeowner deserves invisible repairs at an honest price.",
      "Water damage is a frequent concern in older Magna homes. Aging supply lines, original cast-iron drains, and decades-old roof flashing eventually fail, and the drywall absorbs the consequences. We remove all water-compromised material — not just the stain — to prevent mold and ensure a lasting repair. The restored area is finished with matched texture and paint so it looks like new.",
      "Whether your Magna home is near Main Street, along the Oquirrh foothills, or in the residential neighborhoods south of 3500 South, we're familiar with the construction styles and textures common in this area. Our $100 minimum service call keeps small repairs affordable, and our same-day completion means you won't be living with half-finished walls.",
    ],
    whyChooseHeading: "Why Magna Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Do you work with the plaster walls found in older Magna homes?", answer: "Yes. Many Magna homes built in the 1940s through 1960s have original plaster-over-lath walls. We blend drywall patches into plaster finishes by matching the thickness, density, and surface texture — creating an invisible transition. We also repair lath damage when present, ensuring the structural support behind the patch is solid." },
      { question: "What's the minimum cost for a drywall repair in Magna?", answer: "Our minimum service call is $100, which covers small repairs like doorknob holes and hairline cracks. Every repair includes compound, texture matching, and paint — no extra charges. Larger projects are priced per-job based on scope. Call or text (720) 885-2838 for a free estimate." },
      { question: "How do you handle water-damaged drywall in Magna?", answer: "We remove all water-compromised drywall — not just the visible stain. In Magna homes with aging plumbing and roofing, water often spreads behind the surface before it becomes visible. After confirming the area is dry and the source has been addressed, we install new drywall, tape, compound, match the texture, and paint — typically in one visit." },
    ],
  },
  "kearns": {
    name: "Kearns",
    slug: "kearns",
    county: "Salt Lake County",
    subtitle: "Reliable drywall repair for Kearns — quality craftsmanship at straightforward prices.",
    metaDescription: "Drywall repair in Kearns, UT. Fixing nail pops, cracks, and water damage in 1950s–1990s homes near the Olympic Oval and 5400 South. Same-day service, $100 minimum.",
    intro: [
      "Kearns is a community built on hard work, and the homes here — many constructed from the 1950s through the 1990s — need a drywall contractor who delivers honest work at honest prices. At Immaculate Drywall Repair, that's exactly what we provide. No upselling, no unnecessary work, no surprises on the invoice. Just professional repairs that make your walls look right.",
      "The mix of construction eras in Kearns means a wide variety of drywall textures and conditions. Post-war homes near the Olympic Oval area often have heavier plaster or thick-textured walls, while 1980s and 1990s homes along 5400 South feature lighter knockdown or orange peel finishes. We carry the tools and techniques to match all of them, so the repair blends seamlessly regardless of your home's age.",
      "Kearns homeowners deal with the same issues as any established community: water damage from aging plumbing, cracks from decades of settling, and doorknob holes or furniture dings from daily life. We handle all of these with our standard same-day process — assess, repair, texture match, and paint. The $100 minimum service call keeps small jobs affordable and worthwhile.",
    ],
    whyChooseHeading: "Why Kearns Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you match the heavy textures found in older Kearns homes?", answer: "Yes. Post-war and 1960s-era Kearns homes often have thick knockdown, heavy orange peel, or hand-swirled textures that modern builders don't use. We carry specialized spray and hand-application tools to replicate these vintage finishes precisely. The repair disappears into the existing wall — even on heavily textured surfaces." },
      { question: "Do you serve the neighborhoods near the Olympic Oval in Kearns?", answer: "Absolutely. We serve all of Kearns, including the areas near the Olympic Oval, the residential streets along 5400 South, and the neighborhoods between Redwood Road and 4800 West. We're available Monday through Saturday, 8 am to 8 pm." },
      { question: "Is a $100 minimum service call worth it for a small repair?", answer: "Yes — our $100 minimum covers the complete repair process for small jobs like doorknob holes, minor cracks, or single nail pops. That includes compound, texture matching, and paint. You're paying for a professional result that's invisible, not a quick patch you'll notice every day. Most homeowners find it's well worth the investment." },
    ],
  },
  "american-fork": {
    name: "American Fork",
    slug: "american-fork",
    county: "Utah County",
    subtitle: "Local drywall repair for American Fork — from historic Main Street to Meadows at Valley View.",
    metaDescription: "Drywall repair in American Fork, UT. Fixing settling cracks, nail pops, and texture mismatches in homes near downtown, Meadows at Valley View, and the north bench. Free estimates.",
    intro: [
      "American Fork blends small-town heritage with steady residential growth, and the housing stock reflects both. Historic homes near downtown and along Main Street feature plaster walls and vintage textures from the early 1900s, while newer developments like Meadows at Valley View and the north-bench neighborhoods showcase modern construction with smooth and light-texture finishes. At Immaculate Drywall Repair, we handle both ends of the spectrum with equal skill.",
      "Newer American Fork homes experience the settling and drying issues common to all recent construction — nail pops within the first few years, hairline cracks along seams, and occasional texture inconsistencies left behind by production builders. We correct these with proper screw-setting, flexible compounds, and precision texture matching that makes the wall look like it was finished correctly the first time.",
      "Our Lehi home base puts us just minutes from American Fork, which means fast response times and flexible scheduling. Most repairs are completed same-day in a single visit — compound, texture, and paint included. Whether you need a pre-sale touch-up or a full room of crack repairs, we make the process simple and the result invisible.",
    ],
    whyChooseHeading: "Why American Fork Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you repair plaster in older American Fork homes near downtown?", answer: "Yes. American Fork's historic core has homes with original plaster-over-lath construction. We blend drywall patches into plaster finishes by matching the surface thickness and texture, creating an invisible repair even on hand-applied surfaces that are over a century old." },
      { question: "How close are you to American Fork?", answer: "We're based in Lehi — just a few minutes from American Fork. That proximity means we can often offer same-day or next-day scheduling. Call or text (720) 885-2838 and we'll get you on the calendar quickly." },
      { question: "Do you fix builder-grade drywall issues in newer American Fork subdivisions?", answer: "Absolutely. Nail pops, tape bubbles, and settling cracks are common in homes that are 2–10 years old. These are normal effects of lumber drying and foundation settling — not signs of bad construction. We fix them permanently with proper technique and materials so they won't return." },
    ],
  },
  "pleasant-grove": {
    name: "Pleasant Grove",
    slug: "pleasant-grove",
    county: "Utah County",
    subtitle: "Dependable drywall repair for Pleasant Grove — protecting your home from Manila Creek to the north fields.",
    metaDescription: "Drywall repair in Pleasant Grove, UT. Crack repair, water damage restoration, and texture matching for homes near Battle Creek and the Manila Creek corridor. Same-day service.",
    intro: [
      "Pleasant Grove's reputation as a family-friendly community is well earned, and the homes here — from the established neighborhoods near Battle Creek to the newer builds along the city's northern edge — reflect a community that values well-maintained properties. When drywall issues arise, Pleasant Grove homeowners want them handled quickly, professionally, and at a fair price. That's the service Immaculate Drywall Repair delivers.",
      "The mature trees and older irrigation infrastructure in parts of Pleasant Grove can contribute to moisture-related drywall issues. Homes near the Manila Creek corridor and the older sections of town occasionally develop water stains from roof leaks, window condensation, or aging plumbing. We remove all water-compromised drywall — not just the stain — and restore the area with new material, matched texture, and paint.",
      "Pleasant Grove sits in our immediate service area, just a short drive from our Lehi base. That means priority scheduling, fast response times, and a team that knows the local housing stock inside and out. From the 1960s ramblers to the 2020s new builds, we've repaired drywall in every type of Pleasant Grove home.",
    ],
    whyChooseHeading: "Why Pleasant Grove Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Do older Pleasant Grove homes near Battle Creek have special drywall needs?", answer: "Yes. Homes in Pleasant Grove's older neighborhoods — particularly near Battle Creek Park and the original town center — were built from the 1950s through the 1970s. They often have heavier textures, plaster-and-drywall combinations, and decades of settling cracks. We have the cross-era expertise to match any texture and repair any condition found in these vintage homes." },
      { question: "How do you handle water-damaged drywall in Pleasant Grove?", answer: "We remove all compromised material, not just the visible stain. After confirming the area is completely dry and the water source has been addressed, we install new drywall, tape, compound, match the existing texture, and paint — all typically in one visit. This prevents mold growth and ensures a lasting repair." },
      { question: "Can you schedule same-day drywall repairs in Pleasant Grove?", answer: "Yes — Pleasant Grove is in our immediate service area, so same-day scheduling is frequently available. We're open Monday through Saturday, 8 am to 8 pm. Call or text (720) 885-2838 for availability." },
    ],
  },
  "lindon": {
    name: "Lindon",
    slug: "lindon",
    county: "Utah County",
    subtitle: "Precision drywall repair for Lindon's upscale homes and quiet neighborhoods.",
    metaDescription: "Drywall repair in Lindon, UT. Custom texture matching and invisible patches for upscale homes near 200 South, Lindon Hollow, and the east bench. Same-day service.",
    intro: [
      "Lindon is a small city with high standards. Homes here tend toward larger lots, custom builds, and finishes that reflect the owners' attention to detail. A visible drywall patch or mismatched texture simply doesn't belong in a Lindon home. At Immaculate Drywall Repair, we treat every repair with the precision these properties demand — invisible results that hold up under close inspection and natural light.",
      "Custom homes in Lindon often feature specialty finishes: skip-trowel textures, Venetian plaster accents, smooth Level 5 walls, or multi-tone paint that makes any inconsistency obvious. We have the skill set to match all of these finishes seamlessly. Whether we're repairing a settling crack in a great room or patching a hole behind a door, the finished result is indistinguishable from the original surface.",
      "Located adjacent to our Lehi home base, Lindon receives some of our fastest response times. Most repairs are completed same-day in a single visit. We bring everything needed — compound, texture tools, and paint — so there are no return trips and no waiting for additional coats or touch-ups.",
    ],
    whyChooseHeading: "Why Lindon Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you match the custom textures found in Lindon's higher-end homes?", answer: "Yes. We regularly work with skip-trowel, hand-applied knockdown, Venetian plaster blends, and Level 5 smooth finishes — all common in Lindon's custom-built homes. Our three-generation drywall expertise means we can read the existing texture on your wall and recreate it precisely for a seamless repair." },
      { question: "How quickly can you get to a repair in Lindon?", answer: "Lindon is immediately adjacent to our Lehi base, so response times are among the fastest we offer. Same-day scheduling is frequently available, and we're open Monday through Saturday, 8 am to 8 pm. Call or text (720) 885-2838." },
      { question: "Do you handle nail pops and settling cracks in newer Lindon homes?", answer: "Absolutely. Even well-built custom homes experience nail pops and settling cracks as framing lumber dries and foundations stabilize. We fix these with properly set screws, flexible compound, and matched texture — a permanent repair that won't resurface." },
    ],
  },
  "orem": {
    name: "Orem",
    slug: "orem",
    county: "Utah County",
    subtitle: "Versatile drywall repair for Orem — serving student rentals, family homes, and everything between.",
    metaDescription: "Drywall repair in Orem, UT for family homes, rental properties, and student housing. Hole repair, texture matching, and water damage restoration near UVU and State Street.",
    intro: [
      "Orem is one of Utah County's most diverse housing markets, ranging from well-kept family neighborhoods near the east bench to student-rental corridors near Utah Valley University and high-traffic properties along State Street. Each type of home has different drywall repair needs, and at Immaculate Drywall Repair, we've worked extensively across all of them.",
      "Rental properties and student housing in Orem see more wear than typical owner-occupied homes — door handle holes, furniture scuffs, anchoring damage, and the occasional accidental impact. Landlords and property managers call us because we deliver fast, professional repairs that pass move-in inspection scrutiny. We handle turnover-ready repairs efficiently, often completing multiple units in a single day.",
      "For Orem homeowners, the concerns are different: settling cracks from Utah County's clay soils, water stains from aging roofs or plumbing, and cosmetic touch-ups before listing a home for sale. We approach each project with the same professional standard — assess, repair, match texture, paint. Most repairs are completed same-day, and our proximity from Lehi means we're never far away.",
    ],
    whyChooseHeading: "Why Orem Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Do you offer drywall repair for rental properties and landlords in Orem?", answer: "Yes — we work with many Orem landlords and property managers, especially near UVU and the student-housing corridors. We can handle turnover repairs quickly, patching holes, repairing cracks, and restoring walls to move-in condition. Volume discounts may be available for multi-unit properties." },
      { question: "Are settling cracks common in Orem homes?", answer: "Very common. Orem sits on clay-heavy soil that expands and contracts with moisture changes. This movement puts stress on foundations and framing, which shows up as diagonal cracks near windows and along ceiling seams. We use flexible compounds that accommodate this ongoing soil movement so the repair stays intact." },
      { question: "Can you match the different textures found across Orem's housing eras?", answer: "Absolutely. Orem has homes from the 1960s through the 2020s, each with its own texture style — heavy swirl, knockdown, orange peel, and smooth. We identify and replicate the correct texture so the repair blends invisibly with the surrounding wall, regardless of the home's age." },
    ],
  },
  "provo": {
    name: "Provo",
    slug: "provo",
    county: "Utah County",
    subtitle: "Professional drywall repair for Provo — from BYU-area properties to Grandview Hill and the Tree Streets.",
    metaDescription: "Drywall repair in Provo for historic homes, student rentals, and family neighborhoods. Plaster repair, hole patching, and texture matching near BYU and Grandview Hill.",
    intro: [
      "Provo's rich architectural history creates one of Utah County's most varied drywall repair environments. The Tree Streets and Grandview Hill neighborhoods feature century-old homes with original plaster and unique hand-applied finishes. The BYU-adjacent rental corridor sees constant tenant turnover and the wear that comes with it. East-bench custom homes demand precision finishing that matches premium interiors. At Immaculate Drywall Repair, we serve all three with equal expertise.",
      "For Provo landlords and property managers, we provide efficient turnover-ready repairs — patching holes, fixing cracks, and restoring walls to showing condition on tight timelines. For homeowners in Provo's historic neighborhoods, we take a more nuanced approach, carefully matching plaster textures and blending drywall patches into surfaces that may be 80 to 120 years old.",
      "Provo's east-bench location also means clay soil movement and bench-fault settling that produces persistent cracks in homes of every age. We use flexible compounds and reinforced taping designed to absorb ongoing movement, so the repair doesn't re-crack next season. Same-day service from our Lehi base keeps your project on schedule.",
    ],
    whyChooseHeading: "Why Provo Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you match the plaster finishes in Provo's Tree Streets and Grandview neighborhoods?", answer: "Yes. These historic Provo homes feature hand-applied plaster textures from the early 1900s that require specialized matching techniques. We blend drywall patches into plaster by matching the original surface thickness, density, and texture pattern — ensuring the repair is invisible even on walls with century-old character." },
      { question: "Do you work with Provo landlords and property managers?", answer: "Absolutely. We handle turnover-ready drywall repairs for rental properties near BYU and throughout Provo. Fast scheduling, professional results, and competitive pricing make us a reliable partner for property managers handling multiple units." },
      { question: "Why do Provo east-bench homes develop recurring cracks?", answer: "Provo's east bench sits on clay-heavy soil near the Wasatch fault zone. Seasonal moisture changes cause the clay to swell and shrink, shifting foundations slightly and producing cracks along drywall seams. We use flexible compounds that move with the structure, preventing the repair from re-cracking as the soil cycles." },
    ],
  },
  "saratoga-springs": {
    name: "Saratoga Springs",
    slug: "saratoga-springs",
    county: "Utah County",
    subtitle: "Expert drywall repair for Saratoga Springs — keeping pace with one of Utah's fastest-growing cities.",
    metaDescription: "Drywall repair in Saratoga Springs for new-construction homes. Nail pops, settling cracks, and builder-grade corrections in Harvest Hills, Jacobs Ranch, and lakeshore communities.",
    intro: [
      "Saratoga Springs has been one of Utah's fastest-growing cities for over a decade, which means the vast majority of homes here are new construction — and new construction comes with predictable drywall challenges. Nail pops appear as framing lumber dries, settling cracks form along seams as foundations stabilize, and builder-grade texture sometimes falls short of homeowner expectations. At Immaculate Drywall Repair, we specialize in correcting exactly these issues.",
      "We've repaired drywall in homes throughout Saratoga Springs — from the Harvest Hills and Jacobs Ranch communities to the newer neighborhoods near the lakeshore and along Redwood Road. The construction styles and builder finishes in these areas are familiar territory for us, which means faster, more accurate texture matching and repairs that blend seamlessly from day one.",
      "Saratoga Springs families are often first-time homeowners who aren't sure whether nail pops and cracks are normal (they are) or whether they need immediate attention (they do, before they worsen). We provide honest assessments — no scare tactics, no unnecessary upselling — and complete the repair with compound, texture, and paint in a single same-day visit.",
    ],
    whyChooseHeading: "Why Saratoga Springs Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Is it normal for brand-new Saratoga Springs homes to have nail pops?", answer: "Yes — completely normal. New framing lumber shrinks as it dries, pushing nail heads through the drywall surface. This typically appears in the first 2–5 years and doesn't indicate bad construction. Professional repair with properly set screws and flexible compound resolves the issue permanently." },
      { question: "Do you serve Harvest Hills and Jacobs Ranch in Saratoga Springs?", answer: "Yes — we serve all Saratoga Springs neighborhoods, including Harvest Hills, Jacobs Ranch, the lakeshore communities, and the newer developments along Redwood Road. We're available Monday through Saturday, 8 am to 8 pm." },
      { question: "Should I wait for my Saratoga Springs home to finish settling before repairing?", answer: "If your home is 2+ years old, there's no benefit to waiting — the cracks will only grow more visible. We use flexible compounds designed to absorb minor ongoing movement, so the repair holds even if some settling continues. For very new homes under a year old, we may suggest addressing the worst areas now and rechecking in 6–12 months." },
    ],
  },
  "eagle-mountain": {
    name: "Eagle Mountain",
    slug: "eagle-mountain",
    county: "Utah County",
    subtitle: "Prompt drywall repair for Eagle Mountain — professional results for Utah's western frontier.",
    metaDescription: "Drywall repair in Eagle Mountain, UT. Fixing new-construction nail pops, settling cracks, and builder-grade issues in Ranches, City Center, and Cedar Pass communities.",
    intro: [
      "Eagle Mountain has grown from a rural outpost into a thriving city of tens of thousands of residents, and nearly every home here was built within the last two decades. That recent construction means a consistent set of drywall challenges: nail pops from drying lumber, settling cracks as new foundations stabilize, and builder-grade finishes that can look rushed under close inspection. Immaculate Drywall Repair corrects all of these to a professional standard.",
      "Wind and elevation are factors in Eagle Mountain that many valley communities don't contend with. The western exposure means homes see more wind-driven dust infiltration around window frames and exterior wall penetrations, which can exacerbate small cracks. We repair these cracks with flexible compounds and proper sealing technique, preventing both the cosmetic issue and the draft that often accompanies it.",
      "Despite being farther west than our Lehi base, Eagle Mountain is well within our standard service area. We offer the same same-day completion, the same texture matching precision, and the same transparent pricing that every community receives. Compound, texture, and paint — one visit, no callbacks.",
    ],
    whyChooseHeading: "Why Eagle Mountain Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Does Eagle Mountain's western exposure cause extra drywall problems?", answer: "It can. Homes on Eagle Mountain's western ridges are more exposed to wind-driven temperature swings and dust infiltration, which stresses drywall seams around windows and exterior walls. Cracks that develop in these areas often let in small drafts as well. We repair the crack with flexible compound and proper taping, resolving both the cosmetic and performance issue." },
      { question: "Do you serve the Ranches and Cedar Pass areas of Eagle Mountain?", answer: "Yes — we serve all of Eagle Mountain, including the Ranches, Cedar Pass, City Center, and the newer developments on the south and west sides. We're available Monday through Saturday, 8 am to 8 pm. Call or text (720) 885-2838." },
      { question: "Are nail pops a sign of poor construction in my Eagle Mountain home?", answer: "No — nail pops are a normal part of new-home aging. The framing lumber used in construction shrinks as it dries over the first 2–5 years, pushing nail heads through the drywall surface. We remove the popped nails, secure the drywall with screws, compound the area, match the texture, and paint. It's a permanent fix." },
    ],
  },
  "highland": {
    name: "Highland",
    slug: "highland",
    county: "Utah County",
    subtitle: "Premium drywall repair for Highland's large-lot custom homes.",
    metaDescription: "Drywall repair in Highland, UT for custom and luxury homes. Smooth-finish matching, high-ceiling repairs, and settling cracks near Lone Peak and Alpine Highway.",
    intro: [
      "Highland is defined by spacious lots, custom architecture, and homeowners who invest in quality. The drywall finishes in Highland homes — smooth walls, specialty textures, high ceilings, and detailed trim work — demand a repair contractor who can operate at that level. Immaculate Drywall Repair provides Highland homeowners with invisible results that protect the value and appearance of their investment.",
      "Many Highland homes feature great rooms with 15-to-20-foot ceilings, open-concept floor plans with long uninterrupted wall surfaces, and premium Level 5 smooth finishes. A patch on a smooth, well-lit wall is visible from across the room if it's not done correctly. We bring professional scaffolding for tall spaces and use precision skim-coating technique to ensure the repair disappears completely.",
      "Highland's east-bench location at the base of Lone Peak means homes here experience more thermal cycling and occasional moisture issues from mountain runoff. Settling cracks near window frames and along rooflines are common, and we address them with flexible compounds that absorb seasonal movement. Same-day service keeps your schedule clear — repair, texture, and paint completed in one visit.",
    ],
    whyChooseHeading: "Why Highland Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you match Level 5 smooth finishes in Highland homes?", answer: "Yes. Level 5 smooth is one of the most demanding finishes to repair because any imperfection — a ridge, a depression, a slight texture difference — is visible under raking light. We use precision skim-coating and sanding technique to achieve a perfectly flat surface that blends invisibly with the surrounding wall." },
      { question: "Do you bring scaffolding for high-ceiling repairs in Highland?", answer: "Absolutely. Many Highland homes have vaulted ceilings, two-story entry foyers, and great rooms that exceed 15 feet. We bring professional scaffolding and have the equipment and experience to work safely at any height. The quality of the repair is identical regardless of ceiling height." },
      { question: "Does Highland's mountain-adjacent location cause extra drywall issues?", answer: "It can. Homes near the base of Lone Peak and along the Alpine Highway corridor experience more intense freeze-thaw cycling and occasional moisture from mountain runoff. These conditions contribute to stress cracks along window frames and rooflines. We use flexible compounds that accommodate thermal movement, so the repair holds through every season." },
    ],
  },
  "alpine": {
    name: "Alpine",
    slug: "alpine",
    county: "Utah County",
    subtitle: "Discreet, expert drywall repair for Alpine's exclusive mountain-view properties.",
    metaDescription: "Drywall repair in Alpine, UT for luxury and estate homes. Custom texture matching, high-ceiling work, and settling-crack repair near Box Elder and Lambert Park.",
    intro: [
      "Alpine is one of northern Utah County's most exclusive communities, with mountain-view estates, generous acreage, and interior finishes that reflect discerning taste. Drywall repair in an Alpine home isn't a standard service call — it requires an understanding of custom textures, premium paint systems, and the architectural scale of these properties. Immaculate Drywall Repair brings that understanding to every Alpine project.",
      "Estate-scale homes in Alpine present unique repair challenges. Cathedral ceilings, expansive open walls, and rooms with floor-to-ceiling windows make any inconsistency visible from significant distance. We use professional scaffolding for height access and take a methodical approach to texture matching — building up the compound in layers and replicating the exact pattern and density of the surrounding finish.",
      "Alpine sits at the base of the Wasatch Range, and the elevation brings more dramatic temperature swings and heavier snowfall than valley-floor communities. These conditions stress drywall seams and can cause moisture intrusion around roof penetrations and window frames. We repair the damage and use materials designed for high-stress environments so the fix holds season after season.",
    ],
    whyChooseHeading: "Why Alpine Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you work with the custom finishes found in Alpine estate homes?", answer: "Yes. We regularly repair homes with hand-troweled Venetian plaster, custom skip-trowel textures, Level 5 smooth finishes, and multi-coat specialty paint systems. Our three-generation expertise means we can read the existing finish and replicate it precisely — even on surfaces where the original application was one-of-a-kind." },
      { question: "How do you handle large-scale repairs in Alpine's oversized rooms?", answer: "Estate homes with cathedral ceilings and expansive walls require professional scaffolding, careful lighting assessment, and a methodical texture-building process. We treat each large-surface repair as a project, not a quick patch — ensuring the compound, texture, and paint integrate seamlessly across the entire visible plane." },
      { question: "Does Alpine's elevation affect drywall differently than valley homes?", answer: "Yes. Higher elevation means more UV exposure, greater temperature swings, and heavier snow loads — all of which stress drywall seams and contribute to cracking. We use flexible compounds rated for thermal cycling and apply reinforced tape to joints that see the most movement, ensuring lasting repairs in Alpine's demanding climate." },
    ],
  },
  "cedar-hills": {
    name: "Cedar Hills",
    slug: "cedar-hills",
    county: "Utah County",
    subtitle: "Neighborhood-quality drywall repair for Cedar Hills — small city, big standards.",
    metaDescription: "Drywall repair in Cedar Hills, UT. Settling cracks, nail pops, and texture matching for homes near Harvey Park, Cedar Ridge, and the Timpanogos foothills. Same-day service.",
    intro: [
      "Cedar Hills is a small, tight-knit community that prides itself on well-maintained homes and tidy neighborhoods. Most homes here were built during the 1990s and 2000s construction booms, which means they're now at the age where builder-grade drywall work starts showing its limitations. Nail pops, seam separations, and settling cracks are increasingly common — and they detract from the curb appeal and interior polish that Cedar Hills homeowners expect.",
      "The neighborhoods near Harvey Park, Cedar Ridge, and the foothills of Mount Timpanogos each have their own construction vintage and texture profile. We've repaired drywall in homes across all of Cedar Hills and can match knockdown, orange peel, and light-texture finishes with precision. Our familiarity with the area means faster assessments and more accurate texture replication from the first pass.",
      "Cedar Hills sits in our core service area, and our Lehi base is just minutes away. Same-day scheduling is frequently available, and most repairs are completed in a single visit — compound, texture, and paint included. No return trips, no half-finished walls.",
    ],
    whyChooseHeading: "Why Cedar Hills Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Why are Cedar Hills homes from the 2000s developing drywall issues now?", answer: "Homes built during the construction booms of the late 1990s and early 2000s are now 20–25+ years old — the point where builder-grade drywall finishing starts showing wear. Nail pops from dried lumber, cracked seam tape, and stress fractures from decades of thermal cycling all become more apparent. Professional repair brings these walls back to a finished, lasting standard." },
      { question: "Do you serve the neighborhoods near Harvey Park in Cedar Hills?", answer: "Yes — we serve all of Cedar Hills, from the Harvey Park area to Cedar Ridge and the foothills near Mount Timpanogos. We're available Monday through Saturday, 8 am to 8 pm. Call or text (720) 885-2838." },
      { question: "Can you fix texture mismatches from previous repairs in my Cedar Hills home?", answer: "Absolutely. Mismatched texture from a prior DIY or handyman repair is one of the most common issues we correct. We remove the poorly matched area, re-apply compound, and recreate the correct texture to blend with the existing wall. The result is a single, uniform surface." },
    ],
  },
  "vineyard": {
    name: "Vineyard",
    slug: "vineyard",
    county: "Utah County",
    subtitle: "Fast drywall repair for Vineyard — keeping up with Utah County's newest city.",
    metaDescription: "Drywall repair in Vineyard, UT for brand-new townhomes and single-family homes. Nail pop fixes, settling cracks, and builder-grade corrections. Same-day service.",
    intro: [
      "Vineyard has transformed from an agricultural community into one of Utah's most rapidly developing cities, with thousands of new homes, townhomes, and condominiums appearing over the past several years. With all that new construction comes a predictable wave of drywall issues: nail pops, settling cracks, and builder-grade texture that doesn't always meet expectations. At Immaculate Drywall Repair, we help Vineyard homeowners bring their walls up to the standard their new home deserves.",
      "Townhome and condominium construction makes up a significant portion of Vineyard's housing, and these attached-unit builds have their own drywall considerations. Shared walls can telegraph vibration and noise, and repairs need to be made carefully to avoid impacting adjacent units. We have experience working in Vineyard's multi-family communities and take the necessary precautions to repair only the affected area.",
      "Vineyard's lakefront setting near Utah Lake means slightly higher humidity in summer months, which can affect drywall drying times and contribute to condensation-related issues near windows. We account for these environmental factors in our repair process, using appropriate compounds and application techniques. Same-day completion from our nearby Lehi base keeps your project moving forward.",
    ],
    whyChooseHeading: "Why Vineyard Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Why do brand-new Vineyard homes already have drywall problems?", answer: "New construction drywall issues — nail pops, settling cracks, and tape separations — are completely normal. They result from framing lumber drying and foundation settling during the first 2–5 years. These aren't signs of poor construction; they're a natural part of a new home aging. Professional repair resolves them permanently." },
      { question: "Do you repair drywall in Vineyard townhomes and condos?", answer: "Yes. We work in all types of Vineyard housing, including townhomes, condominiums, and single-family homes. For attached units, we take special care to repair only the affected drywall without impacting shared walls or adjacent units." },
      { question: "Does Vineyard's proximity to Utah Lake cause drywall issues?", answer: "It can contribute. Higher summer humidity near the lake can lead to condensation around windows, which occasionally causes water spots or soft drywall near window sills. We repair the affected material and recommend proper ventilation to prevent recurrence." },
    ],
  },
  "spanish-fork": {
    name: "Spanish Fork",
    slug: "spanish-fork",
    county: "Utah County",
    subtitle: "Reliable drywall repair for Spanish Fork — serving homes from the river bottoms to the east bench.",
    metaDescription: "Drywall repair in Spanish Fork, UT. Water damage repair, settling cracks, and texture matching for homes near Canyon Creek, the Spanish Fork River, and Maple Street.",
    intro: [
      "Spanish Fork offers a blend of small-town character and steady growth, with a housing stock that spans from historic homes near Maple Street to newer subdivisions along the east bench and canyon corridor. At Immaculate Drywall Repair, we serve the full range — matching vintage plaster textures in older homes and correcting builder-grade issues in new construction with equal precision.",
      "The Spanish Fork River corridor and canyon mouth location bring unique moisture considerations to local homes. Spring runoff, higher water tables near the river bottoms, and canyon wind-driven moisture can all contribute to drywall issues — from water stains on basement walls to condensation damage near windows. We address these repairs at the source, removing all compromised material before restoring the surface.",
      "Spanish Fork is on the southern edge of our service area, and we're committed to providing the same quality and same-day turnaround here that homeowners closer to our Lehi base receive. Compound, texture, and paint — completed in one visit, with no return trips. Call or text (720) 885-2838 to schedule.",
    ],
    whyChooseHeading: "Why Spanish Fork Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Do Spanish Fork's river-bottom homes have extra moisture-related drywall issues?", answer: "They can. Homes near the Spanish Fork River sit on higher water tables and are more exposed to spring runoff moisture. This can cause basement wall dampness, window condensation, and occasional water intrusion that affects drywall. We remove all water-damaged material and restore the surface after confirming the area is dry and the moisture source has been addressed." },
      { question: "Can you match the textures in older Spanish Fork homes near downtown?", answer: "Yes. Historic homes near Maple Street and the original town center often have hand-applied plaster textures or heavy drywall finishes from the mid-20th century. We replicate these vintage patterns using specialized tools and techniques, so the repair blends invisibly with the surrounding wall." },
      { question: "How far is Spanish Fork from your home base?", answer: "Spanish Fork is about 25–30 minutes south of our Lehi base. We serve Spanish Fork regularly and offer the same same-day completion and transparent pricing as every other community in our service area. We're open Monday through Saturday, 8 am to 8 pm." },
    ],
  },
  "springville": {
    name: "Springville",
    slug: "springville",
    county: "Utah County",
    subtitle: "Artful drywall repair for Springville — the Art City deserves flawless walls.",
    metaDescription: "Drywall repair in Springville (Art City), UT. Historic plaster repair, settling cracks, and texture matching for homes near Main Street, Hobble Creek, and east-bench neighborhoods.",
    intro: [
      "Known as Art City, Springville has a deep appreciation for craftsmanship — and that extends to how homeowners care for their properties. The city's housing ranges from beautifully maintained historic homes along Main Street with original plaster finishes to contemporary builds on the east bench with smooth modern walls. At Immaculate Drywall Repair, we match the craftsmanship standard that Springville expects.",
      "Springville's east-bench neighborhoods sit on clay soils that swell with moisture and contract during dry months. This seasonal soil movement puts persistent stress on foundations, which translates to diagonal cracks near windows, along ceiling seams, and at wall-to-wall joints. We repair these cracks with flexible compounds and reinforced taping that absorb ongoing movement, preventing the frustrating cycle of cracks reappearing each season.",
      "The Hobble Creek area and canyon-adjacent properties face additional moisture exposure from spring runoff and canyon breezes. Water-damaged drywall in basements and lower floors is more common here than in drier valley locations. We remove all compromised material, verify the area is dry, and restore the surface completely — compound, texture, and paint in one same-day visit.",
    ],
    whyChooseHeading: "Why Springville Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Can you repair plaster walls in Springville's historic homes?", answer: "Yes. Springville's older homes — especially those near Main Street and the historic downtown — feature hand-applied plaster that requires specialized repair technique. We match the original surface thickness, density, and texture pattern so the repair is invisible, preserving the character of your historic home." },
      { question: "Why do east-bench Springville homes develop recurring cracks?", answer: "Clay soils on Springville's east bench expand when wet and shrink when dry, shifting foundations slightly with each season. That movement shows up as cracks in drywall seams. We use flexible compounds that move with the structure, providing a repair that holds through multiple moisture cycles rather than re-cracking each spring." },
      { question: "Do you serve the Hobble Creek area of Springville?", answer: "Yes — we serve all of Springville, including the Hobble Creek corridor, east-bench neighborhoods, and the areas near downtown and Main Street. We're open Monday through Saturday, 8 am to 8 pm. Call or text (720) 885-2838." },
    ],
  },
  "mapleton": {
    name: "Mapleton",
    slug: "mapleton",
    county: "Utah County",
    subtitle: "Careful drywall repair for Mapleton's quiet streets and bench-view homes.",
    metaDescription: "Drywall repair in Mapleton, UT for east-bench and custom homes. Settling cracks, high-ceiling repairs, and precision texture matching near Maple Creek and 1600 North.",
    intro: [
      "Mapleton is a peaceful residential community on Utah County's east bench, known for its wide lots, mountain views, and homes that range from established ramblers to newer custom builds. The drywall in these properties requires a careful, detail-oriented repair approach — visible patches don't belong in Mapleton's quiet, well-maintained neighborhoods. Immaculate Drywall Repair provides that level of care on every project.",
      "East-bench construction in Mapleton contends with clay soils and proximity to the Wasatch Range, both of which contribute to drywall stress. Seasonal soil expansion creates settling cracks, while mountain-influenced temperature swings cause thermal stress along seams and around window frames. We repair these conditions with flexible compounds and reinforced tape that accommodate ongoing environmental movement.",
      "Mapleton is on the southern end of our service area, but our commitment to quality and same-day completion is unchanged. We arrive with all materials — compound, texture tools, and paint — and complete the repair in a single visit. Custom-home owners in Mapleton can expect the same precision texture matching and clean workmanship that defines every Immaculate Drywall Repair project.",
    ],
    whyChooseHeading: "Why Mapleton Homeowners Choose Immaculate Drywall Repair",
    faqs: [
      { question: "Do Mapleton's clay soils cause drywall cracking?", answer: "Yes. Mapleton sits on expansive clay that swells with moisture and contracts when dry. This seasonal movement shifts foundations and framing, producing diagonal cracks near windows and along ceiling-to-wall seams. We use flexible compounds and reinforced taping designed to absorb this cyclical movement, so the repair holds through every season." },
      { question: "Can you handle custom-home repairs with high ceilings in Mapleton?", answer: "Absolutely. Many Mapleton custom homes have vaulted ceilings, great rooms, and expansive wall surfaces. We bring professional scaffolding and have the experience to work at any height. The compound, texture, and paint process is identical whether the repair is at 8 feet or 20 feet — the quality never changes." },
      { question: "How far is Mapleton from your base?", answer: "Mapleton is about 30–35 minutes south of our Lehi base. We serve Mapleton regularly and provide the same same-day completion and professional results as every other community in our service area. We're open Monday through Saturday, 8 am to 8 pm. Call or text (720) 885-2838 to schedule." },
    ],
  },
};

export const cityList = Object.values(cityData);

export const saltLakeCountyCities = cityList.filter(c => c.county === "Salt Lake County");
export const utahCountyCities = cityList.filter(c => c.county === "Utah County");

export const tier1Cities = [
  cityData["salt-lake-city"],
  cityData["west-valley-city"],
  cityData["sandy"],
  cityData["south-jordan"],
  cityData["draper"],
  cityData["provo"],
  cityData["orem"],
  cityData["lehi"],
  cityData["west-jordan"],
  cityData["american-fork"],
];
