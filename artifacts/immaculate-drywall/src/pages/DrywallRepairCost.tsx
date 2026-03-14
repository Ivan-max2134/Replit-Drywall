import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import { Phone, ArrowRight, CheckCircle2, CircleDollarSign, Clock, Sparkles } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" } }),
} as unknown as Variants;

const pricingTiers = [
  {
    title: "Minimum Service Call",
    price: "$100+",
    description: "Our base rate for small, straightforward repairs.",
    examples: ["Single nail pop repair", "Small anchor hole fill", "Minor surface skim coat"],
  },
  {
    title: "Small Drywall Repair",
    price: "$100 – $200",
    description: "Quick fixes for minor wall damage that can be completed rapidly.",
    examples: ["Nail holes and small dents", "Anchor and bracket damage", "Small scuff and gouge repairs"],
  },
  {
    title: "Medium Drywall Repair",
    price: "$250 – $600",
    description: "Mid-range repairs involving more preparation and finishing work.",
    examples: ["Doorknob punch-through holes", "Fist-sized wall damage", "Damaged wall sections up to 2 feet"],
  },
  {
    title: "Large Drywall Repair",
    price: "$500 – $1,000+",
    description: "Significant repairs requiring new drywall installation and extensive finishing.",
    examples: ["Large drywall cut-outs", "Major wall damage or multiple holes", "Full drywall panel replacement"],
  },
  {
    title: "Ceiling Drywall Repair",
    price: "$350 – $850",
    description: "Overhead repairs requiring specialized technique and precision.",
    examples: ["Water stain removal and restoration", "Sagging ceiling panel repair", "Ceiling crack and texture repair"],
  },
  {
    title: "Water Damage Drywall Repair",
    price: "$200 – $1,250+",
    description: "Full restoration after leaks, floods, or moisture damage.",
    examples: ["Compromised drywall removal and replacement", "Stain-blocking primer and restoration", "Mold-resistant material installation"],
  },
];

const costFaqs = [
  { question: "What is the minimum cost for drywall repair?", answer: "Our minimum service call is $100. This covers small, straightforward repairs like nail pops, minor holes, or single anchor damage. Most projects are priced per job based on the scope of work — we provide free estimates so you know exactly what to expect." },
  { question: "What factors affect the cost of drywall repair?", answer: "The main cost factors are the size of the damage, the number of repairs needed, the complexity of the work (ceiling vs. wall, for example), and whether texture matching is required. Water damage repairs may cost more due to the need to remove compromised material and use specialty products." },
  { question: "Does the price include texture matching and paint?", answer: "Yes — every drywall repair from Immaculate Drywall Repair includes precision texture matching and color-matched interior paint at no additional charge. The goal is a completely invisible repair." },
  { question: "How can I get an accurate estimate for my repair?", answer: "Request a free estimate by calling or texting (720) 885-2838, filling out our contact form, or sending us photos of the damage. In-person estimates are also available at no charge. We'll give you a clear, per-project price before any work begins." },
];

const serviceLinks = [
  { title: "Drywall Hole Repair", href: "/drywall-hole-repair" },
  { title: "Ceiling Drywall Repair", href: "/ceiling-drywall-repair" },
  { title: "Drywall Crack Repair", href: "/drywall-crack-repair" },
  { title: "Water Damage Repair", href: "/water-damage-drywall-repair" },
  { title: "Same-Day Repair", href: "/same-day-drywall-repair" },
];

export default function DrywallRepairCost() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Drywall Repair Cost Guide | Immaculate Drywall Repair"
        description="How much does drywall repair cost? See our pricing guide for small, medium, and large repairs. $100 minimum service call. Free estimates for all drywall repair projects in Utah."
        canonical="https://immaculatedrywallrepair.com/drywall-repair-cost"
      />
      <FaqSchema faqs={costFaqs} />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Pricing Guide</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            How Much Does Drywall Repair Cost?
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Transparent pricing for professional drywall repair in Utah County and Salt Lake County. Free estimates for every project.
          </p>
        </div>
      </div>

      <section className="py-12 md:py-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-6">Understanding Drywall Repair Costs</h2>
            <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
              <p>
                Drywall repair costs depend on three main factors: the size and severity of the damage, the complexity of the repair, and the texture matching required. A small nail hole is a quick fix, while a large water-damaged ceiling section requires material replacement, structural work, and precision finishing.
              </p>
              <p>
                At Immaculate Drywall Repair, we specialize exclusively in drywall repair, texture matching, and interior painting. Our focused expertise means efficient work and professional results — most repairs are completed in a single same-day visit, saving you the cost and inconvenience of multi-day projects.
              </p>
              <p>
                Every repair includes a free estimate, professional drywall work, precision texture matching, and color-matched paint. There are no hidden fees — we quote per project so you know exactly what to expect before we start.
              </p>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="mt-8">
            <Link href="/drywall-repair" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
              View all drywall repair services <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Pricing Breakdown</p>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">
              Drywall Repair Pricing by Project Size
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Costs vary by project. Below are typical price ranges for common drywall repair jobs. Request a free estimate for an accurate quote on your specific repair.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pricingTiers.map((tier, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-2xl border border-border p-8 hover:border-accent/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <CircleDollarSign className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-primary">{tier.title}</h3>
                </div>
                <p className="text-2xl md:text-3xl font-extrabold text-accent mb-3">{tier.price}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{tier.description}</p>
                <ul className="space-y-2.5">
                  {tier.examples.map((ex, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{ex}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={6} className="text-center text-sm text-muted-foreground mt-8">
            Prices are typical ranges and may vary based on project specifics. Contact us for a free, no-obligation estimate.
          </motion.p>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="bg-accent/5 rounded-2xl border border-accent/20 p-10 text-center">
                <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Average Cost</p>
                <p className="font-display text-5xl md:text-6xl font-extrabold text-primary mb-3">~$600</p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  The average drywall repair job costs around <strong className="text-primary">$600</strong>, depending on the size and complexity of the damage. Smaller repairs start at $100, while larger or more complex projects may exceed $1,000.
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-6">What Affects the Price?</h2>
              <div className="space-y-5">
                {[
                  { title: "Size of the Damage", desc: "Larger damaged areas require more material, compound coats, and finishing time." },
                  { title: "Location (Wall vs. Ceiling)", desc: "Ceiling repairs cost more due to the overhead difficulty and specialized technique required." },
                  { title: "Texture Matching Complexity", desc: "Some textures — like heavy knockdown or skip trowel — take more time to match than smooth finishes." },
                  { title: "Water Damage Severity", desc: "Moisture damage may require removing compromised material, mold-resistant products, and stain-blocking primer." },
                  { title: "Number of Repairs", desc: "Multiple repairs in one visit can be more cost-effective than scheduling separate appointments." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-primary mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-accent" />
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary">Texture Matching Included</h2>
              </div>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Professional texture matching is included with every drywall repair — there's no extra charge. A repair isn't complete until the patched area is indistinguishable from the surrounding wall.
                </p>
                <p>
                  We match all common Utah textures, including orange peel, knockdown, smooth, skip trowel, and popcorn (acoustic). Whether your home was built in the 1980s with heavy texture or in the 2020s with smooth modern finishes, we have the tools and experience to match it precisely.
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary">Same-Day Repair Available</h2>
              </div>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Many drywall repairs can be completed in a single visit — including texture matching and paint. Our efficient workflow and fast-setting compounds allow us to deliver same-day results for most standard projects.
                </p>
                <p>
                  Same-day completion means fewer disruptions to your schedule and no waiting for return trips. It also means cost savings — one visit is more efficient than two or three.
                </p>
              </div>
              <div className="mt-4">
                <Link href="/same-day-drywall-repair" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
                  Learn more about same-day repair <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">Explore Our Repair Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Learn more about each type of drywall repair we offer, including detailed information on the repair process and what's included.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {serviceLinks.map((svc, idx) => (
              <motion.div key={svc.href} custom={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <Link href={svc.href} className="block bg-white rounded-2xl border border-border p-6 hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full text-center">
                  <h3 className="font-bold text-primary mb-2">{svc.title}</h3>
                  <span className="text-accent text-sm font-semibold inline-flex items-center gap-1">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </motion.div>
            ))}
            <motion.div custom={5} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Link href="/service-areas" className="block bg-white rounded-2xl border border-border p-6 hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full text-center">
                <h3 className="font-bold text-primary mb-2">Service Areas</h3>
                <span className="text-accent text-sm font-semibold inline-flex items-center gap-1">
                  View cities <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">Cost & Pricing FAQs</h2>
          </motion.div>
          <Accordion type="single" collapsible className="space-y-2.5">
            {costFaqs.map((faq, idx) => (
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
            Get a Free Drywall Repair Estimate
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Contact Immaculate Drywall Repair for fast, professional drywall repair and an accurate estimate for your project. Most repairs are completed same-day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Get Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+17208852838" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white text-white hover:bg-white/10 transition-all">
              <Phone className="w-4 h-4" /> (720) 885-2838
            </a>
          </div>
          <p className="text-white/60 text-sm mt-6">
            <Link href="/service-areas" className="underline hover:text-white transition-colors">View all service areas</Link> we cover across Utah County and Salt Lake County.
          </p>
        </div>
      </section>
    </div>
  );
}
