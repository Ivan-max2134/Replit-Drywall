import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { AreasWeServe } from "@/components/AreasWeServe";
import { ServiceSchema } from "@/components/ServiceSchema";
import { PageHero } from "@/components/PageHero";
import { ServiceCTA } from "@/components/ServiceCTA";
import { ServiceFaqs } from "@/components/ServiceFaqs";
import { fadeUp, getReducedVariants } from "@/lib/animations";

const pageFaqs = [
  { question: "Can a large hole in drywall be repaired, or do I need to replace the whole wall?", answer: "Almost never do you need a full wall replacement. We repair holes of any size — from small doorknob dings to full-sheet replacements. Larger holes get proper backing, new drywall, taped seams, and multiple coats of compound. Only extreme full-wall damage requires replacement." },
  { question: "Can you fix a hole in drywall the same day, even for large holes?", answer: "Yes — most hole repairs, including large ones, are completed same-day. We use fast-setting compounds and efficient techniques to patch, texture match, and paint in a single visit. Very large multi-hole projects may occasionally require a follow-up." },
  { question: "Why do DIY drywall hole patches often look bad?", answer: "DIY patches usually fail because of improper backing, too little compound, skipping the sanding steps, or not matching the wall texture. Our multi-step process — proper backing, multiple compound coats, precision sanding, texture matching, and paint — produces invisible results." },
];

export default function DrywallHoleRepair() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Drywall Hole Repair Utah | Professional Patching & Texture Match"
        description="Professional drywall hole repair for small and large wall damage. Seamless patching and texture matching that restores your walls perfectly."
        canonical="https://immaculatedrywallrepair.com/drywall-hole-repair"
      />
      <FaqSchema faqs={pageFaqs} />
      <ServiceSchema
        serviceName="Drywall Hole Repair"
        serviceDescription="Professional drywall hole repair for small and large wall damage. Seamless patching, texture matching, and paint that restores your walls perfectly. Same-day service in Utah."
        serviceUrl="https://immaculatedrywallrepair.com/drywall-hole-repair"
      />

      <PageHero
        eyebrow="Drywall Repair Services"
        title="Drywall Hole Repair in Utah County"
        description="From small nail holes to large punch-throughs — any size hole patched, textured, and painted to match your existing wall perfectly."
      />

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Professional Hole Repair That Disappears</h2>
              <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Holes in drywall are one of the most common repair needs for Utah homeowners. Whether it's a doorknob punch-through, a plumbing access hole that was never properly closed, or accidental damage from furniture or moving, the fix requires more than a quick spackle job if you want invisible results.
                </p>
                <p>
                  At Immaculate Drywall Repair, we use a multi-step process for every hole repair. Small holes get filled with setting-type compound and sanded smooth. Medium holes receive a California patch or mesh backing for structural integrity. Large holes — from fist-sized to full sheet replacements — get proper backing, new drywall, taped seams, and multiple coats of compound before finishing.
                </p>
                <p>
                  Every repair includes precision texture matching and interior paint so the patched area blends seamlessly into the surrounding wall. In most cases, we complete the entire process — patch, texture, and paint — in a single same-day visit.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <Link href="/drywall-repair" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
                  ← Back to all drywall repair services
                </Link>
                <Link href="/what-to-expect" className="inline-flex items-center gap-2 text-accent/80 font-semibold hover:text-primary transition-colors text-sm">
                  Learn what to expect during your repair <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </m.div>

            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
              <div className="bg-muted/30 rounded-2xl border border-border p-8">
                <h3 className="font-display text-xl font-bold text-primary mb-6">Common Causes of Drywall Holes</h3>
                <ul className="space-y-4">
                  {[
                    "Doorknob impacts — the most common cause in residential homes",
                    "Plumbing and electrical access holes left open after work",
                    "Moving furniture and appliances through tight hallways",
                    "Accidental impacts from kids, pets, or everyday life",
                    "Failed DIY patches that cracked, bubbled, or don't match",
                    "Anchor and bracket removal leaving oversized holes",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-border p-8 mt-6">
                <h3 className="font-display text-xl font-bold text-primary mb-6">What's Included</h3>
                <ul className="space-y-4">
                  {[
                    "Free in-person or photo-based estimate",
                    "Proper backing and structural support for larger holes",
                    "Multi-coat compound application and sanding",
                    "Texture matching to surrounding wall finish",
                    "Color-matched interior paint to complete the repair",
                    "Same-day completion for most projects",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Why Homeowners Choose Immaculate for Hole Repair</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Most handymen can fill a hole, but making it invisible takes real skill. Our three-generation background in drywall finishing means we understand how compound, texture, and paint interact — and how to make them match perfectly every time.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { title: "Any Size Hole", desc: "Thumbnail dings to full-sheet replacements — no job is too small or too large." },
                { title: "Invisible Results", desc: "Texture and paint matched so precisely you won't find the repair." },
                { title: "One-Visit Service", desc: "Patch, texture, and paint completed in a single same-day visit." },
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

      <ServiceFaqs title="Hole Repair FAQs" faqs={pageFaqs} />

      <AreasWeServe />

      <ServiceCTA
        title="Need a Drywall Hole Fixed?"
        description="Get a free estimate today. Text us a photo for a quick quote or schedule an on-site assessment."
      />
    </div>
  );
}
