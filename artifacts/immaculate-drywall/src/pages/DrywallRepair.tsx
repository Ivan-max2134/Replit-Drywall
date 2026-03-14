import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import { Phone, ArrowRight, CheckCircle2, MapPin, Shield, Clock, Sparkles, CircleDollarSign } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";

const pageFaqs = [
  { question: "What does your drywall repair process look like?", answer: "Every project starts with a free estimate. We then protect the surrounding area, complete the repair, match your existing wall texture, and apply color-matched paint — often completing the entire process in a single same-day visit." },
  { question: "How long does a typical drywall repair take?", answer: "Most standard repairs — including holes, cracks, and ceiling patches — are completed in a single visit. We arrive in the morning and the repair, texture, and paint are finished by the afternoon." },
  { question: "What's included in every drywall repair?", answer: "Every repair includes a free estimate, professional drywall work, precision texture matching to your existing finish, and color-matched interior paint. We also protect and clean up the job site before we leave." },
  { question: "Do I need to provide the paint for my repair?", answer: "No — we handle paint matching as part of the repair. If you have leftover paint from the original job, it can help with a perfect match. Otherwise, we color-match on site to blend the repaired area seamlessly." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" } }),
} as unknown as Variants;

const services = [
  {
    title: "Same-Day Drywall Repair",
    slug: "/same-day-drywall-repair",
    description: "Most drywall repairs don't need to stretch across multiple days. Our efficient workflow allows us to complete the repair, texture match, and paint in a single visit — saving you time and the inconvenience of a multi-day project.",
    features: ["Repair, texture, and paint in one visit", "No waiting for callbacks or return trips", "Ideal for pre-sale or move-in prep", "Available Monday through Saturday"],
  },
  {
    title: "Water Damage Drywall Repair",
    slug: "/water-damage-drywall-repair",
    description: "Water-damaged drywall needs more than a coat of paint. We remove compromised material, treat for moisture, install new drywall where needed, and finish with texture matching and paint — all typically in one visit.",
    features: ["Damaged section removal and replacement", "Moisture assessment before repair", "Mold-resistant materials when needed", "Complete texture and paint restoration"],
  },
  {
    title: "Drywall Crack Repair",
    slug: "/drywall-crack-repair",
    description: "Cracks in drywall are more than cosmetic — they can signal foundation settling, temperature stress, or structural movement. We diagnose the cause, apply the right repair method, and finish the surface so the crack never shows again.",
    features: ["Hairline and stress crack repair", "Corner bead and joint tape repair", "Foundation settling crack treatment", "Flexible compound for movement-prone areas"],
  },
  {
    title: "Drywall Hole Repair",
    slug: "/drywall-hole-repair",
    description: "From small doorknob dings to large punch-throughs, we patch, finish, and paint any size hole so it disappears completely. Our multi-step process includes proper backing, mesh or California patch, skim coating, and precision texture matching.",
    features: ["Any size hole — thumbnail to full sheet", "Proper structural backing installed", "Texture matched to surrounding wall", "Painted to blend seamlessly"],
  },
  {
    title: "Ceiling Drywall Repair",
    slug: "/ceiling-drywall-repair",
    description: "Ceiling damage requires specialized skill — gravity works against every repair. We handle water stains, sagging panels, cracks, and texture restoration on both flat and textured ceilings throughout Utah County.",
    features: ["Water stain removal and restoration", "Sagging panel re-securing", "Popcorn and knockdown texture matching", "Smooth ceiling crack repair"],
  },
];

const cityLinks = [
  { name: "Salt Lake City", slug: "salt-lake-city" },
  { name: "West Valley City", slug: "west-valley-city" },
  { name: "Sandy", slug: "sandy" },
  { name: "Draper", slug: "draper" },
  { name: "South Jordan", slug: "south-jordan" },
  { name: "Riverton", slug: "riverton" },
  { name: "Herriman", slug: "herriman" },
  { name: "Taylorsville", slug: "taylorsville" },
  { name: "Murray", slug: "murray" },
  { name: "Midvale", slug: "midvale" },
  { name: "Lehi", slug: "lehi" },
];

export default function DrywallRepair() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Drywall Repair Near Me | Professional Wall & Ceiling Repair"
        description="Expert drywall repair including holes, cracks, ceilings, and water damage. Fast, professional drywall repair with seamless texture matching."
        canonical="https://immaculatedrywallrepair.com/drywall-repair"
      />
      <FaqSchema faqs={pageFaqs} />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Professional Drywall Services</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Drywall Repair in Utah County & Salt Lake County
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            From small holes to full ceiling restorations, Immaculate Drywall Repair delivers flawless results — often completed same-day. Licensed, insured, and trusted by homeowners across Utah.
          </p>
        </div>
      </div>

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">What We Do</motion.p>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">
              Complete Drywall Repair Services
            </motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg leading-relaxed">
              Immaculate Drywall Repair specializes exclusively in drywall repair, texture matching, and interior painting. We aren't handymen — drywall is all we do, and we do it at an expert level. Every repair includes texture matching and paint so the damage disappears completely.
            </motion.p>
          </div>

          <div className="space-y-12">
            {services.map((svc, idx) => (
              <motion.div
                key={svc.slug}
                custom={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid lg:grid-cols-2 gap-10 items-center"
              >
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-4">{svc.title}</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">{svc.description}</p>
                  <ul className="space-y-3 mb-6">
                    {svc.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-foreground/80">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={svc.slug} className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
                    Learn more about {svc.title.toLowerCase()} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className={`bg-muted/30 rounded-2xl border border-border p-8 flex flex-col justify-center min-h-[220px] ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-bold text-primary text-lg">{svc.title}</p>
                      <p className="text-sm text-muted-foreground">Professional service</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Every {svc.title.toLowerCase()} project includes a free estimate, expert repair, texture matching, and paint — typically completed in a single visit.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Why Choose Us</p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">
                The Immaculate Difference
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We aren't a jack-of-all-trades handyman service. Immaculate Drywall Repair is a dedicated drywall specialist with over 10 years of hands-on experience and three generations of craftsmanship behind every repair.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { icon: Clock, title: "Same-Day Service", desc: "Most repairs completed in a single visit — repair, texture, and paint." },
                  { icon: Shield, title: "Licensed & Insured", desc: "Your home is protected throughout the entire repair process." },
                  { icon: Sparkles, title: "Dustless Sanding", desc: "Advanced techniques that minimize mess and keep your home clean." },
                  { icon: CircleDollarSign, title: "Transparent Pricing", desc: "$100 minimum service call. Per-project quotes with no hidden fees." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-1 text-sm">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="bg-white rounded-2xl border border-border p-8 shadow-lg">
              <h3 className="font-display text-xl font-bold text-primary mb-4">Our Repair Process</h3>
              <ol className="space-y-4">
                {[
                  "Request your free estimate — call, text, or fill out our form.",
                  "Send photos or schedule an on-site review for accurate pricing.",
                  "We complete the repair, match the texture, and paint — often same day.",
                  "Enjoy flawless walls. You won't be able to tell where the damage was.",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 font-bold text-accent text-sm">{i + 1}</span>
                    <span className="text-foreground/80 text-sm leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-5 pt-4 border-t border-border">
                <Link href="/what-to-expect" className="inline-flex items-center gap-2 text-accent font-semibold hover:text-primary transition-colors text-sm">
                  Learn what to expect during your repair <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Service Areas</p>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">
              Serving Homeowners Across Utah
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Based in Lehi, we provide professional drywall repair throughout Utah County and Salt Lake County. If you don't see your city, give us a call — we likely cover your area.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="flex flex-wrap justify-center gap-3 mb-8">
            {cityLinks.map((city) => (
              <Link
                key={city.slug}
                href={`/service-areas/${city.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-muted/50 border border-border text-sm font-medium text-foreground/80 hover:border-accent hover:text-accent hover:bg-accent/5 transition-all"
              >
                <MapPin className="w-3.5 h-3.5" />
                {city.name}
              </Link>
            ))}
          </motion.div>
          <div className="text-center">
            <Link href="/service-areas" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
              View all service areas <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">Common Questions About Drywall Repair</h2>
            <p className="text-muted-foreground text-lg">Quick answers for Utah homeowners.</p>
          </motion.div>
          <Accordion type="single" collapsible className="space-y-2.5">
            {pageFaqs.map((faq, idx) => (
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
            Ready for Flawless Walls?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Get a free estimate for your drywall repair project. Most repairs are completed same-day with texture matching and paint included.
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
