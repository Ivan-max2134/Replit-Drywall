import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { Shield, CheckCircle2, Clock, Star, Award, Users, Hammer, ArrowRight, Phone } from "lucide-react";
import { SeoHead } from "@/components/SeoHead";

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="About Immaculate Drywall Repair | 3rd Generation Craftsman, Lehi UT"
        description="Meet Ivan Johnson, owner of Immaculate Drywall Repair. 3rd generation drywaller with 10+ years experience based in Lehi, Utah. Licensed & insured. Same-day drywall repair available."
        canonical="https://immaculatedrywallrepair.com/about"
      />

      {/* Page Header */}
      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://pixabay.com/get/g62ee173caa7fcde5644aa14a246cee81ac547abbd77a2c285e9b0c94cd4bc466a801f8484ebb4ee96247357873eb688bce90953164dddac9ae411dd79625c9d3_1280.jpg')] bg-cover"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">About Immaculate Drywall Repair</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Three generations of drywall craftsmanship. One commitment to perfection.
          </p>
        </div>
      </div>

      {/* Ivan's Story */}
      <section className="py-12 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.6 }}
            >
              <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Our Story</h2>
              <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-8">
                A Family Trade, Built on Craftsmanship
              </h3>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Drywall has been a generational trade in the Johnson family. My grandfather was a drywaller who taught my father the craft, and my father taught me at a very young age. I grew up around the trade and developed strong skills in drywall repair, finishing, and texture matching.
                </p>
                <p>
                  After 10 years of hands-on experience, I founded Immaculate Drywall Repair with a simple mission: deliver flawless results that make damage disappear completely. Every repair we complete reflects the same pride and attention to detail that's been passed down through three generations.
                </p>
                <p>
                  Based in Lehi, Utah, we serve homeowners throughout Utah County and Salt Lake County — bringing professional-grade drywall repair directly to your door. In many cases, we can complete the drywall repair and paint in a single same-day visit.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white font-display font-bold text-2xl shadow-lg shadow-accent/25">
                  IJ
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-primary">Ivan Johnson</p>
                  <p className="text-muted-foreground">Owner & Founder, Immaculate Drywall Repair</p>
                </div>
              </div>
            </m.div>

            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1400" 
                alt="Professional drywall repair craftsmanship by Immaculate Drywall Repair in Lehi Utah" 
                loading="lazy"
                decoding="async"
                width={700}
                height={875}
                className="rounded-2xl shadow-2xl object-cover aspect-[4/5] w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-xl border border-border hidden md:flex items-center gap-4">
                <div className="flex gap-1 text-accent">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="font-bold text-primary text-sm">5-Star Rated</p>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-12 md:py-20 bg-muted/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">What Sets Us Apart</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">The Immaculate Difference</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Same-Day Service",
                desc: "Most drywall repair companies require multiple visits. We specialize in same-day drywall repair and paint completion whenever possible, saving you time and hassle."
              },
              {
                icon: Award,
                title: "Advanced Techniques",
                desc: "We use advanced sanding techniques and professional repair systems that allow patches to blend seamlessly with existing walls and ceilings. The repair becomes invisible."
              },
              {
                icon: Users,
                title: "3 Generations of Expertise",
                desc: "Drywall craftsmanship has been in our family for three generations. That depth of experience shows in every repair we complete."
              },
              {
                icon: Shield,
                title: "Licensed & Insured",
                desc: "Immaculate Drywall Repair is a fully licensed and insured drywall contractor serving Utah. Your home is protected throughout the entire repair process."
              },
              {
                icon: Hammer,
                title: "Full-Service Repair",
                desc: "From demolition and insulation replacement to hanging, taping, finishing, texture matching, trim repair, and painting — we handle every step."
              },
              {
                icon: CheckCircle2,
                title: "Honest, Transparent Pricing",
                desc: "Most jobs are priced per project with no hidden fees. $100 minimum service call. Time & materials pricing available on request."
              }
            ].map((item, idx) => (
              <m.div
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={prefersReducedMotion ? { duration: 0 } : { delay: idx * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border shadow-sm"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-6">
                  <item.icon className="w-7 h-7" />
                </div>
                <h4 className="font-display font-bold text-xl text-primary mb-3">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Service List */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Complete Service List</h2>
              <h3 className="font-display text-4xl font-bold text-primary mb-8">Everything Your Walls Need</h3>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Our drywall repair projects can include any combination of the following services, tailored to your specific needs:
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Drywall hole & damage repair",
                  "Water damage restoration",
                  "Drywall demolition",
                  "Insulation replacement",
                  "Drywall hanging",
                  "Taping & finishing",
                  "Texture matching",
                  "Ceiling repair",
                  "Trim repair or replacement",
                  "Interior painting to blend"
                ].map((svc, idx) => (
                  <m.div
                    key={idx}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={prefersReducedMotion ? { duration: 0 } : { delay: idx * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-foreground font-medium">{svc}</span>
                  </m.div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-6 italic">
                We focus on drywall repair and related services. We do not offer large new construction drywall installation.
              </p>
            </div>

            <div className="flex flex-col justify-center">
              <div className="bg-primary p-10 rounded-2xl text-white">
                <h3 className="font-display font-bold text-2xl mb-6">Get Your Free Estimate</h3>
                <p className="text-white/80 mb-6 leading-relaxed">
                  We offer free estimates for all drywall repair projects. Get your estimate:
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-accent" /> In-person at your home
                  </li>
                  <li className="flex items-center gap-3 text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-accent" /> Over the phone
                  </li>
                  <li className="flex items-center gap-3 text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-accent" /> By sending us photos of the damage
                  </li>
                </ul>
                <div className="flex flex-col gap-4">
                  <Link 
                    href="/contact" 
                    className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold bg-accent text-white hover:bg-accent/90 shadow-lg transition-colors text-lg"
                  >
                    Request Estimate <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                  <a 
                    href="tel:+17208852838"
                    aria-label="Call Immaculate Drywall Repair at (720) 885-2838"
                    className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-colors text-lg"
                  >
                    <Phone className="w-5 h-5 mr-2" /> Call (720) 885-2838
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
