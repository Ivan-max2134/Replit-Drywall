import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { fadeUp, getReducedVariants } from "@/lib/animations";

export function CTASection() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);

  return (
    <section className="py-14 md:py-24 bg-accent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] border-[60px] border-white/8 rounded-full translate-x-1/3 -translate-y-1/3 -z-0" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] border-[30px] border-white/8 rounded-full -translate-x-1/3 translate-y-1/3 -z-0" />

      <div className="max-w-4xl mx-auto px-5 text-center relative z-10">
        <m.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-white font-bold uppercase tracking-widest text-xs mb-4">Get Started Today</m.p>
        <m.h2 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
          Ready to fix those walls?
        </m.h2>
        <m.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-xl text-white mb-10 max-w-xl mx-auto leading-relaxed">
          Free estimates — in person, by phone, or by photo. Most jobs completed same-day.
        </m.p>
        <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent hover:bg-white/95 shadow-2xl hover:-translate-y-1 transition-transform duration-300 text-base"
          >
            Get Free Estimate <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="sms:+17208852838"
            className="md:hidden inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-colors duration-300 text-base"
          >
            <MessageSquare className="w-4 h-4" /> Text Us a Photo
          </a>
          <a
            href="tel:+17208852838"
            aria-label="Call Immaculate Drywall Repair at (720) 885-2838"
            className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-colors duration-300 text-base"
          >
            <Phone className="w-4 h-4" /> Call Now
          </a>
        </m.div>
      </div>
    </section>
  );
}
