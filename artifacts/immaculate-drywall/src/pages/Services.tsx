import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import {
  SquareDashed, Maximize, Droplets, Grid3X3, Paintbrush, Wrench,
  ArrowRight, Phone, MessageSquare,
} from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { fadeUp, getReducedVariants } from "@/lib/animations";

const services = [
  {
    title: "Drywall Hole Repair",
    desc: "From small nail holes to large sections of damage — every repair patched, finished, and painted seamlessly.",
    icon: SquareDashed,
  },
  {
    title: "Ceiling Repair",
    desc: "Sagging, cracked, or water-stained ceilings restored to perfect condition with matching texture and paint.",
    icon: Maximize,
  },
  {
    title: "Water Damage Repair",
    desc: "Damaged material safely removed, insulation replaced, and walls rebuilt to look and feel brand new.",
    icon: Droplets,
  },
  {
    title: "Texture Matching",
    desc: "Expert texture matching in orange peel, knockdown, smooth, and custom finishes — invisibly blended.",
    icon: Grid3X3,
  },
  {
    title: "Interior Painting",
    desc: "Color-matched paint applied to repair areas so the finish blends perfectly with the rest of your wall.",
    icon: Paintbrush,
  },
  {
    title: "Drywall Patch Repair",
    desc: "Professional patching, taping, and finishing for all patch repairs, including demolition and full replacement.",
    icon: Wrench,
  },
];

export default function Services() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  return (
    <div className="w-full">
      <SeoHead
        title="Drywall Repair Services in Utah County & SLC | Immaculate Drywall"
        description="Professional drywall repair services in Utah County & Salt Lake County. Hole repair, ceiling repair, water damage repair, texture matching, interior painting, and patch repair. Free estimates — call (720) 885-2838."
        canonical="https://immaculatedrywallrepair.com/services"
      />

      <section className="py-12 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <m.p variants={variants} initial="hidden" animate="visible" className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Our Services</m.p>
            <m.h1 variants={variants} initial="hidden" animate="visible" custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">Drywall Repair Services in Utah County</m.h1>
            <m.p variants={variants} initial="hidden" animate="visible" custom={2} className="text-muted-foreground text-lg">Dedicated drywall specialists — not handymen. We make repairs that are completely invisible.</m.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => (
              <m.div
                key={idx}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={variants}
                className="bg-muted/30 rounded-2xl border border-border p-8 hover:bg-white hover:border-accent/30 hover:shadow-xl hover:-translate-y-1 transition-transform duration-300 group flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300">
                  <svc.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
                </div>
                <h2 className="font-display font-bold text-xl text-primary mb-3">{svc.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow text-sm">{svc.desc}</p>
                <Link href="/contact" className="inline-flex items-center text-accent font-semibold hover:gap-3 gap-2 transition-[gap] text-sm">
                  Get Estimate <ArrowRight className="w-4 h-4" />
                </Link>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-24 bg-accent relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] border-[60px] border-white/8 rounded-full translate-x-1/3 -translate-y-1/3 -z-0" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] border-[30px] border-white/8 rounded-full -translate-x-1/3 translate-y-1/3 -z-0" />

        <div className="max-w-4xl mx-auto px-5 text-center relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-white mb-10 max-w-2xl mx-auto">Get your free, no-obligation estimate today. In-person, over the phone, or send us photos for a fast quote.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent hover:bg-white/90 shadow-xl hover:-translate-y-0.5 transition-transform text-base"
            >
              Get Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="sms:+17208852838"
              className="md:hidden inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-colors text-base"
            >
              <MessageSquare className="w-4 h-4" /> Text Us a Photo
            </a>
            <a
              href="tel:+17208852838"
              aria-label="Call Immaculate Drywall Repair at (720) 885-2838"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-colors text-base"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
