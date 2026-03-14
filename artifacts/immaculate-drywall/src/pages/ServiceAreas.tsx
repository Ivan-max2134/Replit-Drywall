import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import { Phone, MapPin } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" } }),
} as unknown as Variants;

const cities = [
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
];

export default function ServiceAreas() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Service Areas | Utah County & Salt Lake County | Immaculate Drywall Repair"
        description="Immaculate Drywall Repair serves homeowners across Utah County and Salt Lake County, including Lehi, Draper, Sandy, Provo, Orem, South Jordan, and more. Free estimates — call (720) 885-2838."
      />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Service Areas</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">Areas We Serve</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Based in Lehi, we're centrally located to serve homeowners throughout the valley quickly.
          </p>
        </div>
      </div>

      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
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
                {cities.map((city, idx) => (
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
    </div>
  );
}
