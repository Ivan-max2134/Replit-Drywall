import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2 } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { AreasWeServe } from "@/components/AreasWeServe";
import { ServiceSchema } from "@/components/ServiceSchema";
import { PageHero } from "@/components/PageHero";
import { ServiceCTA } from "@/components/ServiceCTA";
import { ServiceFaqs } from "@/components/ServiceFaqs";
import { fadeUp, getReducedVariants } from "@/lib/animations";

const pageFaqs = [
  { question: "What causes drywall cracks in Utah homes?", answer: "Utah's clay-heavy soils, wide seasonal temperature swings, and new construction settling are the primary causes. Hairline cracks at seams indicate normal settling or tape failure. Diagonal cracks near windows and doors often signal structural movement. Each type requires a different repair method." },
  { question: "Why do drywall cracks keep coming back after repair?", answer: "Recurring cracks usually mean the original repair didn't address the underlying cause or used rigid compound in an area that continues to move. We diagnose the cause first and use flexible compounds where needed so the repair absorbs future shifts without re-cracking." },
  { question: "Should I worry about a crack in my drywall?", answer: "Most drywall cracks are cosmetic — caused by normal settling, temperature changes, or tape failure. However, wide diagonal cracks near windows and doors can indicate foundation movement. We assess every crack and let you know if it's cosmetic or something to investigate further." },
];

export default function DrywallCrackRepair() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Drywall Crack Repair in Utah | Settling & Stress Crack Experts"
        description="Professional drywall crack repair for settling cracks, stress cracks, and damaged walls. Clean repairs that restore your wall's appearance."
        canonical="https://immaculatedrywallrepair.com/drywall-crack-repair"
      />
      <FaqSchema faqs={pageFaqs} />
      <ServiceSchema
        serviceName="Drywall Crack Repair"
        serviceDescription="Professional drywall crack repair for settling cracks, stress cracks, and seam failures. Root cause analysis and flexible compounds prevent recurrence. Serving Utah County and Salt Lake County."
        serviceUrl="https://immaculatedrywallrepair.com/drywall-crack-repair"
      />

      <PageHero
        eyebrow="Drywall Repair Services"
        title="Drywall Crack Repair in Utah County"
        description="Hairline cracks, stress fractures, and settling damage repaired with professional techniques that prevent recurrence."
      />

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Understanding Drywall Cracks in Utah Homes</h2>
              <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Drywall cracks are extremely common in Utah homes due to the region's unique combination of clay-heavy soils, seasonal temperature swings, and new construction settling. A crack doesn't necessarily mean your home is structurally compromised, but it does need the right repair approach to prevent it from returning.
                </p>
                <p>
                  At Immaculate Drywall Repair, we start every crack repair by assessing the type and cause. Hairline cracks at drywall seams usually indicate normal settling or tape failure. Diagonal cracks near windows and doors often signal structural movement. Stair-step cracks along corners can mean the framing has shifted. Each type requires a different repair method.
                </p>
                <p>
                  Our approach goes beyond simply filling the crack with compound. We cut out failed tape and re-tape joints with fiberglass mesh or paper tape depending on the application. For cracks in movement-prone areas, we use flexible setting compounds that absorb minor structural shifts without re-cracking. Every repair is finished with texture matching and paint so the crack becomes invisible.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/drywall-repair" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
                  ← Back to all drywall repair services
                </Link>
              </div>
            </m.div>

            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
              <div className="bg-muted/30 rounded-2xl border border-border p-8">
                <h3 className="font-display text-xl font-bold text-primary mb-6">Types of Drywall Cracks</h3>
                <ul className="space-y-4">
                  {[
                    "Hairline cracks — thin surface cracks from normal house settling",
                    "Seam cracks — along taped joints where tape has failed or compound has shrunk",
                    "Corner cracks — at inside or outside corners where metal bead or tape has separated",
                    "Diagonal stress cracks — near doors and windows from structural movement",
                    "Stair-step cracks — following the drywall fastener pattern, indicating framing shift",
                    "Ceiling-to-wall junction cracks — caused by truss uplift or seasonal expansion",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-border p-8 mt-6">
                <h3 className="font-display text-xl font-bold text-primary mb-6">Our Crack Repair Process</h3>
                <ol className="space-y-4">
                  {[
                    "Assess the crack type and underlying cause before starting",
                    "Remove failed tape or compound along the crack line",
                    "Apply fiberglass mesh or paper tape based on the repair type",
                    "Use flexible or setting compound for movement-prone areas",
                    "Sand smooth, match existing wall texture, and paint to blend",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-lg bg-accent/5 flex items-center justify-center shrink-0 font-bold text-accent text-sm">{i + 1}</span>
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Why Cracks Come Back — And How We Prevent It</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              The number one complaint with crack repair is recurrence. That happens when the repair doesn't address the underlying cause or uses rigid compound in areas that continue to move. Our approach uses the right materials for each situation so the repair lasts.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { title: "Root Cause Analysis", desc: "We diagnose why the crack formed before choosing a repair method." },
                { title: "Flexible Compounds", desc: "Movement-prone areas get flexible materials that absorb future shifts." },
                { title: "Proper Re-Taping", desc: "Failed tape is removed and replaced — not just skimmed over." },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl border border-border p-6 text-center">
                  <h3 className="font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </m.div>
        </div>
      </section>

      <ServiceFaqs title="Crack Repair FAQs" faqs={pageFaqs} />

      <AreasWeServe />

      <ServiceCTA
        title="Cracks in Your Walls or Ceiling?"
        description="Get a free assessment and estimate. We'll identify the type and cause, then fix it right the first time."
      />
    </div>
  );
}
