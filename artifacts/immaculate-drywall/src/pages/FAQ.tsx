import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { Phone, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { LinkifyPhone } from "@/components/LinkifyPhone";
import { fadeUp, getReducedVariants } from "@/lib/animations";

const pricingFaqs = [
  {
    question: "How much does drywall repair cost?",
    answer: "Our minimum service call is $100, and most jobs are priced per project based on the scope of work. We provide free estimates — in person, by phone, or by photo — so you know exactly what to expect before we start.",
  },
  {
    question: "Is there a minimum service charge?",
    answer: "Yes — our minimum service call is $100. This covers small repairs like nail pops, minor holes, or single crack fixes. Larger projects are quoted per job based on the scope of work.",
  },
  {
    question: "How do I get a quote?",
    answer: "You can request a free estimate three ways: call or text us at (720) 885-2838, fill out the contact form on our website, or send us photos of the damage for a quick remote quote. In-person estimates are also available at no charge.",
  },
  {
    question: "Do you offer free estimates?",
    answer: "Yes — free, no-obligation estimates for all drywall repair projects. In person at your home, over the phone, or by sending us photos through our contact form.",
  },
];

const repairFaqs = [
  {
    question: "Can drywall repair be done in one day?",
    answer: "Yes — same-day service is available Monday through Saturday for most repair types. We arrive in the morning and complete the full repair — including texture matching and paint — before the end of the day. Our fast-setting compounds and efficient workflow make single-visit completion possible for most standard projects.",
  },
  {
    question: "Can you match existing wall texture?",
    answer: "Absolutely. We match all common textures — orange peel, knockdown, smooth, skip trowel, and more — using professional techniques so the repair blends seamlessly with your existing walls.",
  },
  {
    question: "Do you repair ceilings?",
    answer: "Yes. We repair all types of ceiling drywall damage including water stains, sagging panels, cracks, nail pops, and texture damage. Ceiling repair requires specialized overhead technique, and that's one of our strengths.",
  },
  {
    question: "Do you repair water-damaged drywall?",
    answer: "Yes. We remove all compromised drywall — not just the visible stain — install new material when needed, and finish with texture matching and stain-blocking paint. We always verify the water source has been stopped before starting.",
  },
  {
    question: "Do you fix drywall cracks?",
    answer: "Yes. We repair all types of cracks — hairline, settling, stress, seam, and corner cracks. Our approach addresses the underlying cause and uses flexible compounds in movement-prone areas to prevent the crack from returning.",
  },
  {
    question: "How large of a hole can be repaired?",
    answer: "We repair holes of any size — from small nail holes to full-sheet replacements. Small holes are filled and sanded. Larger holes receive proper backing, new drywall, taped seams, and multiple coats of compound before texture and paint.",
  },
  {
    question: "Do I need to replace the whole wall?",
    answer: "Almost never. In most cases, only the damaged section needs to be repaired or replaced. We cut out the affected area, install a new piece, and blend it into the surrounding wall so the repair is invisible. Full wall replacement is only needed in extreme cases.",
  },
];

const generalFaqs = [
  {
    question: "What areas do you serve?",
    answer: "We serve homeowners throughout Utah County and Salt Lake County, including Lehi, Salt Lake City, Sandy, Draper, South Jordan, Riverton, Herriman, Taylorsville, Murray, Midvale, and West Valley City. If you don't see your city, give us a call — we likely cover your area.",
  },
  {
    question: "Are you licensed and insured?",
    answer: "Yes. Immaculate Drywall Repair is fully licensed and insured. Your home is protected throughout the entire repair process.",
  },
  {
    question: "Can you repair the drywall and paint it in the same visit?",
    answer: "Yes — that's one of our specialties. We often complete the full cycle in one visit: patch, tape, sand, texture match, and paint. This saves you time compared to contractors who require multiple return trips.",
  },
];

const allFaqs = [...pricingFaqs, ...repairFaqs, ...generalFaqs];

const categories = [
  { title: "Pricing & Estimates", faqs: pricingFaqs },
  { title: "Repairs & Services", faqs: repairFaqs },
  { title: "General Questions", faqs: generalFaqs },
];

export default function FAQ() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="FAQ | Common Drywall Repair Questions | Immaculate Drywall Repair"
        description="Answers to frequently asked questions about drywall repair in Utah. Learn about pricing, same-day service, texture matching, and more from Immaculate Drywall Repair."
        canonical="https://immaculatedrywallrepair.com/faq"
      />
      <FaqSchema faqs={allFaqs} />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-[hsl(214,76%,72%)] font-bold uppercase tracking-widest text-xs mb-3">FAQ</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">Frequently Asked Questions</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Everything homeowners want to know before booking a drywall repair.
          </p>
        </div>
      </div>

      <section className="py-14 md:py-24 bg-muted/30">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          {categories.map((category, catIdx) => (
            <div key={catIdx} className={catIdx > 0 ? "mt-14" : ""}>
              <m.h2
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="font-display text-xl md:text-2xl font-bold text-primary mb-5"
              >
                {category.title}
              </m.h2>
              <Accordion type="single" collapsible className="space-y-2.5">
                {category.faqs.map((faq, idx) => (
                  <AccordionItem
                    key={`${catIdx}-${idx}`}
                    value={`faq-${catIdx}-${idx}`}
                    className="bg-white border border-border rounded-xl px-6 overflow-hidden hover:border-accent/30 transition-colors"
                  >
                    <AccordionTrigger className="text-base font-semibold text-primary hover:no-underline py-5 text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed text-sm pb-5">
                      <LinkifyPhone text={faq.answer} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} className="mt-14 bg-white rounded-2xl border border-border p-8 text-center">
            <p className="text-muted-foreground mb-6">Still have questions? We're happy to help.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <a href="tel:+17208852838" aria-label="Call Immaculate Drywall Repair at (720) 885-2838" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
                <Phone className="w-4 h-4" /> Call (720) 885-2838
              </a>
              <span className="hidden sm:inline text-border">|</span>
              <Link href="/contact" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
                Request a Free Estimate <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm">
              <Link href="/drywall-repair" className="text-muted-foreground hover:text-accent transition-colors">
                View all repair services
              </Link>
              <Link href="/service-areas" className="text-muted-foreground hover:text-accent transition-colors">
                View service areas
              </Link>
            </div>
          </m.div>
        </div>
      </section>
    </div>
  );
}
