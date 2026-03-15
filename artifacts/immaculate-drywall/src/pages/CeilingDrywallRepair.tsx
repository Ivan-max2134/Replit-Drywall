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
  { question: "Can water stains on a ceiling be fully removed?", answer: "Yes. We remove the stained and compromised drywall, install new material if needed, apply stain-blocking primer, match the existing ceiling texture, and paint. The result is a ceiling that looks like the water damage never happened. We always verify the water source has been stopped first." },
  { question: "Can a sagging ceiling be repaired without replacing the entire panel?", answer: "In most cases, yes. If the drywall is still structurally sound, we re-secure it to the joists and refinish the surface. If the panel is compromised from moisture, we replace only the affected section — not the entire ceiling." },
  { question: "What causes cracks in ceilings?", answer: "Common causes include foundation settling, truss uplift from seasonal temperature changes, moisture exposure, and normal aging of tape joints. We assess the cause before repairing so we can choose the right technique to prevent recurrence." },
];

export default function CeilingDrywallRepair() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Ceiling Drywall Repair Utah | Fix Cracks, Holes & Water Damage"
        description="Expert ceiling drywall repair for cracks, holes, and water damage. Professional repairs that blend perfectly with your ceiling texture."
        canonical="https://immaculatedrywallrepair.com/ceiling-drywall-repair"
      />
      <FaqSchema faqs={pageFaqs} />
      <ServiceSchema
        serviceName="Ceiling Drywall Repair"
        serviceDescription="Expert ceiling drywall repair for cracks, holes, water stains, and sagging panels. Professional texture matching and same-day service in Utah County and Salt Lake County."
        serviceUrl="https://immaculatedrywallrepair.com/ceiling-drywall-repair"
      />

      <PageHero
        eyebrow="Drywall Repair Services"
        title="Ceiling Drywall Repair in Utah County"
        description="Water stains, sagging panels, cracks, and texture damage — we restore ceilings to like-new condition with expert finishing and same-day service."
      />

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Expert Ceiling Repair for Utah Homes</h2>
              <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Ceiling drywall repair is one of the most technically demanding types of drywall work. Gravity pulls against the compound, texture application overhead requires specialized skill, and any imperfection is visible from every angle in the room. That's why ceiling repairs require a dedicated specialist — not a general handyman.
                </p>
                <p>
                  At Immaculate Drywall Repair, we handle every type of ceiling damage Utah homeowners encounter. From water stains left by roof leaks or burst pipes to cracks caused by foundation settling, from sagging panels due to moisture exposure to texture repairs after electrical or plumbing work — we've seen and fixed it all.
                </p>
                <p>
                  Our ceiling repair process starts with a thorough assessment to ensure the underlying cause has been addressed. We then remove compromised drywall if necessary, install new material, apply compound and sand to a smooth finish, and recreate your existing ceiling texture — whether that's knockdown, orange peel, smooth, or popcorn. Finally, we apply color-matched paint so the repair is completely invisible.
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
                <h3 className="font-display text-xl font-bold text-primary mb-6">Types of Ceiling Damage We Repair</h3>
                <ul className="space-y-4">
                  {[
                    "Water stains from roof leaks, pipe bursts, or condensation",
                    "Sagging or bowed ceiling panels from moisture exposure",
                    "Cracks along seams, corners, or spanning the ceiling",
                    "Nail pops pushing through the ceiling surface",
                    "Texture damage from scraping, painting, or previous repairs",
                    "Holes from lighting, fan, or speaker installations",
                    "Popcorn ceiling patch repairs and texture transitions",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-border p-8 mt-6">
                <h3 className="font-display text-xl font-bold text-primary mb-6">Ceiling Textures We Match</h3>
                <ul className="space-y-4">
                  {[
                    "Knockdown — the most popular ceiling finish in Utah homes",
                    "Orange peel — subtle, consistent stippled texture",
                    "Smooth finish — requires precision skim coating",
                    "Popcorn / acoustic — matched for seamless patch blending",
                    "Skip trowel — hand-applied artisan texture restoration",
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
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Why Ceiling Repair Requires a Specialist</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Ceiling work is fundamentally different from wall repair. The overhead angle changes how compound adheres, how texture is applied, and how imperfections catch light. Our decade of experience with ceiling-specific techniques means your repair will be truly invisible — not just "close enough."
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { title: "Overhead Expertise", desc: "Specialized techniques for compound and texture application against gravity." },
                { title: "Texture Precision", desc: "Knockdown, orange peel, smooth, popcorn — matched from any angle." },
                { title: "Structural Assessment", desc: "We verify the cause is resolved before repairing to prevent recurrence." },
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

      <ServiceFaqs title="Ceiling Repair FAQs" faqs={pageFaqs} />

      <AreasWeServe />

      <ServiceCTA
        title="Ceiling Damage? We Can Fix It."
        description="Get a free estimate for your ceiling repair. Send us a photo for a quick quote or schedule an in-home assessment."
      />
    </div>
  );
}
