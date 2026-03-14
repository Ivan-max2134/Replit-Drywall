import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { ServiceCTA } from "@/components/ServiceCTA";
import { LinkifyPhone } from "@/components/LinkifyPhone";

const tocItems = [
  { id: "average-cost", label: "Average Cost of Drywall Repair in Utah" },
  { id: "cost-by-type", label: "Drywall Repair Cost by Type" },
  { id: "factors", label: "Factors That Affect Drywall Repair Cost" },
  { id: "diy-vs-pro", label: "DIY vs. Professional Repair" },
  { id: "save-money", label: "How to Save Money on Drywall Repair" },
  { id: "when-to-call", label: "When to Call a Professional" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const articleFaqs = [
  {
    question: "How much does it cost to fix a small hole in drywall?",
    answer:
      "Small holes from nails, anchors, or minor impacts typically cost $100–$200 to repair professionally. This includes patching, texture matching, and paint. DIY kits cost $10–$30, but results may not blend with the surrounding wall.",
  },
  {
    question: "Is it worth hiring a professional for drywall repair?",
    answer:
      "For anything beyond a simple nail hole, professional repair is usually worth the investment. Pros deliver invisible results with texture matching and paint included. DIY repairs often leave visible patches, especially on textured walls.",
  },
  {
    question: "How long does drywall repair take?",
    answer:
      "Most standard repairs — including holes, cracks, and minor water damage — can be completed in a single same-day visit. Larger projects involving multiple rooms or significant water damage may take 1–2 days.",
  },
  {
    question: "Does drywall repair include painting?",
    answer:
      "At Immaculate Drywall Repair, every repair includes texture matching and color-matched interior paint at no extra charge. The repair isn't complete until the patched area blends seamlessly with the surrounding wall.",
  },
  {
    question: "What is the cheapest way to fix drywall?",
    answer:
      "The cheapest approach is a DIY patch kit ($10–$30) for tiny nail holes. For anything larger, hiring a professional is more cost-effective in the long run — a botched DIY repair often costs more to fix than the original damage.",
  },
  {
    question: "How much does it cost to repair water-damaged drywall?",
    answer:
      "Water damage drywall repair in Utah typically costs $200–$1,250+, depending on severity. This includes removing compromised material, treating for moisture, installing new drywall, and finishing with texture match and paint.",
  },
];

export default function CostToRepairDrywallInUtah() {
  return (
    <div className="prose-article">
      <nav
        aria-label="Table of contents"
        className="bg-muted/40 rounded-2xl border border-border p-6 md:p-8 mb-12"
      >
        <p className="font-display font-bold text-primary text-lg mb-4">
          In This Guide
        </p>
        <ol className="space-y-2">
          {tocItems.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-accent hover:text-primary transition-colors font-medium"
              >
                {i + 1}. {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="space-y-5 text-muted-foreground text-lg leading-relaxed mb-12">
        <p>
          Damaged drywall is one of the most common home repair issues
          homeowners face — and one of the most important to fix correctly.
          Whether it's a doorknob hole, a ceiling crack, or water damage from
          a leak, drywall damage doesn't just look bad — it can worsen over
          time if left unaddressed.
        </p>
        <p>
          This guide breaks down real-world{" "}
          <strong className="text-primary">
            drywall repair costs in Utah
          </strong>
          , what affects pricing, and when it makes sense to hire a
          professional vs. attempting a DIY fix. All pricing is based on
          actual project data from{" "}
          <Link
            href="/about"
            className="text-accent font-semibold hover:text-primary transition-colors"
          >
            Immaculate Drywall Repair
          </Link>
          , serving homeowners across Utah County and Salt Lake County.
        </p>
      </div>

      <section id="average-cost" className="mb-14 scroll-mt-24">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-6">
          Average Cost of Drywall Repair in Utah
        </h2>
        <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
          <p>
            Most drywall repairs in Utah fall between{" "}
            <strong className="text-primary">$100 and $600</strong>, with
            the average homeowner paying around{" "}
            <strong className="text-primary">$300–$400</strong> for a
            typical repair. Smaller jobs — like filling nail holes or
            patching a single anchor hole — start at our $100 minimum
            service call.
          </p>
          <p>
            Larger repairs involving full drywall panel replacement, ceiling
            work, or water damage restoration can range from{" "}
            <strong className="text-primary">$500 to $1,250+</strong>{" "}
            depending on the scope of the project.
          </p>
        </div>

        <div className="bg-accent/5 rounded-2xl border border-accent/20 p-8 mt-8">
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-2">
            Quick Summary
          </p>
          <div className="grid sm:grid-cols-3 gap-6 mt-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Minimum Service Call
              </p>
              <p className="font-display text-2xl font-extrabold text-primary">
                $100
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Average Repair
              </p>
              <p className="font-display text-2xl font-extrabold text-primary">
                $300–$400
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Large / Complex
              </p>
              <p className="font-display text-2xl font-extrabold text-primary">
                $500–$1,250+
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="cost-by-type" className="mb-14 scroll-mt-24">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-6">
          Drywall Repair Cost by Type
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mb-8">
          Here's what Utah homeowners typically pay for the most common
          types of drywall repair:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/40">
                <th className="px-6 py-4 font-display font-bold text-primary text-sm">
                  Repair Type
                </th>
                <th className="px-6 py-4 font-display font-bold text-primary text-sm">
                  Typical Cost
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                ["Nail / anchor hole repair", "$100–$150"],
                ["Small drywall hole (fist-sized or smaller)", "$100–$250"],
                ["Medium hole (up to 12 inches)", "$200–$450"],
                ["Large hole / panel replacement", "$400–$1,000+"],
                ["Drywall crack repair", "$100–$300"],
                ["Ceiling drywall repair", "$350–$850"],
                ["Water damage drywall repair", "$200–$1,250+"],
                ["Texture matching (included)", "$0 extra"],
                ["Interior paint touch-up (included)", "$0 extra"],
              ].map(([type, cost], i) => (
                <tr
                  key={i}
                  className="hover:bg-muted/20 transition-colors"
                >
                  <td className="px-6 py-4 text-foreground">{type}</td>
                  <td className="px-6 py-4 font-bold text-accent">
                    {cost}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-muted-foreground mt-4">
          All prices are typical ranges. Your actual cost depends on the
          specific damage.{" "}
          <Link
            href="/contact"
            className="text-accent font-semibold hover:text-primary transition-colors"
          >
            Request a free estimate
          </Link>{" "}
          for an accurate quote.
        </p>
      </section>

      <section id="factors" className="mb-14 scroll-mt-24">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-6">
          Factors That Affect Drywall Repair Cost
        </h2>
        <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
          <p>
            The cost of any drywall repair depends on several key factors:
          </p>
          <ul className="space-y-3 list-none pl-0">
            {[
              {
                title: "Size of the damage",
                desc: "A nail hole costs far less than a large cut-out or full panel replacement. Larger damaged areas need more compound, tape, and finishing coats.",
              },
              {
                title: "Location (wall vs. ceiling)",
                desc: "Ceiling repairs are more labor-intensive and require working overhead, which adds time and difficulty. Expect ceiling work to cost 20–40% more than comparable wall repairs.",
              },
              {
                title: "Number of repairs",
                desc: "Multiple repairs in one visit are often more cost-effective than scheduling separate appointments. Bundling several holes or patches saves setup time.",
              },
              {
                title: "Texture complexity",
                desc: "Matching heavy knockdown, skip trowel, or older popcorn textures takes specialized tools and technique. Smooth walls are typically the simplest to match.",
              },
              {
                title: "Water damage severity",
                desc: "Water-damaged drywall may need to be completely removed and replaced with new material. Mold-resistant products and stain-blocking primer add to the cost.",
              },
              {
                title: "Accessibility",
                desc: "Repairs in tight spaces, high ceilings, or areas requiring furniture removal can add time and cost to the project.",
              },
            ].map((item, i) => (
              <li
                key={i}
                className="flex gap-3 bg-muted/20 rounded-xl p-4 border border-border/50"
              >
                <span className="text-accent font-bold shrink-0 mt-0.5">
                  •
                </span>
                <div>
                  <strong className="text-primary">{item.title}:</strong>{" "}
                  {item.desc}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="diy-vs-pro" className="mb-14 scroll-mt-24">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-6">
          DIY vs. Professional Drywall Repair
        </h2>
        <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
          <p>
            For tiny nail holes and minor dents, a $10–$30 DIY patch kit
            from a hardware store can work fine. But for anything larger
            than a quarter, the quality difference between DIY and
            professional repair is significant.
          </p>
          <p>Here's why homeowners choose professional repair:</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-muted/30 rounded-2xl border border-border p-6">
            <h3 className="font-display text-lg font-bold text-primary mb-4">
              DIY Repair
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-muted-foreground/60 shrink-0">—</span>
                Cost: $10–$50 in materials
              </li>
              <li className="flex gap-2">
                <span className="text-muted-foreground/60 shrink-0">—</span>
                Best for: tiny nail holes only
              </li>
              <li className="flex gap-2">
                <span className="text-muted-foreground/60 shrink-0">—</span>
                Risk: visible patches, poor texture match
              </li>
              <li className="flex gap-2">
                <span className="text-muted-foreground/60 shrink-0">—</span>
                Multiple trips to hardware store likely
              </li>
              <li className="flex gap-2">
                <span className="text-muted-foreground/60 shrink-0">—</span>
                No warranty or guarantee
              </li>
            </ul>
          </div>
          <div className="bg-accent/5 rounded-2xl border border-accent/20 p-6">
            <h3 className="font-display text-lg font-bold text-primary mb-4">
              Professional Repair
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-accent shrink-0">✓</span>
                Cost: $100–$600 for most repairs
              </li>
              <li className="flex gap-2">
                <span className="text-accent shrink-0">✓</span>
                Invisible results with texture matching
              </li>
              <li className="flex gap-2">
                <span className="text-accent shrink-0">✓</span>
                Paint included at no extra charge
              </li>
              <li className="flex gap-2">
                <span className="text-accent shrink-0">✓</span>
                Most repairs completed same-day
              </li>
              <li className="flex gap-2">
                <span className="text-accent shrink-0">✓</span>
                Licensed, insured, guaranteed work
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="save-money" className="mb-14 scroll-mt-24">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-6">
          How to Save Money on Drywall Repair
        </h2>
        <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
          <ul className="space-y-3 list-none pl-0">
            {[
              "Bundle multiple repairs into one visit — it's more efficient and often costs less per repair.",
              "Get a free estimate before committing. Reputable companies like Immaculate Drywall Repair provide no-obligation quotes.",
              "Don't wait. Small damage gets worse over time — a $150 repair today can become a $500 repair next year.",
              "Send photos for a remote estimate. Text or email photos to (720) 885-2838 for a quick ballpark before scheduling.",
              "Choose a specialist. Drywall-focused contractors work faster and deliver better results than general handymen.",
            ].map((tip, i) => (
              <li
                key={i}
                className="flex gap-3 bg-muted/20 rounded-xl p-4 border border-border/50"
              >
                <span className="text-accent font-bold shrink-0 mt-0.5">
                  {i + 1}.
                </span>
                <span>
                  <LinkifyPhone text={tip} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="when-to-call" className="mb-14 scroll-mt-24">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-6">
          When to Call a Professional
        </h2>
        <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
          <p>Call a professional drywall repair company if:</p>
          <ul className="space-y-3 list-none pl-0">
            {[
              "The hole or crack is larger than a quarter",
              "The damage involves the ceiling",
              "There are signs of water damage (staining, bubbling, sagging)",
              "You need texture matching (orange peel, knockdown, skip trowel, etc.)",
              "There are multiple areas of damage throughout your home",
              "You want the repair to be completely invisible",
            ].map((item, i) => (
              <li
                key={i}
                className="flex gap-3"
              >
                <span className="text-accent font-bold shrink-0">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p>
            <Link
              href="/drywall-repair"
              className="text-accent font-semibold hover:text-primary transition-colors"
            >
              Immaculate Drywall Repair
            </Link>{" "}
            specializes exclusively in drywall repair, texture matching, and
            interior painting. We serve homeowners across{" "}
            <Link
              href="/service-areas"
              className="text-accent font-semibold hover:text-primary transition-colors"
            >
              Utah County and Salt Lake County
            </Link>
            , including Lehi, Provo, Orem, Sandy, Draper, and Salt Lake
            City.
          </p>
        </div>
      </section>

      <section id="faq" className="mb-14 scroll-mt-24">
        <FaqSchema faqs={articleFaqs} />
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-8">
          Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="space-y-2.5">
          {articleFaqs.map((faq, idx) => (
            <AccordionItem
              key={idx}
              value={`faq-${idx}`}
              className="bg-white border border-border rounded-xl px-6 overflow-hidden hover:border-accent/30 transition-colors"
            >
              <AccordionTrigger className="text-base font-semibold text-primary hover:no-underline py-5 text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-sm pb-5">
                <LinkifyPhone text={faq.answer} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <div className="mb-8">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-4">
          Related Services
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: "Drywall Hole Repair",
              href: "/drywall-hole-repair",
            },
            {
              title: "Ceiling Drywall Repair",
              href: "/ceiling-drywall-repair",
            },
            {
              title: "Drywall Crack Repair",
              href: "/drywall-crack-repair",
            },
            {
              title: "Water Damage Repair",
              href: "/water-damage-drywall-repair",
            },
            {
              title: "Same-Day Repair",
              href: "/same-day-drywall-repair",
            },
            {
              title: "Drywall Repair Cost",
              href: "/drywall-repair-cost",
            },
          ].map((svc) => (
            <Link
              key={svc.href}
              href={svc.href}
              className="block bg-white rounded-xl border border-border p-5 hover:border-accent/40 hover:shadow-md transition-all duration-300 text-center"
            >
              <span className="font-bold text-primary text-sm">
                {svc.title}
              </span>
              <span className="block text-accent text-xs font-semibold mt-1 inline-flex items-center gap-1 justify-center">
                Learn more <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      <ServiceCTA
        title="Get a Free Drywall Repair Estimate"
        description="Contact Immaculate Drywall Repair for a fast, accurate estimate on your drywall repair project. Most repairs completed same-day."
      />
    </div>
  );
}
