export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityData {
  name: string;
  slug: string;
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
};

export const cityList = Object.values(cityData);
