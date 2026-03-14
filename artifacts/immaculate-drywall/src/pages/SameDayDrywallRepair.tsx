import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import { Phone, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";

const pageFaqs = [
  { question: "Do you also paint the wall during the same-day visit?", answer: "Yes — every same-day repair includes texture matching and color-matched paint. We complete the full cycle — patch, tape, sand, texture, and paint — before we leave. You won't need to schedule a separate painting appointment." },
  { question: "How do you schedule a same-day drywall repair?", answer: "Call or text us at (720) 885-2838 or submit a request through our contact form. Same-day service is available Monday through Saturday. We recommend morning bookings for the best availability." },
  { question: "What types of repairs qualify for same-day completion?", answer: "Most standard repairs qualify: holes of any size, crack repairs, nail pops, water stain restoration (once the source is stopped), ceiling patches, and texture matching. Larger full-room restorations may require a planned timeline, which we'll discuss during your estimate." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" } }),
} as unknown as Variants;

export default function SameDayDrywallRepair() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Same Day Drywall Repair | Fast Wall Repair Service"
        description="Need drywall repair today? Fast same-day drywall repair services for holes, cracks, and damaged walls."
        canonical="https://immaculatedrywallrepair.com/same-day-drywall-repair"
      />
      <FaqSchema faqs={pageFaqs} />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Drywall Repair Services</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Same-Day Drywall Repair in Utah County
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Most drywall repairs completed in a single visit — including texture matching and paint. No multi-day projects, no return trips.
          </p>
        </div>
      </div>

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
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
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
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
                      <span className="w-24 shrink-0 text-xs font-bold text-accent bg-accent/10 rounded-lg px-2 py-1 text-center">{item.time}</span>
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
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-3xl mx-auto text-center">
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
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">Same-Day Repair FAQs</h2>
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
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Get It Fixed Today</h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Schedule your same-day drywall repair. Call now or request a free estimate online — most repairs are completed the same day you book.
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
