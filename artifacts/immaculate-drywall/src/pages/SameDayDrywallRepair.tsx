import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, Clock } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { AreasWeServe } from "@/components/AreasWeServe";
import { ServiceSchema } from "@/components/ServiceSchema";
import { PageHero } from "@/components/PageHero";
import { ServiceCTA } from "@/components/ServiceCTA";
import { ServiceFaqs } from "@/components/ServiceFaqs";
import { fadeUp, getReducedVariants } from "@/lib/animations";

const pageFaqs = [
  { question: "Do you also paint the wall during the same-day visit?", answer: "Yes — every same-day repair includes texture matching and color-matched paint. We complete the full cycle — patch, tape, sand, texture, and paint — before we leave. You won't need to schedule a separate painting appointment." },
  { question: "How do you schedule a same-day drywall repair?", answer: "Call or text us at (720) 885-2838 or submit a request through our contact form. Same-day service is available Monday through Saturday. We recommend morning bookings for the best availability." },
  { question: "What types of repairs qualify for same-day completion?", answer: "Most standard repairs qualify: holes of any size, crack repairs, nail pops, water stain restoration (once the source is stopped), ceiling patches, and texture matching. Larger full-room restorations may require a planned timeline, which we'll discuss during your estimate." },
];

export default function SameDayDrywallRepair() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Same-Day Drywall Repair Utah | One-Visit Service, Lehi Based"
        description="Need drywall repair today? Fast same-day drywall repair services for holes, cracks, and damaged walls."
        canonical="https://immaculatedrywallrepair.com/same-day-drywall-repair"
      />
      <FaqSchema faqs={pageFaqs} />
      <ServiceSchema
        serviceName="Same-Day Drywall Repair"
        serviceDescription="Fast same-day drywall repair in Utah. Repair, texture matching, and paint completed in a single visit. Available Monday through Saturday in Utah County and Salt Lake County."
        serviceUrl="https://immaculatedrywallrepair.com/same-day-drywall-repair"
      />

      <PageHero
        eyebrow="Drywall Repair Services"
        title="Same-Day Drywall Repair in Utah County"
        description="Most drywall repairs completed in a single visit — including texture matching and paint. No multi-day projects, no return trips."
      />

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">How We Complete Repairs in One Visit</h2>
              <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Most drywall repair companies schedule the repair for one day and the paint for another — or worse, they come back three or four times. At Immaculate Drywall Repair, our efficient workflow allows us to complete the repair, texture matching, and paint all in a single visit for the majority of projects.
                </p>
                <p>
                  How is this possible? It comes down to experience, technique, and the right materials. Ivan Johnson has over 10 years of hands-on drywall experience and uses fast-setting compounds that allow him to complete multiple coats in the time most contractors finish one. Combined with efficient sanding techniques and spray-applied texture matching, a repair that takes other companies two days takes us hours.
                </p>
                <p>
                  Same-day completion means less disruption to your daily life. No need to rearrange your schedule for a second appointment. No waiting days with half-finished walls. You get up in the morning with damaged drywall, and by the afternoon you have walls that look like the damage never happened.
                </p>
                <p>
                  Same-day service is available Monday through Saturday for most standard drywall repair projects. Larger projects or full room restorations may require a planned timeline, which we'll discuss during your free estimate.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/drywall-repair" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
                  ← Back to all drywall repair services
                </Link>
              </div>
            </m.div>

            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
              <div className="bg-accent/5 rounded-2xl border border-accent/20 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-primary">Same-Day Timeline</h3>
                    <p className="text-sm text-muted-foreground">A typical single-visit repair</p>
                  </div>
                </div>
                <ol className="space-y-4">
                  {[
                    { time: "Morning", step: "Arrive on-site, protect surrounding area, begin repair" },
                    { time: "Mid-Morning", step: "First coat of compound applied and drying" },
                    { time: "Late Morning", step: "Second coat applied, sanded smooth between coats" },
                    { time: "Early Afternoon", step: "Final coat, precision sanding, texture application" },
                    { time: "Afternoon", step: "Primer and color-matched paint applied to complete" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-24 shrink-0 text-xs font-bold text-accent bg-accent/5 rounded-lg px-2 py-1 text-center">{item.time}</span>
                      <span className="text-foreground/80 text-sm">{item.step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-white rounded-2xl border border-border p-8 mt-6">
                <h3 className="font-display text-xl font-bold text-primary mb-6">Ideal for Same-Day Completion</h3>
                <ul className="space-y-4">
                  {[
                    "Drywall hole repair — any size, single or multiple holes",
                    "Ceiling water stain repair (once source is stopped)",
                    "Crack repair along seams, corners, and stress points",
                    "Nail pops and fastener repairs",
                    "Texture matching and paint touch-ups",
                    "Pre-sale or move-in preparation repairs",
                    "Landlord and property management turnover repairs",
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
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Why Same-Day Matters</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Your time is valuable. Multi-day repair projects mean rearranging your schedule, moving furniture more than once, and living with construction dust for days. Our same-day approach eliminates all of that — one visit, one disruption, done.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { title: "Less Disruption", desc: "One visit instead of two or three. Your routine stays intact." },
                { title: "Faster Results", desc: "Wake up with damage, go to bed with flawless walls. That's the Immaculate promise." },
                { title: "No Callbacks", desc: "Everything — repair, texture, paint — completed before we leave." },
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

      <ServiceFaqs title="Same-Day Repair FAQs" faqs={pageFaqs} />

      <AreasWeServe />

      <ServiceCTA
        title="Get It Fixed Today"
        description="Schedule your same-day drywall repair. Call now or request a free estimate online — most repairs are completed the same day you book."
      />
    </div>
  );
}
