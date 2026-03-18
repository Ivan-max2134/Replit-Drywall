import { m, useReducedMotion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { ArrowRight, CheckCircle2, MapPin, MessageSquare } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { PageHero } from "@/components/PageHero";
import { ServiceFaqs } from "@/components/ServiceFaqs";
import { getReducedVariants } from "@/lib/animations";
import { locationPages } from "@/data/locationPageData";
import NotFound from "@/pages/not-found";

const serviceLinks = [
  { title: "Drywall Repair", href: "/drywall-repair", desc: "Full-service drywall repair for any damage type." },
  { title: "Drywall Hole Repair", href: "/drywall-hole-repair", desc: "Any size hole patched, textured, and painted." },
  { title: "Drywall Crack Repair", href: "/drywall-crack-repair", desc: "Settling and stress cracks repaired to last." },
  { title: "Ceiling Drywall Repair", href: "/ceiling-drywall-repair", desc: "Water stains, sagging panels, and ceiling cracks." },
  { title: "Water Damage Repair", href: "/water-damage-drywall-repair", desc: "Compromised drywall removed and fully restored." },
  { title: "Texture Matching", href: "/drywall-texture-matching", desc: "Knockdown, orange peel, smooth — matched invisibly." },
];

export default function DrywallRepairLocation() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  const [path] = useLocation();
  const locationSlug = path.replace(/^\/drywall-repair-/, "");
  const data = locationPages[locationSlug];

  if (!data) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={data.metaTitle}
        description={data.metaDescription}
        canonical={data.canonical}
      />
      <FaqSchema faqs={data.faqs} />

      <PageHero
        eyebrow={`Drywall Repair — ${data.name}`}
        title={data.heroTitle}
        description={data.heroDescription}
      />

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-6">
                {data.h2}
              </h2>
              <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
                {data.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="sms:+17208852838"
                  className="md:hidden inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-accent text-white hover:bg-accent/90 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" /> Text us a photo for a fast estimate
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold border-2 border-primary/20 text-primary hover:border-accent hover:text-accent transition-colors"
                >
                  Get Free Estimate <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </m.div>

            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
              <div className="bg-muted/40 rounded-2xl border border-border p-7">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary">Why Choose Us in {data.name}</h3>
                </div>
                <ul className="space-y-3">
                  {data.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-foreground/80">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">
              Drywall Repair Services in {data.name}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Every service includes texture matching and color-matched paint — completed same-day in most cases.
            </p>
          </m.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {serviceLinks.map((svc, idx) => (
              <m.div key={svc.href} custom={idx} variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <Link
                  href={svc.href}
                  className="block bg-white rounded-2xl border border-border p-6 hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-transform duration-300 h-full"
                >
                  <h3 className="font-bold text-primary mb-2">{svc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{svc.desc}</p>
                  <span className="text-accent text-sm font-semibold inline-flex items-center gap-1">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </m.div>
            ))}
          </div>
          <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-10 text-center">
            <Link href="/service-areas" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
              View all service areas <ArrowRight className="w-4 h-4" />
            </Link>
          </m.div>
        </div>
      </section>

      <ServiceFaqs title={`Drywall Repair in ${data.name} — FAQ`} faqs={data.faqs} />

      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Fix Your Drywall in {data.name}?
          </h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Text us a photo of your drywall damage for a fast repair estimate. Most repairs are completed same-day with texture matching and paint included.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="sms:+17208852838"
              className="md:hidden inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-transform"
            >
              <MessageSquare className="w-4 h-4" /> Text Us a Photo
            </a>
            <a
              href="tel:+17208852838"
              aria-label="Call Immaculate Drywall Repair at (720) 885-2838"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white text-white hover:bg-white/10 transition-colors"
            >
              Call (720) 885-2838
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
