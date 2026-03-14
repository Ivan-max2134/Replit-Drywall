import { motion, type Variants } from "framer-motion";
import { Phone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" } }),
} as unknown as Variants;

const faqData = [
  {
    question: "How much does drywall repair cost in Utah?",
    answer: "Our minimum service call is $100, and most jobs are priced per project based on the scope of work. We provide free estimates — in person, by phone, or by photo — so you know exactly what to expect before we start."
  },
  {
    question: "Can drywall repair be done the same day?",
    answer: "Yes — in many cases we complete the repair and paint touch-up in a single visit. Our efficient systems let us deliver same-day completion for most patch and repair jobs, reducing the need for repeat trips."
  },
  {
    question: "What areas do you serve in Utah?",
    answer: "We serve homeowners throughout Utah County and Salt Lake County, including Lehi, American Fork, Saratoga Springs, Eagle Mountain, Pleasant Grove, Orem, Provo, Draper, Sandy, South Jordan, Riverton, Herriman, Bluffdale, West Jordan, and Salt Lake City. If you don't see your city, give us a call — we likely cover your area."
  },
  {
    question: "How do you match existing wall texture?",
    answer: "We use professional-grade techniques and advanced tools to blend repairs with your existing texture — whether it's orange peel, knockdown, smooth, or another finish. Our goal is a result so seamless you can't find the repair."
  },
  {
    question: "Do you offer free estimates?",
    answer: "Yes — free, no-obligation estimates for all drywall repair projects. In person at your home, over the phone, or by sending us photos through our contact form."
  },
  {
    question: "Are you licensed and insured?",
    answer: "Yes. Immaculate Drywall Repair LLC is fully licensed and insured. Your home is protected throughout the entire repair process."
  },
  {
    question: "What types of damage do you repair?",
    answer: "We handle holes and dents, water damage, cracks, sagging ceilings, nail pops, damaged corners, and texture mismatches. Our services include demolition, insulation replacement, drywall hanging, taping, finishing, texture matching, and interior painting."
  },
  {
    question: "Can you repair the drywall and paint it in the same visit?",
    answer: "Yes — that's one of our specialties. We often complete the full cycle in one visit: patch, tape, sand, texture match, and paint. This saves you time compared to contractors who require multiple return trips."
  }
];

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="FAQ | Common Drywall Repair Questions | Immaculate Drywall Repair LLC"
        description="Answers to frequently asked questions about drywall repair in Utah. Learn about pricing, same-day service, texture matching, and more from Immaculate Drywall Repair LLC."
      />
      <FaqSchema faqs={faqData} />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">FAQ</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">Frequently Asked Questions</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Everything homeowners want to know before booking a drywall repair.
          </p>
        </div>
      </div>

      <section className="py-24 bg-muted/30">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          <Accordion type="single" collapsible className="space-y-2.5">
            {faqData.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="bg-white border border-border rounded-xl px-6 overflow-hidden hover:border-accent/30 transition-colors"
              >
                <AccordionTrigger className="text-base font-semibold text-primary hover:no-underline py-5 text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-sm pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} className="mt-10 text-center">
            <p className="text-muted-foreground text-sm mb-4">Still have questions? We're happy to help.</p>
            <a href="tel:+17208852838" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
              <Phone className="w-4 h-4" /> Call (720) 885-2838
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
