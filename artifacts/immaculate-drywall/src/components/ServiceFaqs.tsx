import { motion, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LinkifyPhone } from "@/components/LinkifyPhone";
import { fadeUp, getReducedVariants } from "@/lib/animations";

interface ServiceFaqsProps {
  title: string;
  faqs: { question: string; answer: string }[];
}

export function ServiceFaqs({ title, faqs }: ServiceFaqsProps) {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);

  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">{title}</h2>
        </motion.div>
        <Accordion type="single" collapsible className="space-y-2.5">
          {faqs.map((faq, idx) => (
            <AccordionItem key={idx} value={`faq-${idx}`} className="bg-white border border-border rounded-xl px-6 overflow-hidden hover:border-accent/30 transition-colors">
              <AccordionTrigger className="text-base font-semibold text-primary hover:no-underline py-5 text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-sm pb-5"><LinkifyPhone text={faq.answer} /></AccordionContent>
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
  );
}
