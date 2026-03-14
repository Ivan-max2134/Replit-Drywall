import { motion, type Variants } from "framer-motion";
import { Link, useParams } from "wouter";
import { Phone, ArrowRight, CheckCircle2, Clock, Shield, Sparkles, CircleDollarSign } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { cityData } from "@/data/cityData";
import NotFound from "@/pages/not-found";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" } }),
} as unknown as Variants;

const serviceLinks = [
  { title: "Drywall Hole Repair", href: "/drywall-hole-repair", desc: "Any size hole patched, textured, and painted to match." },
  { title: "Ceiling Drywall Repair", href: "/ceiling-drywall-repair", desc: "Water stains, sagging panels, and ceiling cracks restored." },
  { title: "Drywall Crack Repair", href: "/drywall-crack-repair", desc: "Settling, stress, and seam cracks repaired to last." },
  { title: "Water Damage Repair", href: "/water-damage-drywall-repair", desc: "Compromised drywall removed and fully restored." },
  { title: "Texture Matching", href: "/drywall-repair", desc: "Knockdown, orange peel, smooth — matched invisibly." },
  { title: "Same-Day Service", href: "/same-day-drywall-repair", desc: "Repair, texture, and paint completed in one visit." },
];

export default function CityPage() {
  const { city: citySlug } = useParams<{ city: string }>();
  const city = cityData[citySlug];

  if (!city) return <NotFound />;

  const cityFaqs = [
    { question: `Do you offer drywall repair in ${city.name}?`, answer: `Yes — we serve ${city.name} and the surrounding area. Our service covers all of Utah County and Salt Lake County. Most ${city.name} repairs are completed same-day with texture matching and paint included.` },
    { question: `How quickly can you respond to drywall repair jobs in ${city.name}?`, answer: `We typically schedule ${city.name} repairs within a few days, and many jobs can be booked same-day depending on availability. Call or text (720) 885-2838 for current scheduling.` },
    { question: `What types of drywall damage do you commonly repair in ${city.name}?`, answer: `In ${city.name}, we frequently repair holes from doorknobs and furniture, settling cracks near windows, water-damaged ceilings, nail pops, and texture mismatches from previous repairs. Every project includes texture matching and paint.` },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={`Drywall Repair in ${city.name} | Same-Day Wall Repair`}
        description={city.metaDescription}
        canonical={`https://immaculatedrywallrepair.com/service-areas/${city.slug}`}
      />
      <FaqSchema faqs={cityFaqs} />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">
            Drywall Repair · {city.name.toUpperCase()}
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Drywall Repair in {city.name}, Utah
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            {city.subtitle}
          </p>
        </div>
      </div>

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-4xl">
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-6">
              Professional Drywall Repair in {city.name}
            </motion.h2>
            <div className="space-y-5">
              {city.intro.map((paragraph, i) => (
                <motion.p key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i + 1} className="text-muted-foreground text-lg leading-relaxed">
                  {paragraph}
                </motion.p>
              ))}
            </div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={4} className="mt-8">
              <Link href="/drywall-repair" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
                View all drywall repair services <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5 text-center">
            Drywall Repair Services We Offer in {city.name}
          </motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="text-muted-foreground text-lg text-center max-w-2xl mx-auto mb-12">
            Every service includes texture matching and paint so the repair disappears completely.
          </motion.p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {serviceLinks.map((svc, idx) => (
              <motion.div key={svc.href} custom={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <Link href={svc.href} className="block bg-white rounded-2xl border border-border p-6 hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
                  <h3 className="font-bold text-primary mb-2">{svc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{svc.desc}</p>
                  <span className="text-accent text-sm font-semibold inline-flex items-center gap-1">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-6">
                {city.whyChooseHeading}
              </h2>
              <div className="space-y-6">
                {[
                  { icon: Clock, title: "Same-Day Service", desc: "Most repairs completed in a single visit — repair, texture, and paint included." },
                  { icon: Shield, title: "Generational Expertise", desc: "Three generations of drywall craftsmanship. 10+ years of hands-on experience." },
                  { icon: Sparkles, title: "Dustless Sanding", desc: "Advanced techniques that minimize mess and keep your home clean during the repair." },
                  { icon: CircleDollarSign, title: "Honest Communication", desc: "Transparent per-project pricing. $100 minimum service call. No hidden fees, ever." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/service-areas" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
                  ← View all service areas
                </Link>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="bg-muted/30 rounded-2xl border border-border p-8">
              <h3 className="font-display text-xl font-bold text-primary mb-6">What Every Repair Includes</h3>
              <ul className="space-y-4">
                {[
                  "Free in-person or photo-based estimate",
                  "Professional drywall repair by a dedicated specialist",
                  "Precision texture matching to your existing wall finish",
                  "Color-matched interior paint to complete the repair",
                  "Same-day completion for most standard projects",
                  "Clean job site — we protect and clean up after ourselves",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">Drywall Repair FAQs for {city.name}</h2>
          </motion.div>
          <Accordion type="single" collapsible className="space-y-2.5">
            {cityFaqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`} className="bg-white border border-border rounded-xl px-6 overflow-hidden hover:border-accent/30 transition-colors">
                <AccordionTrigger className="text-base font-semibold text-primary hover:no-underline py-5 text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-sm pb-5">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-6 text-center">
            <Link href="/faq" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors text-sm">
              View all FAQs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Get a Free Estimate in {city.name}
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Ready for flawless walls? Contact us today for a free drywall repair estimate. Most {city.name} repairs are completed same-day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Get Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+17208852838" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white text-white hover:bg-white/10 transition-all">
              <Phone className="w-4 h-4" /> (720) 885-2838
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
