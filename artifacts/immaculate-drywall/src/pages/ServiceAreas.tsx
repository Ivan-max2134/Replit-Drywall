import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { Phone, ArrowRight, MapPin } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { saltLakeCountyCities, utahCountyCities } from "@/data/cityData";
import type { CityData } from "@/data/cityData";
import { fadeUp, getReducedVariants } from "@/lib/animations";

function CityCard({ city }: { city: CityData }) {
  return (
    <Link
      href={`/service-areas/${city.slug}`}
      className="block bg-white rounded-2xl border border-border p-6 hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-transform duration-300 h-full group"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
          <MapPin className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
        </div>
        <div>
          <h3 className="font-bold text-primary text-lg">{city.name}</h3>
          {city.slug === "lehi" && (
            <span className="text-[10px] font-bold text-accent bg-accent/5 rounded-full px-2 py-0.5">Home Base</span>
          )}
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-3">Drywall Repair in {city.name}</p>
      <span className="text-accent text-sm font-semibold inline-flex items-center gap-1">
        View Service Area <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </Link>
  );
}

export default function ServiceAreas() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Drywall Repair Service Areas in Utah | Immaculate Drywall Repair"
        description="Immaculate Drywall Repair serves homeowners across Utah County and Salt Lake County. Drywall repair in Salt Lake City, Sandy, Draper, South Jordan, Lehi, and more. Free estimates — (720) 885-2838."
        canonical="https://immaculatedrywallrepair.com/service-areas"
      />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-[hsl(214,76%,72%)] font-bold uppercase tracking-widest text-xs mb-3">Service Areas</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Drywall Repair Service Areas in Utah
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Based in Lehi, Immaculate Drywall Repair serves homeowners throughout Utah County and Salt Lake County with same-day drywall repair, texture matching, and interior painting.
          </p>
        </div>
      </div>

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <m.h2 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">
              Proudly Serving Homeowners Across the Valley
            </m.h2>
            <m.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="text-muted-foreground text-lg leading-relaxed">
              From our home base in Lehi, we provide professional drywall repair to communities throughout Utah County and Salt Lake County. Click your city below to learn more about our services in your area — or give us a call if your city isn't listed. We likely cover it.
            </m.p>
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="mt-6">
              <Link href="/drywall-repair" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
                View all drywall repair services <ArrowRight className="w-4 h-4" />
              </Link>
            </m.div>
          </div>

          <div className="mb-16">
            <m.h3 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="font-display text-2xl font-bold text-primary mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-accent rounded-full inline-block"></span>
              Salt Lake County
            </m.h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {saltLakeCountyCities.map((city, idx) => (
                <m.div key={city.slug} custom={idx} variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                  <CityCard city={city} />
                </m.div>
              ))}
            </div>
          </div>

          <div>
            <m.h3 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="font-display text-2xl font-bold text-primary mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-accent rounded-full inline-block"></span>
              Utah County
            </m.h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {utahCountyCities.map((city, idx) => (
                <m.div key={city.slug} custom={idx} variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                  <CityCard city={city} />
                </m.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Don't See Your City?
          </h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            We serve homeowners throughout the valley. If your city isn't listed, give us a call — we likely cover your area. Free estimates for all drywall repair projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-transform">
              Get Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+17208852838" aria-label="Call Immaculate Drywall Repair at (720) 885-2838" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white text-white hover:bg-white/10 transition-colors">
              <Phone className="w-4 h-4" /> (720) 885-2838
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
