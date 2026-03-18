import { m, useReducedMotion } from "framer-motion";
import { Link, useParams } from "wouter";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { ServiceFaqs } from "@/components/ServiceFaqs";
import { CTASection } from "@/components/sections/CTASection";
import {
  getCategoryBySlug,
  getMainServiceBySlug,
  getSubServicesByParent,
  subServices,
} from "@/data/services";
import NotFound from "@/pages/not-found";
import { getReducedVariants } from "@/lib/animations";

const TOP_CITIES = [
  { name: "Salt Lake City", slug: "salt-lake-city" },
  { name: "Lehi", slug: "lehi" },
  { name: "Provo", slug: "provo" },
  { name: "Orem", slug: "orem" },
  { name: "Sandy", slug: "sandy" },
  { name: "Draper", slug: "draper" },
  { name: "South Jordan", slug: "south-jordan" },
  { name: "Riverton", slug: "riverton" },
  { name: "American Fork", slug: "american-fork" },
  { name: "Saratoga Springs", slug: "saratoga-springs" },
];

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

  const parentService = getMainServiceBySlug(sub.parentSlug);
  const relatedSubs = getSubServicesByParent(sub.parentSlug).filter((s) => s.slug !== subSlug);

  const canonicalUrl = `https://immaculatedrywallrepair.com/services/${categorySlug}/${subSlug}`;

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: sub.title,
        description: sub.metaDescription,
        url: canonicalUrl,
        provider: {
          "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
          "@id": "#business",
          name: "Immaculate Drywall Repair",
          telephone: "+1-720-885-2838",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lehi",
            addressRegion: "UT",
            addressCountry: "US",
          },
        },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Utah County, Utah" },
          { "@type": "AdministrativeArea", name: "Salt Lake County, Utah" },
        ],
        serviceType: sub.title,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://immaculatedrywallrepair.com/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://immaculatedrywallrepair.com/services" },
          { "@type": "ListItem", position: 3, name: category.title, item: `https://immaculatedrywallrepair.com/services/${categorySlug}` },
          { "@type": "ListItem", position: 4, name: sub.title, item: canonicalUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: sub.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={sub.metaTitle}
        description={sub.metaDescription}
        canonical={canonicalUrl}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedSchema) }}
      />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] border-[80px] border-white/5 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <m.nav
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            aria-label="Breadcrumb"
            className="text-accent font-bold uppercase tracking-widest text-xs mb-3 flex flex-wrap items-center gap-1"
          >
            <Link href="/" className="hover:text-accent/80 transition-colors">Home</Link>
            <span className="text-white/40">·</span>
            <Link href="/services" className="hover:text-accent/80 transition-colors">Services</Link>
            <span className="text-white/40">·</span>
            <Link href={`/services/${categorySlug}`} className="hover:text-accent/80 transition-colors">
              {category.title.toUpperCase()}
            </Link>
            {parentService && (
              <>
                <span className="text-white/40">·</span>
                <span className="text-white/60">{parentService.title.toUpperCase()}</span>
              </>
            )}
          </m.nav>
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

      {relatedSubs.length > 0 && (
        <section className="py-12 md:py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <m.div
              variants={variants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="font-display text-2xl font-bold text-primary mb-2">
                Related {parentService?.title ?? category.title} Services
              </h2>
              <p className="text-muted-foreground text-sm">
                Other services in the same category you may need.
              </p>
            </m.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedSubs.map((related, i) => (
                <m.div
                  key={related.slug}
                  custom={i}
                  variants={variants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <Link
                    href={`/services/${categorySlug}/${related.slug}`}
                    className="block bg-white rounded-2xl border border-border p-5 hover:border-accent/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <h3 className="font-bold text-primary mb-1 group-hover:text-accent transition-colors text-sm">
                      {related.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      {related.metaDescription.split(".")[0]}.
                    </p>
                    <span className="text-accent text-xs font-semibold inline-flex items-center gap-1">
                      Learn more <ArrowRight className="w-3 h-3" />
                    </span>
                  </Link>
                </m.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-12 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <m.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="font-display text-2xl font-bold text-primary mb-2">
              {sub.title} Near You
            </h2>
            <p className="text-muted-foreground text-sm">
              Serving homeowners throughout Utah County and Salt Lake County.
            </p>
          </m.div>
          <div className="flex flex-wrap justify-center gap-3 mb-6">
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
          </div>
          <div className="text-center">
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-2 text-accent font-semibold hover:text-primary transition-colors text-sm"
            >
              View all service areas <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 bg-muted/30 border-t border-border">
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
