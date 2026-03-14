import { Link } from "wouter";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function WhyChooseUsSection() {
  const reasons = [
    { title: "Same-Day Service", desc: "Most drywall repair companies require multiple visits. We specialize in same-day repair and paint completion." },
    { title: "Generational Expertise", desc: "Drywall is a family trade passed down through three generations — grandfather to father to Ivan." },
    { title: "Dustless Sanding Techniques", desc: "Advanced repair techniques minimize or eliminate sanding dust — using dustless sanders and tenting off work areas when needed to keep your home clean." },
    { title: "Honest Communication", desc: "Transparent per-project quotes with no hidden fees. You'll know the full price before we start, always." }
  ];

  return (
    <section id="about" className="py-14 md:py-24 bg-muted/50 border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Why Choose Us</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Why Homeowners Choose Immaculate Drywall Repair</h3>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We aren't handymen who do drywall on the side. Immaculate Drywall Repair is a dedicated drywall specialist with 10 years of hands-on experience and a family tradition of craftsmanship. Our efficient repair systems reduce repeat visits and get your walls looking perfect fast.
            </p>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-8">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-primary mb-1">{reason.title}</h4>
                    <p className="text-sm text-muted-foreground">{reason.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/about" className="inline-flex items-center text-accent font-semibold hover:text-primary transition-colors text-lg">
                Read Our Full Story <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1400"
              alt="Professional drywall repair craftsmanship in a Utah home interior"
              loading="lazy"
              decoding="async"
              width={700}
              height={875}
              className="rounded-2xl shadow-2xl object-cover aspect-[4/5] w-full"
            />
            <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-2xl shadow-xl border border-border hidden md:block">
               <div className="flex items-center gap-4">
                 <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white font-display font-bold text-2xl">
                   10+
                 </div>
                 <div>
                   <p className="font-bold text-primary">Years of</p>
                   <p className="text-muted-foreground">Experience</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
