import { m, useReducedMotion } from "framer-motion";
import { Link, useParams } from "wouter";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { ServiceSchema } from "@/components/ServiceSchema";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { CTASection } from "@/components/sections/CTASection";
import {
  getCategoryBySlug,
  getMainServicesByCategory,
  getSubServicesByParent,
} from "@/data/services";
import NotFound from "@/pages/not-found";
import { getReducedVariants } from "@/lib/animations";

function categoryMetaDescription(slug: string, title: string): string {
  const descriptions: Record<string, string> = {
    "drywall-repair":
      "Professional drywall repair in Utah County and Salt Lake County. Hole repair, crack repair, water damage restoration, and patching — texture matched and painted. Free estimates. (720) 885-2838.",
    "texture-finishing":
      "Expert drywall texture matching and finishing in Utah. Knockdown, orange peel, skip trowel, smooth skim coat, popcorn removal — invisibly matched to your existing walls. Call Immaculate Drywall Repair.",
    "drywall-installation":
      "New drywall installation in Utah County. Basement finishing, room additions, ceiling drywall, and full replacement — hung, taped, mudded, and finished to paint-ready. Free estimates.",
    painting:
      "Interior painting and paint touch-up services in Utah. Color-matched paint applied same-day with drywall repair so your walls look brand new. Call Immaculate Drywall Repair at (720) 885-2838.",
  };
  return descriptions[slug] ?? `${title} services in Utah County and Salt Lake County. Immaculate Drywall Repair — free estimates, same-day service. Call (720) 885-2838.`;
}

const TOP_CITIES = [
  { name: "Salt Lake City", slug: "salt-lake-city" },
  { name: "Lehi", slug: "lehi" },
  { name: "Provo", slug: "provo" },
  { name: "Orem", slug: "orem" },
  { name: "Sandy", slug: "sandy" },
  { name: "Draper", slug: "draper" },
  { name: "South Jordan", slug: "south-jordan" },
  { name: "American Fork", slug: "american-fork" },
];

export default function ServicePage() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  const { category: categorySlug } = useParams<{ category: string }>();

  const category = getCategoryBySlug(categorySlug);
  if (!category) return <NotFound />;

  const mainServices = getMainServicesByCategory(categorySlug);

  const metaDesc = categoryMetaDescription(categorySlug, category.title);
  const canonicalUrl = `https://immaculatedrywallrepair.com/services/${categorySlug}`;

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={`${category.title} in Utah County & Salt Lake City | Immaculate Drywall`}
        description={metaDesc}
        canonical={canonicalUrl}
      />
      <ServiceSchema
        serviceName={category.title}
        serviceDescription={metaDesc}
        serviceUrl={canonicalUrl}
      />
      <FaqSchema faqs={[]} />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] border-[80px] border-white/5 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <m.p
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-accent font-bold uppercase tracking-widest text-xs mb-3"
          >
            <Link href="/services" className="hover:text-accent/80 transition-colors">
              Services
            </Link>
            {" · "}
            {category.title.toUpperCase()}
          </m.p>
          <m.h1
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight max-w-4xl"
          >
            {category.title}
          </m.h1>
          <m.p
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="text-lg md:text-xl text-white/80 max-w-3xl leading-relaxed"
          >
            {category.fullDescription}
          </m.p>
          <m.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={3}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-accent text-white shadow-lg shadow-accent/25 hover:shadow-xl hover:-translate-y-0.5 transition-transform text-base"
            >
              Get Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+17208852838"
              aria-label="Call Immaculate Drywall Repair"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-colors text-base"
            >
              <Phone className="w-4 h-4" /> (720) 885-2838
            </a>
          </m.div>
        </div>
      </div>

      <div className="bg-muted/50 border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            <span>
              Serving all of{" "}
              <Link href="/service-areas" className="text-accent font-semibold hover:text-primary transition-colors">
                Utah County &amp; Salt Lake County
              </Link>
            </span>
          </div>
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-1 text-sm text-accent font-semibold hover:text-primary transition-colors"
          >
            View all service areas <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <section className="py-14 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <m.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">What We Offer</p>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">
              {category.title} Services
            </h2>
            <p className="text-muted-foreground text-lg">
              Every service includes texture matching and paint for a truly invisible result.
            </p>
          </m.div>

          <div className="space-y-16">
            {mainServices.map((mainSvc, mIdx) => {
              const subSvcs = getSubServicesByParent(mainSvc.slug);
              return (
                <div key={mainSvc.slug}>
                  <m.div
                    variants={variants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={mIdx}
                    className="mb-6"
                  >
                    <h3 className="font-display text-2xl font-bold text-primary mb-2">
                      {mainSvc.title}
                    </h3>
                    <p className="text-muted-foreground">{mainSvc.shortDescription}</p>
                  </m.div>

                  {subSvcs.length > 0 && (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {subSvcs.map((sub, sIdx) => (
                        <m.div
                          key={sub.slug}
                          custom={sIdx}
                          variants={variants}
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true }}
                        >
                          <Link
                            href={`/services/${categorySlug}/${sub.slug}`}
                            className="block bg-white rounded-2xl border border-border p-6 hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full group"
                          >
                            <h4 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                              {sub.title}
                            </h4>
                            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                              {sub.fullDescription.slice(0, 110).trim()}…
                            </p>
                            <span className="text-accent text-sm font-semibold inline-flex items-center gap-1">
                              Learn more <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </Link>
                        </m.div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-6">
                What's Included
              </h2>
              <ul className="space-y-3">
                {category.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </m.div>

            <m.div
              variants={variants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
            >
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-6">
                Why Choose Us
              </h2>
              <ul className="space-y-3">
                {category.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{benefit}</span>
                  </li>
                ))}
              </ul>
            </m.div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <m.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">The Process</p>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg">
              Simple, transparent, and efficient from first contact to flawless finish.
            </p>
          </m.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
            {category.process.map((step, idx) => (
              <m.div
                key={idx}
                custom={idx}
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-white border-2 border-accent/30 flex items-center justify-center font-display font-extrabold text-accent mb-4 shadow-md shadow-accent/10 text-base">
                  {String(step.step).padStart(2, "0")}
                </div>
                <h3 className="font-bold text-primary mb-2 text-sm">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
              </m.div>
            ))}
          </div>

          <m.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={6}
            className="mt-12 text-center"
          >
            <Link
              href="/contact"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-accent text-white shadow-lg shadow-accent/25 hover:shadow-xl hover:-translate-y-0.5 transition-transform text-base"
            >
              Start Step 1 — Get a Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
          </m.div>
        </div>
      </section>

      <section className="py-12 bg-muted/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <m.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="font-display text-2xl font-bold text-primary mb-2">
              {category.title} Near You
            </h2>
            <p className="text-muted-foreground text-sm">
              We serve homeowners across Utah County and Salt Lake County.
            </p>
          </m.div>
          <div className="flex flex-wrap justify-center gap-3">
            {TOP_CITIES.map((city, i) => (
              <m.div
                key={city.slug}
                custom={i}
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Link
                  href={`/service-areas/${city.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-border text-sm font-medium text-primary hover:border-accent/40 hover:text-accent transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-accent" /> {city.name}
                </Link>
              </m.div>
            ))}
            <m.div
              custom={TOP_CITIES.length}
              variants={variants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors"
              >
                All areas <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </m.div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
