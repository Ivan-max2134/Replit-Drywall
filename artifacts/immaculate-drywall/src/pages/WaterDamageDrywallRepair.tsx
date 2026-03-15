import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { AreasWeServe } from "@/components/AreasWeServe";
import { ServiceSchema } from "@/components/ServiceSchema";
import { PageHero } from "@/components/PageHero";
import { ServiceCTA } from "@/components/ServiceCTA";
import { ServiceFaqs } from "@/components/ServiceFaqs";
import { fadeUp, getReducedVariants } from "@/lib/animations";

const pageFaqs = [
  { question: "Can you repair drywall after a leak or flood?", answer: "Yes — once the water source has been stopped and the area is dry, we remove all compromised drywall, install new material where needed, and restore the surface with texture matching and stain-blocking paint. Most water damage repairs are completed same-day." },
  { question: "How soon should water-damaged drywall be repaired to prevent mold?", answer: "As soon as the water source is stopped. Mold can begin growing within 24-48 hours in wet drywall. The longer compromised material stays in place, the greater the risk of mold spreading behind the wall. We offer same-day service once the source has been addressed." },
  { question: "Do you repair water damage on both walls and ceilings?", answer: "Yes — we handle water damage restoration on walls and ceilings. Ceiling water damage is especially common from roof leaks and burst pipes. We remove all compromised material, install new drywall where needed, match texture, and apply stain-blocking primer and paint." },
];

export default function WaterDamageDrywallRepair() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Water Damage Drywall Repair Utah | Leak & Moisture Restoration"
        description="Repair water damaged drywall after leaks or flooding. Remove damaged drywall and restore walls and ceilings with professional repairs."
        canonical="https://immaculatedrywallrepair.com/water-damage-drywall-repair"
      />
      <FaqSchema faqs={pageFaqs} />
      <ServiceSchema
        serviceName="Water Damage Drywall Repair"
        serviceDescription="Repair water damaged drywall after leaks or flooding. Full removal of compromised material, mold-resistant replacement, texture matching, and same-day service in Utah."
        serviceUrl="https://immaculatedrywallrepair.com/water-damage-drywall-repair"
      />

      <PageHero
        eyebrow="Drywall Repair Services"
        title="Water Damage Drywall Repair in Utah County"
        description="Leak stains, soft spots, bubbling, and sagging drywall restored to like-new condition — with proper moisture assessment before every repair."
      />

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Professional Water Damage Restoration</h2>
              <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Water damage is one of the most urgent drywall repair needs — and one of the most important to get right. When water soaks into drywall, the gypsum core weakens, paper facing separates, and the structural integrity of the panel is compromised. Simply painting over a water stain doesn't fix the problem and can lead to mold growth behind the wall.
                </p>
                <p>
                  At Immaculate Drywall Repair, we approach every water damage repair with a thorough assessment first. We verify that the water source has been stopped — whether that's a roof leak, pipe burst, appliance malfunction, or condensation issue. If the source hasn't been resolved, we'll let you know before proceeding, because repairing drywall over an active leak wastes your money.
                </p>
                <p>
                  Once the source is confirmed dry, we remove all compromised drywall — not just the visibly stained area, but any section that feels soft, spongy, or shows signs of moisture. We install new drywall, tape and mud the seams, apply your existing ceiling or wall texture, and finish with stain-blocking primer and color-matched paint. Most water damage repairs can be completed in a single visit.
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
              <div className="bg-amber-50 rounded-2xl border border-amber-200 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="w-6 h-6 text-amber-600" />
                  <h3 className="font-display text-xl font-bold text-amber-900">Important: Source Must Be Fixed First</h3>
                </div>
                <p className="text-amber-800 leading-relaxed">
                  We always verify that the water source has been stopped before beginning drywall repair. If you have an active leak, contact a plumber or roofer first. We're happy to recommend trusted professionals in the area. Once the source is dry, we can restore your drywall — usually same-day.
                </p>
              </div>

              <div className="bg-muted/30 rounded-2xl border border-border p-8 mt-6">
                <h3 className="font-display text-xl font-bold text-primary mb-6">Signs of Water Damage in Drywall</h3>
                <ul className="space-y-4">
                  {[
                    "Yellow or brown stains on ceilings or walls",
                    "Bubbling, peeling, or flaking paint",
                    "Soft or spongy spots when pressed",
                    "Sagging or bowing ceiling panels",
                    "Musty smell near walls or in closed rooms",
                    "Visible mold spots along baseboards or ceiling edges",
                    "Warped or swollen drywall seams",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-border p-8 mt-6">
                <h3 className="font-display text-xl font-bold text-primary mb-6">Our Water Damage Repair Process</h3>
                <ol className="space-y-4">
                  {[
                    "Verify the water source has been stopped and area is dry",
                    "Remove all compromised drywall — including hidden soft spots",
                    "Install new drywall with mold-resistant materials when appropriate",
                    "Tape, mud, and sand for a seamless transition",
                    "Apply stain-blocking primer to prevent bleed-through",
                    "Match existing texture and finish with color-matched paint",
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
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Don't Just Paint Over Water Damage</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Painting over water stains might hide the evidence temporarily, but the underlying damage remains — and can worsen over time. Compromised drywall can harbor mold, weaken structural integrity, and lead to much more expensive repairs down the road. Professional repair now saves money later.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { title: "Full Removal", desc: "We cut out all compromised material — not just what's visible on the surface." },
                { title: "Mold Prevention", desc: "Mold-resistant drywall and primer used where moisture risk is elevated." },
                { title: "Complete Restoration", desc: "Texture matched and painted so you'd never know the damage occurred." },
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

      <ServiceFaqs title="Water Damage FAQs" faqs={pageFaqs} />

      <AreasWeServe />

      <ServiceCTA
        title="Water Damage on Your Walls or Ceiling?"
        description="Don't wait — water damage gets worse over time. Get a free estimate and we'll have your walls looking like new, usually in a single visit."
      />
    </div>
  );
}
