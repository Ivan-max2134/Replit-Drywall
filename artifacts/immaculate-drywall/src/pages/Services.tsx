import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import {
  SquareDashed, Maximize, Droplets, Grid3X3, Paintbrush, Wrench,
  ArrowRight, Phone, MessageSquare, MapPin,
} from "lucide-react";
import { SeoHead } from "@/components/SeoHead";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" } }),
} as unknown as Variants;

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
  return (
    <div className="w-full">
      <SeoHead
        title="Drywall Repair Services | Utah County & Salt Lake County | Immaculate Drywall Repair"
        description="Professional drywall repair services and service areas in Utah County & Salt Lake County. Hole repair, ceiling repair, water damage repair, texture matching, interior painting, and patch repair. Serving Lehi, Draper, Sandy, Provo, and more. Free estimates — call (720) 885-2838."
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Our Services</motion.p>
            <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">Drywall Repair Services in Utah County</motion.h1>
            <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2} className="text-muted-foreground text-lg">Dedicated drywall specialists — not handymen. We make repairs that are completely invisible.</motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-muted/30 rounded-2xl border border-border p-8 hover:bg-white hover:border-accent/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent transition-all duration-300">
                  <svc.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
                </div>
                <h2 className="font-display font-bold text-xl text-primary mb-3">{svc.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow text-sm">{svc.desc}</p>
                <Link href="/contact" className="inline-flex items-center text-accent font-semibold hover:gap-3 gap-2 transition-all text-sm">
                  Get Estimate <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="service-areas" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Service Areas</motion.p>
              <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">Proudly Serving Homeowners Across Utah County & Salt Lake County</motion.h2>
              <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg leading-relaxed mb-8">
                Based in Lehi, we're centrally located to serve homeowners throughout the valley quickly. If you don't see your city below, give us a call — we likely cover your area.
              </motion.p>
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl font-bold bg-accent text-white shadow-lg shadow-accent/25 hover:-translate-y-0.5 transition-all text-sm">
                  Request an Estimate
                </Link>
                <a href="tel:+17208852838" className="inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl font-bold border-2 border-border text-primary hover:border-accent hover:text-accent transition-all text-sm">
                  <Phone className="w-4 h-4" /> Call Now
                </a>
              </motion.div>
            </div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: "Lehi", badge: "Home Base" },
                  { name: "American Fork" },
                  { name: "Saratoga Springs" },
                  { name: "Eagle Mountain" },
                  { name: "Pleasant Grove" },
                  { name: "Orem" },
                  { name: "Provo" },
                  { name: "Draper" },
                  { name: "Bluffdale" },
                  { name: "Riverton" },
                  { name: "South Jordan" },
                  { name: "Herriman" },
                  { name: "West Jordan" },
                  { name: "Sandy" },
                  { name: "Salt Lake City" },
                ].map((city, idx) => (
                  <motion.div
                    key={idx}
                    custom={idx}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all ${city.badge ? "bg-accent text-white border-accent" : "bg-muted/50 text-primary border-border hover:border-accent hover:text-accent"}`}>
                      <MapPin className="w-3.5 h-3.5" /> {city.name}
                      {city.badge && <span className="text-[10px] font-bold bg-white/20 rounded-full px-1.5 py-0.5 ml-0.5">{city.badge}</span>}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-accent relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] border-[60px] border-white/8 rounded-full translate-x-1/3 -translate-y-1/3 -z-0" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] border-[30px] border-white/8 rounded-full -translate-x-1/3 translate-y-1/3 -z-0" />

        <div className="max-w-4xl mx-auto px-5 text-center relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-white/85 mb-10 max-w-2xl mx-auto">Get your free, no-obligation estimate today. In-person, over the phone, or send us photos for a fast quote.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent hover:bg-white/90 shadow-xl hover:-translate-y-0.5 transition-all text-base"
            >
              Get Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="sms:+17208852838"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-all text-base"
            >
              <MessageSquare className="w-4 h-4" /> Text Us a Photo
            </a>
            <a
              href="tel:+17208852838"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-all text-base"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
