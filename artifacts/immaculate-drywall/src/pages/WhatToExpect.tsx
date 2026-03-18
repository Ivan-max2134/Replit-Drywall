import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { Phone, ArrowRight, CheckCircle2, Clock, Shield, Paintbrush, ClipboardList, Sparkles, HardHat, Home } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";
import { HowToSchema } from "@/components/LocalBusinessSchema";
import { fadeUp, getReducedVariants } from "@/lib/animations";

const steps = [
  {
    num: "01",
    title: "Request Estimate",
    icon: ClipboardList,
    desc: "Call, text, or fill out our online form to request a free estimate. You can send us photos of the damage for a quick quote, or schedule an in-person assessment. We respond quickly — usually within a few hours during business hours.",
  },
  {
    num: "02",
    title: "Schedule Repair",
    icon: Clock,
    desc: "Once you approve the estimate, we schedule the repair at a time that works for you. Same-day and next-day appointments are available for most repairs. We'll confirm the date and provide a time window so you know exactly when to expect us.",
  },
  {
    num: "03",
    title: "Professional Repair",
    icon: HardHat,
    desc: "Our technician arrives on time, protects the surrounding area, and completes the repair using professional-grade materials. Every job includes compound application, sanding, texture matching, and color-matched paint — typically completed in a single visit.",
  },
  {
    num: "04",
    title: "Clean Finish",
    icon: Sparkles,
    desc: "Before we leave, we clean up the work area, do a final walk-through with you, and make sure you're completely satisfied with the results. Your walls look flawless — like the damage never happened.",
  },
];

const prepTips = [
  "Clear furniture and wall decorations at least 3 feet from the repair area",
  "Remove fragile items from nearby shelves and surfaces",
  "Note all problem spots you want addressed — we'll inspect during our visit",
  "If you have leftover paint from the original job, have it ready for a perfect color match",
  "Ensure the repair area is accessible — unlock gates, clear pathways",
  "Pets should be secured in another room during the repair for their safety",
];

const timelines = [
  { type: "Small Holes & Nail Pops", time: "1 – 2 hours", desc: "Doorknob dings, nail holes, small patches — quick and seamless." },
  { type: "Large Holes & Multi-Patch", time: "2 – 4 hours", desc: "Fist-sized holes, multiple patches, or full-section replacements." },
  { type: "Ceiling Repairs", time: "2 – 5 hours", desc: "Water stains, sagging panels, cracks, or texture restoration overhead." },
  { type: "Water Damage Restoration", time: "4 – 8 hours", desc: "Removal of compromised material, new drywall, texture, and stain-blocking paint." },
  { type: "Crack Repair", time: "1 – 3 hours", desc: "Hairline cracks, corner bead repair, or settlement crack treatment." },
  { type: "Interior Painting (per room)", time: "3 – 6 hours", desc: "Full room painting after repair for a seamless match throughout." },
];

const afterRepairSteps = [
  "We do a final walk-through with you to inspect the completed work",
  "The work area is cleaned and all materials are removed from your home",
  "Freshly applied paint may take 24–48 hours to fully cure — avoid touching or cleaning the repaired area during this time",
  "Texture may appear slightly different when wet; it blends completely as it dries",
  "We recommend waiting 2 weeks before hanging anything on a newly repaired wall",
  "If you notice any concerns within the 3-month warranty period, contact us and we'll make it right",
];

export default function WhatToExpect() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="What to Expect During Your Drywall Repair | Immaculate Drywall Repair"
        description="Learn what happens during a professional drywall repair. Understand the process, timelines, texture matching, and our 3-month workmanship warranty."
        canonical="https://immaculatedrywallrepair.com/what-to-expect"
      />
      <HowToSchema
        name="How to Get Professional Drywall Repair"
        description="Step-by-step guide to getting professional drywall repair in Utah County and Salt Lake County. From free estimate to flawless finish — most jobs completed in a single visit."
        totalTime="PT4H"
        steps={[
          { name: "Request a Free Estimate", text: "Call, text (720) 885-2838, or fill out the online form. Send photos of the damage for a quick quote, or schedule an in-person assessment. We respond within a few hours during business hours." },
          { name: "Schedule the Repair", text: "Once you approve the estimate, we schedule the repair at a time that works for you. Same-day and next-day appointments are available for most repairs. We confirm the date and provide a time window." },
          { name: "Surface Preparation", text: "Our technician arrives on time, protects your floors and furniture with drop cloths, and prepares the damaged area. This includes removing loose material, cleaning the surface, and ensuring proper adhesion for the repair." },
          { name: "Drywall Patch or Board Replacement", text: "Depending on the damage, we patch small holes with setting compound or cut and install new drywall sections for larger areas. All patches are secured, taped, and reinforced for long-term durability." },
          { name: "Compound Application and Sanding", text: "Multiple coats of joint compound are applied and sanded smooth between coats. We feather edges to create an invisible transition between the repair and the surrounding wall surface." },
          { name: "Texture Matching", text: "We recreate your existing wall or ceiling texture — knockdown, orange peel, smooth, or popcorn — by hand to blend seamlessly with the surrounding surface. Texture is applied and allowed to set before painting." },
          { name: "Paint and Final Inspection", text: "Color-matched paint is applied to the repaired area. We do a final walk-through with you, clean up the work area, and make sure you are completely satisfied. Your walls look flawless — like the damage never happened." },
        ]}
      />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-[hsl(214,76%,72%)] font-bold uppercase tracking-widest text-xs mb-3">Your Repair Guide</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            What to Expect During Your Drywall Repair
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Professional drywall repair is clean, efficient, and straightforward. Here's everything you need to know before, during, and after your repair — so there are no surprises.
          </p>
        </div>
      </div>

      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <m.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Overview</m.p>
            <m.h2 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">
              A Simple, Professional Process
            </m.h2>
            <m.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg leading-relaxed">
              At Immaculate Drywall Repair, we understand that having someone work in your home can feel like a disruption. That's why we've streamlined our process to be as clean, efficient, and hassle-free as possible. Most repairs are completed in a single visit — from patching and sanding to texture matching and paint. We protect your floors and furniture, minimize dust, and leave the work area spotless when we're done. You'll know exactly what to expect at every step.
            </m.p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <m.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Step by Step</m.p>
            <m.h2 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">
              Our 4-Step Repair Process
            </m.h2>
            <m.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">From first contact to flawless walls — here's how it works.</m.p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {steps.map((step, idx) => (
              <m.div
                key={idx}
                custom={idx}
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-2xl border border-border p-8 shadow-sm"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-accent" />
                  </div>
                  <div>
                    <span className="text-accent font-display font-extrabold text-sm">Step {step.num}</span>
                    <h3 className="font-display text-xl font-bold text-primary">{step.title}</h3>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Before Your Appointment</p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">
                How to Prepare for Your Repair Visit
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                A little preparation helps us work more efficiently and protects your belongings. Here's how to get ready for your drywall repair appointment:
              </p>
              <ul className="space-y-4">
                {prepTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{tip}</span>
                  </li>
                ))}
              </ul>
            </m.div>
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="bg-muted/30 rounded-2xl border border-border p-8">
              <div className="flex items-center gap-3 mb-5">
                <Home className="w-6 h-6 text-accent" />
                <h3 className="font-display text-xl font-bold text-primary">What We Handle</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You don't need to do any construction prep — that's our job. We bring all materials, tools, and protective coverings. We protect your floors, furniture, and surrounding walls before any work begins.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                If you're unsure about anything, just ask when we arrive. We're happy to walk through the plan with you before we start.
              </p>
            </m.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <m.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Timelines</m.p>
            <m.h2 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">
              Typical Repair Timelines
            </m.h2>
            <m.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">
              Every repair is different, but here are typical timeframes for common drywall damage. Most jobs are completed in a single visit.
            </m.p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {timelines.map((item, idx) => (
              <m.div
                key={idx}
                custom={idx}
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-2xl border border-border p-6 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-5 h-5 text-accent shrink-0" />
                  <span className="font-bold text-accent text-sm">{item.time}</span>
                </div>
                <h3 className="font-bold text-primary mb-2">{item.type}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Setting Expectations</p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">
                Texture & Paint Matching
              </h2>
              <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
                <p>
                  We take great pride in matching your existing wall and ceiling textures as closely as possible. Whether your home has knockdown, orange peel, smooth, or popcorn texture, we recreate it by hand to blend seamlessly with the surrounding surface.
                </p>
                <p>
                  However, it's important to understand that an exact texture match is not always possible. Variations in the original application technique, the age of the existing texture, and differences in materials can all affect the final result. In most cases, the match is invisible to the eye — but under certain lighting conditions, minor differences may be noticeable.
                </p>
                <p>
                  Paint matching follows similar principles. We color-match on site and apply paint to blend the repaired area. Factors like lighting, paint aging, multiple previous coats, and paint batch variations can cause slight differences between old and new. For the best possible result, we recommend repainting the full wall or room after repairs.
                </p>
              </div>
            </m.div>
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
              <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <Paintbrush className="w-6 h-6 text-accent" />
                  <h3 className="font-display text-xl font-bold text-primary">Tips for Better Matching</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Keep leftover paint from the original job — it's the best way to ensure a perfect color match",
                    "Note the brand and color code if you remember it — we can source the exact formula",
                    "If you plan to repaint the room anyway, let us know — we can focus on the repair finish and skip paint matching",
                    "Texture matching improves as it dries — wait 24–48 hours before evaluating the final result",
                    "Lighting changes everything — check the repair under both natural and artificial light",
                  ].map((tip, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground/80 text-sm">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:order-2">
              <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">After the Repair</p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">
                What Happens After Your Repair
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                When the repair is complete, we don't just pack up and leave. We take the time to make sure everything is perfect and you understand what to expect as materials cure.
              </p>
              <ul className="space-y-4">
                {afterRepairSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{step}</span>
                  </li>
                ))}
              </ul>
            </m.div>
            <m.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="lg:order-1 bg-white rounded-2xl border border-border p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Shield className="w-6 h-6 text-accent" />
                <h3 className="font-display text-xl font-bold text-primary">3-Month Workmanship Warranty</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Every repair by Immaculate Drywall Repair is backed by a 3-month workmanship warranty. If you notice any defects in our craftsmanship — such as cracking, bubbling, or peeling of repaired areas that result from our work — contact us within the warranty period and we'll make it right at no additional cost.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The warranty does not cover damage caused by water intrusion, structural settling, homeowner or third-party damage, or normal wear and tear.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                To make a warranty claim, simply call or text us at <a href="tel:+17208852838" className="text-accent font-semibold hover:underline">(720) 885-2838</a> with a description of the issue. We'll schedule a follow-up visit promptly.
              </p>
            </m.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Schedule? Request a Free Estimate
          </h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Now that you know what to expect, take the first step. Get a free estimate for your drywall repair — most jobs are completed same-day with texture matching and paint included.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-transform">
              Get Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+17208852838" aria-label="Call Immaculate Drywall Repair at (720) 885-2838" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white text-white hover:bg-white/10 transition-colors">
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
