import { motion, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { fadeUp, getReducedVariants } from "@/lib/animations";

export function ProcessSection() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);

  const steps = [
    { num: "01", title: "Request Estimate", desc: "Call, text, or fill out the form. We respond quickly and offer free quotes in person, by phone, or by photo." },
    { num: "02", title: "Send Photos or Schedule Review", desc: "Text us a photo for a fast estimate, or we'll visit your home for an on-site assessment." },
    { num: "03", title: "Professional Repair.", desc: "Expert drywall repair completed efficiently, often in a single visit with same-day completion." },
    { num: "04", title: "Enjoy Flawless Walls", desc: "Your walls look perfect. You can't see where the damage was. That's the Immaculate standard." },
  ];

  return (
    <section className="py-14 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">The Process</motion.p>
          <motion.h2 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">How It Works</motion.h2>
          <motion.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">Simple, transparent, and efficient from the first contact to flawless walls.</motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-border to-transparent z-0" />
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              variants={variants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-white border-2 border-accent/30 flex items-center justify-center font-display font-extrabold text-accent text-lg mb-5 shadow-md shadow-accent/10">
                {step.num}
              </div>
              <h3 className="font-bold text-primary mb-2 text-base">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={5} className="mt-14 text-center flex flex-col items-center gap-4">
          <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-accent text-white shadow-lg shadow-accent/25 hover:shadow-xl hover:-translate-y-0.5 transition-all text-base">
            Start Step 1 — Get a Free Estimate <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/what-to-expect" className="inline-flex items-center gap-2 text-accent font-semibold hover:text-primary transition-colors text-sm">
            Learn what to expect during your repair <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
