import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { FaqSchema } from "@/components/LocalBusinessSchema";
import { AreasWeServe } from "@/components/AreasWeServe";
import { ServiceSchema } from "@/components/ServiceSchema";
import { PageHero } from "@/components/PageHero";
import { ServiceCTA } from "@/components/ServiceCTA";
import { ServiceFaqs } from "@/components/ServiceFaqs";
import { getReducedVariants } from "@/lib/animations";

const pageFaqs = [
  {
    question: "Can you match knockdown texture on a drywall patch?",
    answer: "Yes — knockdown is one of the most common textures in Utah homes and one we match every day. We apply joint compound and use the same spray-and-knockdown technique used in the original finish, then feather it out to blend invisibly into the surrounding wall.",
  },
  {
    question: "What about orange peel texture — is that harder to match?",
    answer: "Orange peel is straightforward for us. We use a hopper gun or aerosol texture to replicate the small, bumpy surface. The key is matching the density and size of the peel, which we do visually on-site before committing to the patch area.",
  },
  {
    question: "My walls have a smooth finish — can you match that too?",
    answer: "Smooth finishes are actually more demanding because any imperfection is visible. We apply multiple thin coats of compound, sand between coats, and feather the edges out several feet to create a seamless transition. With proper lighting checks, the patch is invisible.",
  },
  {
    question: "Can you match Venetian plaster or custom hand-applied textures?",
    answer: "We've worked with a wide range of hand-applied finishes including skip trowel, Santa Fe, and various plaster effects. We evaluate the texture on-site and replicate the application technique. For truly unique custom textures, we always test a small area first before finishing the patch.",
  },
  {
    question: "Do I need to repaint the entire wall after a texture repair?",
    answer: "Not always. If you have matching paint — or can provide the original paint color — we can feather the paint to blend the patched area without repainting the entire wall. When paint color can't be exactly matched, we recommend painting the full wall for a seamless result.",
  },
];

const textureTypes = [
  {
    name: "Knockdown Texture",
    desc: "The most common texture in Utah homes. We replicate the irregular, flattened peaks of knockdown by spraying and manually knocking down the compound before it fully dries.",
  },
  {
    name: "Orange Peel Texture",
    desc: "Named for its resemblance to orange skin, this light spray texture is common in newer construction. We match the dot size and density precisely using a hopper gun or spray can.",
  },
  {
    name: "Smooth Finish",
    desc: "Smooth walls require the most skill to match. Multiple compound coats, careful sanding, and precise feathering ensure the repair disappears completely.",
  },
  {
    name: "Skip Trowel",
    desc: "An irregular, hand-applied texture with flat patches at varying depths. We hand-apply compound using a trowel to replicate the original application pattern.",
  },
  {
    name: "Popcorn / Acoustic",
    desc: "Ceiling popcorn texture can be spray-matched or hand-applied depending on the original product. We remove and replace damaged popcorn sections seamlessly.",
  },
  {
    name: "Sand Texture",
    desc: "A fine, gritty texture common in older Utah homes. We mix silica sand into the compound or use a roller to replicate the subtle grain of the original finish.",
  },
];

const relatedServices = [
  { title: "Drywall Hole Repair", href: "/drywall-hole-repair" },
  { title: "Drywall Crack Repair", href: "/drywall-crack-repair" },
  { title: "Ceiling Drywall Repair", href: "/ceiling-drywall-repair" },
  { title: "Water Damage Drywall Repair", href: "/water-damage-drywall-repair" },
  { title: "Same-Day Drywall Repair", href: "/same-day-drywall-repair" },
  { title: "All Drywall Repair Services", href: "/drywall-repair" },
];

export default function DrywallTextureMatching() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Drywall Texture Matching Utah | Knockdown, Orange Peel & Smooth"
        description="Professional drywall texture matching in Utah County and Salt Lake County. We match knockdown, orange peel, smooth, skip trowel, and any other wall texture perfectly. Call (720) 885-2838."
        canonical="https://immaculatedrywallrepair.com/drywall-texture-matching"
      />
      <FaqSchema faqs={pageFaqs} />
      <ServiceSchema
        serviceName="Drywall Texture Matching"
        serviceDescription="Professional drywall texture matching in Utah. We replicate knockdown, orange peel, smooth, skip trowel, and any wall texture perfectly. Same-day completion."
        serviceUrl="https://immaculatedrywallrepair.com/drywall-texture-matching"
      />

      <PageHero
        eyebrow="Drywall Repair Services"
        title="Drywall Texture Matching in Utah"
        description="Invisible repairs start with a perfect texture match. We replicate any wall finish — knockdown, orange peel, smooth, skip trowel, and more — so your patch disappears completely."
      />

      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">
                Why Texture Matching Makes or Breaks a Drywall Repair
              </h2>
              <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
                <p>
                  A drywall patch that's structurally solid but visually mismatched is a failed repair. The patch might be invisible when you're looking straight at it — but once light hits the wall at an angle, a different texture sticks out like a sore thumb. That's why every repair we do includes precision texture matching as a core part of the process, not an add-on.
                </p>
                <p>
                  Utah homes feature a wide variety of wall and ceiling textures, from the heavy knockdown common in 1990s and 2000s construction to smooth, modern finishes in newer builds and custom homes. We've worked in thousands of homes across Utah County and Salt Lake County and have matched virtually every texture you'll encounter — including unusual custom finishes, hand-applied plaster effects, and legacy acoustic ceilings.
                </p>
                <p>
                  Our process begins before we touch the wall: we evaluate the existing texture, mix the right compound consistency, and test our application technique on cardboard first if needed. Only when we're satisfied the match is right do we apply it to your wall. The repair is then painted to blend completely into the surrounding surface.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="sms:+17208852838"
                  className="md:hidden inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-accent text-white hover:bg-accent/90 transition-colors w-fit"
                >
                  Text us a photo for a fast estimate
                </a>
                <Link href="/drywall-repair" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors text-sm mt-2">
                  ← Back to all drywall repair services
                </Link>
              </div>
            </m.div>

            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
              <h3 className="font-display text-xl font-bold text-primary mb-6">What's included in every repair</h3>
              <ul className="space-y-3">
                {[
                  "On-site texture evaluation before any work begins",
                  "Compound consistency matched to original application",
                  "Proper backing and structural repair underneath",
                  "Test application before committing to the patch",
                  "Multiple compound coats and careful sanding",
                  "Color-matched interior paint over the finished texture",
                  "Same-day completion for most projects",
                  "Serving Lehi, Utah County & Salt Lake County",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-foreground/80">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </m.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">
              Textures We Match
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From the most common Utah wall finishes to unusual custom textures, we replicate any surface exactly.
            </p>
          </m.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {textureTypes.map((texture, idx) => (
              <m.div
                key={idx}
                custom={idx}
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-2xl border border-border p-6 hover:border-accent/40 hover:shadow-md transition-colors duration-300"
              >
                <h3 className="font-bold text-primary mb-2">{texture.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{texture.desc}</p>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">
              Related Drywall Repair Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Texture matching is included with every repair — but we handle the full job from patch to paint.
            </p>
          </m.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedServices.map((svc, idx) => (
              <m.div key={idx} custom={idx} variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <Link
                  href={svc.href}
                  className="flex items-center justify-between bg-white rounded-xl border border-border px-5 py-4 hover:border-accent/40 hover:shadow-md hover:-translate-y-0.5 transition-transform duration-200 group"
                >
                  <span className="font-semibold text-primary group-hover:text-accent transition-colors">{svc.title}</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-accent transition-colors" />
                </Link>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      <ServiceFaqs title="Texture Matching FAQ" faqs={pageFaqs} />

      <AreasWeServe />

      <ServiceCTA
        title="Need a Texture Match in Utah County or Salt Lake County?"
        description="Text us a photo of your wall and we'll tell you exactly what we can do. Most repairs — including texture matching — completed same-day."
      />
    </div>
  );
}
