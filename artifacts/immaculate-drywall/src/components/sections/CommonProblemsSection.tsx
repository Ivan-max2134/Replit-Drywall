import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import {
  SquareDashed, Droplets, Wrench, Maximize,
  Clock, Hammer, Eye, ChevronRight, ArrowRight,
} from "lucide-react";
import { fadeUp, getReducedVariants } from "@/lib/animations";

function ServiceCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-border p-6 h-full" aria-hidden="true">
      <div className="skeleton w-10 h-10 rounded-xl mb-4" />
      <div className="skeleton h-4 rounded w-3/4 mb-3" />
      <div className="space-y-1.5 mb-4">
        <div className="skeleton h-3 rounded w-full" />
        <div className="skeleton h-3 rounded w-5/6" />
      </div>
      <div className="flex justify-end">
        <div className="skeleton w-4 h-4 rounded" />
      </div>
    </div>
  );
}

export function CommonProblemsSection() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const problems = [
    { icon: SquareDashed, title: "Hole in Wall Repair", desc: "From doorknob dings to large punch-throughs — we patch any size hole and make it disappear.", href: "/drywall-hole-repair" },
    { icon: Droplets, title: "Water Damage Repair", desc: "Ceiling stains, soft spots, and sagging from leaks repaired and restored to like-new condition.", href: "/water-damage-drywall-repair" },
    { icon: Wrench, title: "Settling Crack Repair", desc: "Cracks from foundation settling or temperature changes filled, taped, and blended smooth.", href: "/drywall-crack-repair" },
    { icon: Maximize, title: "Ceiling Repair", desc: "Damaged, sagging, or water-stained ceilings fixed so they look brand new again.", href: "/ceiling-drywall-repair" },
    { icon: Clock, title: "Same-Day Repair", desc: "Need it fixed fast? Most drywall repairs completed same-day so your home looks perfect tonight.", href: "/same-day-drywall-repair" },
    { icon: Hammer, title: "Nail Pops & Fasteners", desc: "Popped nail heads and loose fasteners repaired flush — a common issue in Utah homes.", href: "/drywall-crack-repair" },
    { icon: Eye, title: "Failed Patch Redo", desc: "Bad DIY patches or sloppy contractor work torn out and redone the right way.", href: "/drywall-repair" },
    { icon: SquareDashed, title: "Dents & Gouges", desc: "Surface damage from furniture, moving, or everyday life patched and finished seamlessly.", href: "/drywall-hole-repair" },
  ];

  return (
    <section className="py-14 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Common Repairs</motion.p>
          <motion.h2 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">Common Drywall Problems We Fix</motion.h2>
          <motion.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">Whatever the damage, we've seen it — and fixed it. Here's what our Utah homeowner clients most commonly call us for.</motion.p>
        </div>

        {!mounted && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <ServiceCardSkeleton key={i} />
            ))}
          </div>
        )}

        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4${!mounted ? " hidden" : ""}`}>
          {problems.map((p, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={variants}
            >
              <Link href={p.href} className="block bg-white rounded-2xl border border-border p-6 hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer h-full">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <p.icon className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-primary mb-2 text-base">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{p.desc}</p>
                <div className="flex justify-end">
                  <ChevronRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-accent transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={variants} custom={5} className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="/drywall-repair" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors text-base">
            View all drywall repair services <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 text-muted-foreground font-semibold hover:text-accent transition-colors text-base">
            Not sure? Send us a photo <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
