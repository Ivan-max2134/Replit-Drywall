import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import { Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";

const pageFaqs = [
  { question: "What causes drywall cracks in Utah homes?", answer: "Utah's clay-heavy soils, wide seasonal temperature swings, and new construction settling are the primary causes. Hairline cracks at seams indicate normal settling or tape failure. Diagonal cracks near windows and doors often signal structural movement. Each type requires a different repair method." },
  { question: "Why do drywall cracks keep coming back after repair?", answer: "Recurring cracks usually mean the original repair didn't address the underlying cause or used rigid compound in an area that continues to move. We diagnose the cause first and use flexible compounds where needed so the repair absorbs future shifts without re-cracking." },
  { question: "Should I worry about a crack in my drywall?", answer: "Most drywall cracks are cosmetic — caused by normal settling, temperature changes, or tape failure. However, wide diagonal cracks near windows and doors can indicate foundation movement. We assess every crack and let you know if it's cosmetic or something to investigate further." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" } }),
} as unknown as Variants;

export default function DrywallCrackRepair() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Drywall Crack Repair | Wall Crack Repair Experts"
        description="Professional drywall crack repair for settling cracks, stress cracks, and damaged walls. Clean repairs that restore your wall's appearance."
        canonical="https://immaculatedrywallrepair.com/drywall-crack-repair"
      />
      <FaqSchema faqs={pageFaqs} />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Drywall Repair Services</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Drywall Crack Repair in Utah County
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Hairline cracks, stress fractures, and settling damage repaired with professional techniques that prevent recurrence.
          </p>
        </div>
      </div>

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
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
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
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
                      <span className="w-6 h-6 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 font-bold text-accent text-sm">{i + 1}</span>
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-3xl mx-auto text-center">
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
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">Crack Repair FAQs</h2>
          </motion.div>
          <Accordion type="single" collapsible className="space-y-2.5">
            {pageFaqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`} className="bg-white border border-border rounded-xl px-6 overflow-hidden hover:border-accent/30 transition-colors">
                <AccordionTrigger className="text-base font-semibold text-primary hover:no-underline py-5 text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-sm pb-5">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-6 text-center">
            <Link href="/faq" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors text-sm">
              View all FAQs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Cracks in Your Walls or Ceiling?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Get a free assessment and estimate. We'll identify the type and cause, then fix it right the first time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Get Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+17208852838" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white text-white hover:bg-white/10 transition-all">
              <Phone className="w-4 h-4" /> (720) 885-2838
            </a>
          </div>
          <p className="text-white/60 text-sm mt-6">
            <Link href="/service-areas" className="underline hover:text-white transition-colors">View all service areas</Link> we cover across Utah County and Salt Lake County.
          </p>
        </div>
      </section>
    </div>
  );
}
