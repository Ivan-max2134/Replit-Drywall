import { m, useReducedMotion } from "framer-motion";
import { Link, useParams } from "wouter";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { ServiceSchema } from "@/components/ServiceSchema";
import { ServiceFaqs } from "@/components/ServiceFaqs";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { CTASection } from "@/components/sections/CTASection";
import { getCategoryBySlug, subServices } from "@/data/services";
import NotFound from "@/pages/not-found";
import { getReducedVariants } from "@/lib/animations";

export default function SubServicePage() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  const { category: categorySlug, subService: subSlug } = useParams<{
    category: string;
    subService: string;
  }>();

  const category = getCategoryBySlug(categorySlug);
  const sub = subServices.find((s) => s.categorySlug === categorySlug && s.slug === subSlug);

  if (!category || !sub) return <NotFound />;

  const canonicalUrl = `https://immaculatedrywallrepair.com/services/${categorySlug}/${subSlug}`;

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={sub.metaTitle}
        description={sub.metaDescription}
        canonical={canonicalUrl}
      />
      <ServiceSchema
        serviceName={sub.title}
        serviceDescription={sub.metaDescription}
        serviceUrl={canonicalUrl}
      />
      <FaqSchema faqs={sub.faqs} />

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
            <Link href={`/services/${categorySlug}`} className="hover:text-accent/80 transition-colors">
              {category.title.toUpperCase()}
            </Link>
          </m.p>
          <m.h1
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight max-w-4xl"
          >
            {sub.title}
          </m.h1>
          <m.p
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="text-lg md:text-xl text-white/80 max-w-3xl leading-relaxed"
          >
            {sub.metaDescription}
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

      <section className="py-14 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-3 gap-14">
            <div className="lg:col-span-2">
              <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-5">
                  About This Service
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">{sub.fullDescription}</p>
              </m.div>

              <m.div
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={1}
                className="mt-12"
              >
                <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-8">
                  Our Process
                </h2>
                <div className="space-y-6">
                  {sub.process.map((step, idx) => (
                    <m.div
                      key={idx}
                      custom={idx}
                      variants={variants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="flex gap-5"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center font-display font-extrabold text-accent shrink-0 text-sm">
                        {String(step.step).padStart(2, "0")}
                      </div>
                      <div>
                        <h3 className="font-bold text-primary mb-1">{step.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                      </div>
                    </m.div>
                  ))}
                </div>
              </m.div>
            </div>

            <div className="space-y-8">
              <m.div
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white border border-border rounded-2xl p-7"
              >
                <h3 className="font-display text-lg font-bold text-primary mb-5">What's Included</h3>
                <ul className="space-y-3">
                  {sub.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{feature}</span>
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
                className="bg-muted/40 border border-border rounded-2xl p-7"
              >
                <h3 className="font-display text-lg font-bold text-primary mb-5">Why Choose Us</h3>
                <ul className="space-y-3">
                  {sub.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </m.div>

              <m.div
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={3}
                className="bg-accent rounded-2xl p-7 text-center"
              >
                <h3 className="font-display text-lg font-bold text-white mb-3">
                  Ready to Get Started?
                </h3>
                <p className="text-white/80 text-sm mb-5 leading-relaxed">
                  Free estimates in person, by phone, or by photo. Most repairs completed same-day.
                </p>
                <Link
                  href="/contact"
                  className="block px-6 py-3 rounded-xl font-bold bg-white text-accent hover:bg-white/95 shadow-lg hover:-translate-y-0.5 transition-transform text-sm mb-3"
                >
                  Get Free Estimate
                </Link>
                <a
                  href="tel:+17208852838"
                  aria-label="Call Immaculate Drywall Repair"
                  className="block px-6 py-3 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-colors text-sm"
                >
                  (720) 885-2838
                </a>
              </m.div>
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqs title={`${sub.title} — Frequently Asked Questions`} faqs={sub.faqs} />

      <section className="py-10 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Also in this category</p>
              <Link
                href={`/services/${categorySlug}`}
                className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors"
              >
                ← View all {category.title} services
              </Link>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              All service categories <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
