import { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import {
  Shield, Sparkles, CircleDollarSign, CheckCircle2, Star,
  ArrowRight, Clock, Wrench, MapPin, Phone,
  MessageSquare, Hammer, Droplets,
  SquareDashed, Maximize, ChevronRight, Award,
  Eye,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { SeoHead } from "@/components/SeoHead";
import { LocalBusinessSchema } from "@/components/LocalBusinessSchema";

interface GalleryApiItem {
  id: number;
  title: string;
  location: string;
  isHero: boolean;
  beforeUrl: string;
  afterUrl: string;
  category: string | null;
  damageDescription: string | null;
  repairDescription: string | null;
  completionTime: string | null;
}

interface GalleryDisplayItem {
  before: string;
  after: string;
  title: string;
  location: string;
  category?: string;
  damageDescription?: string;
  repairDescription?: string;
  completionTime?: string;
}

const CATEGORY_FILTERS = [
  { key: "all", label: "All" },
  { key: "hole", label: "Hole Repairs" },
  { key: "crack", label: "Crack Repairs" },
  { key: "ceiling", label: "Ceiling Repairs" },
  { key: "water-damage", label: "Water Damage" },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" } }),
} as unknown as Variants;

function HeroSection() {
  const staticBefore = `${import.meta.env.BASE_URL}images/hero-before.webp`;
  const staticAfter = `${import.meta.env.BASE_URL}images/hero-after.webp`;
  const [heroBefore, setHeroBefore] = useState(staticBefore);
  const [heroAfter, setHeroAfter] = useState(staticAfter);

  useEffect(() => {
    fetch("/api/gallery?hero=true")
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        const item = data?.items?.[0];
        if (item?.beforeUrl && item?.afterUrl) {
          setHeroBefore(item.beforeUrl);
          setHeroAfter(item.afterUrl);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center pt-10 pb-20 md:pt-16 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] bg-accent/6 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-primary/5 rounded-full blur-[80px] -translate-x-1/3 translate-y-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-xs sm:text-sm mb-8 border border-accent/20 tracking-wide whitespace-nowrap">
              <Shield className="w-4 h-4 shrink-0" /> <span>Licensed & Insured · Utah's Drywall Specialists</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="font-display font-extrabold tracking-tight leading-[1.05] text-primary mb-6">
              <span className="block text-4xl sm:text-5xl lg:text-6xl">Flawless Walls.</span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl text-accent">Done Right.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-lg md:text-xl text-foreground/75 leading-relaxed mb-3 max-w-xl">
              Professional drywall repair, texture matching, and interior painting. Same-day repair and paint completion available for most projects.
            </motion.p>

            <motion.p variants={fadeUp} className="text-sm font-medium text-foreground/50 mb-10 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              Serving Lehi, Utah County, Salt Lake County, and surrounding areas
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 mb-12">
              <Link
                href="/contact"
                className="inline-flex justify-center items-center gap-2 px-7 py-4 rounded-xl font-bold bg-accent text-white shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:-translate-y-0.5 transition-all duration-200 text-base"
              >
                Get Free Estimate <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="sms:+17208852838"
                className="inline-flex justify-center items-center gap-2 px-7 py-4 rounded-xl font-bold border-2 border-primary/20 text-primary hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-200 text-base"
              >
                <MessageSquare className="w-4 h-4" /> Text Us a Photo
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-2 sm:gap-4 pt-6 border-t border-border/60">
              {[
                { icon: Clock, label: "Same-Day", sub: "Completion" },
                { icon: Award, label: "10+ Years", sub: "Experience" },
                { icon: CheckCircle2, label: "Free", sub: "Estimates" },
              ].map(({ icon: Icon, label, sub }, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-primary text-sm leading-none">{label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-6 bg-accent/10 rounded-3xl blur-3xl -z-10" />
            <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/10">
              <BeforeAfterSlider
                before={heroBefore}
                after={heroAfter}
              />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl border border-border p-4 flex items-center gap-3">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center shrink-0">
                <Star className="w-6 h-6 text-white fill-white" />
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-3.5 h-3.5 fill-accent text-accent" />)}
                </div>
                <p className="text-xs font-bold text-primary leading-none">5-Star Rated</p>
                <p className="text-[11px] text-muted-foreground">Utah Homeowners</p>
              </div>
            </div>
          </motion.div>

          <div className="lg:hidden rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/10">
            <BeforeAfterSlider
              before={heroBefore}
              after={heroAfter}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: Shield, text: "Licensed & Insured" },
    { icon: Clock, text: "Same Day Completion" },
    { icon: Sparkles, text: "Clean Job Sites" },
    { icon: CircleDollarSign, text: "Honest Pricing" },
  ];

  return (
    <div className="bg-primary py-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-accent">
                <item.icon className="w-7 h-7" />
              </div>
              <span className="font-semibold text-sm md:text-base text-white">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommonProblemsSection() {
  const problems = [
    { icon: SquareDashed, title: "Hole in Wall Repair", desc: "From doorknob dings to large punch-throughs — we patch any size hole and make it disappear.", href: "/drywall-hole-repair" },
    { icon: Droplets, title: "Water Damage Repair", desc: "Ceiling stains, soft spots, and sagging from leaks repaired and restored to like-new condition.", href: "/water-damage-drywall-repair" },
    { icon: Wrench, title: "Settling Crack Repair", desc: "Cracks from foundation settling or temperature changes filled, taped, and blended smooth.", href: "/drywall-crack-repair" },
    { icon: Maximize, title: "Ceiling Repair", desc: "Damaged, sagging, or water-stained ceilings fixed so they look brand new again.", href: "/ceiling-drywall-repair" },
    { icon: Clock, title: "Same-Day Repair", desc: "Need it fixed fast? Most drywall repairs completed same-day so your home looks perfect tonight.", href: "/same-day-drywall-repair" },
    { icon: Hammer, title: "Nail Pops & Fasteners", desc: "Popped nail heads and loose fasteners repaired flush — a common issue in Utah homes.", href: "/drywall-crack-repair" },
    { icon: Eye, title: "Failed Patch Redo", desc: "Bad DIY patches or sloppy contractor work torn out and redone the right way.", href: "/drywall-repair" },
    { icon: SquareDashed, title: "Dents & Gouges", desc: "Surface damage from furniture, moving, or everyday life patched and finished seamlessly.", href: "/drywall-hole-repair" },
  ];

  return (
    <section className="py-14 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Common Repairs</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">Common Drywall Problems We Fix</motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">Whatever the damage, we've seen it — and fixed it. Here's what our Utah homeowner clients most commonly call us for.</motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map((p, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Link href={p.href} className="block bg-white rounded-2xl border border-border p-6 hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer h-full">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <p.icon className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-primary mb-2 text-base">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{p.desc}</p>
                <div className="flex justify-end">
                  <ChevronRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-accent transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={5} className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="/drywall-repair" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors text-base">
            View all drywall repair services <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 text-muted-foreground font-semibold hover:text-accent transition-colors text-base">
            Not sure? Send us a photo <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

const staticGalleryItems: GalleryDisplayItem[] = [
  {
    before: `${import.meta.env.BASE_URL}images/gallery-1-before.webp`,
    after: `${import.meta.env.BASE_URL}images/gallery-1-after.webp`,
    title: "Ceiling Water Damage Repair",
    location: "Lehi, UT",
    category: "water-damage",
    damageDescription: "Ceiling bubbling & staining from roof leak",
    repairDescription: "Cut out damaged drywall, replaced, taped, textured & painted",
    completionTime: "4 hours",
  },
  {
    before: `${import.meta.env.BASE_URL}images/gallery-2-before.webp`,
    after: `${import.meta.env.BASE_URL}images/gallery-2-after.webp`,
    title: "Structural Crack Repair",
    location: "Draper, UT",
    category: "crack",
    damageDescription: "Settling crack running 3 ft across wall",
    repairDescription: "V-grooved, mesh-taped, skimmed & blended",
    completionTime: "2 hours",
  },
  {
    before: `${import.meta.env.BASE_URL}images/gallery-3-before.webp`,
    after: `${import.meta.env.BASE_URL}images/gallery-3-after.webp`,
    title: "Expert Texture Matching",
    location: "South Jordan, UT",
    category: "hole",
    damageDescription: "6-inch hole from doorknob impact",
    repairDescription: "Patched, taped, texture-matched & painted",
    completionTime: "1.5 hours",
  },
];

function GalleryCard({ item }: { item: GalleryDisplayItem }) {
  const hasDetails = item.damageDescription || item.repairDescription || item.completionTime;

  return (
    <div className="flex flex-col gap-3">
      <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold border border-accent/20">
        <Sparkles className="w-3 h-3" /> Real Repair Example
      </span>

      <div className="relative">
        <BeforeAfterSlider before={item.before} after={item.after} aspectRatio="4/3" />
        <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold px-2.5 py-1 rounded-full z-10 pointer-events-none tracking-wide">
          Real Repairs. Real Results.
        </div>
      </div>

      <div className="text-center">
        <h4 className="font-display font-bold text-lg text-primary">{item.title}</h4>
        <span className="text-xs text-muted-foreground flex items-center justify-center gap-1 mt-1">
          <MapPin className="w-3 h-3" /> {item.location}
        </span>
      </div>

      {hasDetails && (
        <div className="bg-muted/50 rounded-xl px-4 py-3 space-y-1.5 border border-border/50">
          {item.damageDescription && (
            <div className="flex items-start gap-2 text-xs">
              <span className="font-semibold text-destructive/80 shrink-0 w-14">Damage</span>
              <span className="text-muted-foreground">{item.damageDescription}</span>
            </div>
          )}
          {item.repairDescription && (
            <div className="flex items-start gap-2 text-xs">
              <span className="font-semibold text-accent shrink-0 w-14">Repair</span>
              <span className="text-muted-foreground">{item.repairDescription}</span>
            </div>
          )}
          {item.completionTime && (
            <div className="flex items-start gap-2 text-xs">
              <span className="font-semibold text-primary/70 shrink-0 w-14">Time</span>
              <span className="text-muted-foreground">{item.completionTime}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function GallerySection() {
  const [galleryItems, setGalleryItems] = useState<GalleryDisplayItem[]>(staticGalleryItems);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        const items = data?.items as GalleryApiItem[] | undefined;
        if (items && items.length > 0) {
          setGalleryItems(
            items.map((item) => ({
              before: item.beforeUrl,
              after: item.afterUrl,
              title: item.title,
              location: item.location,
              category: item.category || undefined,
              damageDescription: item.damageDescription || undefined,
              repairDescription: item.repairDescription || undefined,
              completionTime: item.completionTime || undefined,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const filteredItems = activeFilter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="py-14 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Our Work</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Real Repairs. Real Results.</h3>
          <p className="text-muted-foreground text-lg">See the difference our professional drywall repairs make for Utah homeowners. Slide to reveal the transformation.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORY_FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeFilter === f.key
                  ? "bg-accent text-white shadow-md"
                  : "bg-muted/60 text-muted-foreground border border-border hover:border-accent/40 hover:text-accent"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={`${item.title}-${idx}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
            >
              <GalleryCard item={item} />
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="text-center text-muted-foreground py-12">No repairs found in this category yet.</p>
        )}

        <div className="mt-16 text-center">
          <Link href="/contact" className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg transition-all duration-200">
            Get Your Walls Fixed Today
          </Link>
        </div>
      </div>
    </section>
  );
}


function WhyChooseUsSection() {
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

function ProcessSection() {
  const steps = [
    { num: "01", title: "Request Estimate", desc: "Call, text, or fill out the form. We respond quickly and offer free quotes in person, by phone, or by photo." },
    { num: "02", title: "Send Photos or Schedule Review", desc: "Text us a photo for a fast estimate, or we'll visit your home for an on-site assessment." },
    { num: "03", title: "Professional Repair.", desc: "Expert drywall repair completed efficiently, often in a single visit with same-day completion." },
    { num: "04", title: "Enjoy Flawless Walls", desc: "Your walls look perfect. You can't see where the damage was. That's the Immaculate standard." },
  ];

  return (
    <section className="py-14 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">The Process</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">How It Works</motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">Simple, transparent, and efficient from the first contact to flawless walls.</motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-border to-transparent z-0" />
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-white border-2 border-accent/30 flex items-center justify-center font-display font-extrabold text-accent text-lg mb-5 shadow-md shadow-accent/10">
                {step.num}
              </div>
              <h3 className="font-bold text-primary mb-2 text-base">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={5} className="mt-14 text-center">
          <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-accent text-white shadow-lg shadow-accent/25 hover:shadow-xl hover:-translate-y-0.5 transition-all text-base">
            Start Step 1 — Get a Free Estimate <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

interface ReviewDisplayItem {
  text: string;
  author: string;
  location?: string;
  rating?: number;
  relativeTime?: string;
  photoUrl?: string;
}

const FALLBACK_REVIEWS: ReviewDisplayItem[] = [
  {
    text: "Ivan did an amazing job repairing our drywall. You can't even tell where the hole was. He was punctual, clean, and extremely professional. Same-day completion — incredible service.",
    author: "Sarah M.",
    location: "Lehi, UT",
  },
  {
    text: "Fast, clean, and professional. The texture matching was absolutely perfect on our knockdown ceilings. Highly recommend to anyone in Utah County.",
    author: "Mike R.",
    location: "Provo, UT",
  },
  {
    text: "Best drywall contractor I've ever hired. Transparent pricing, immaculate work. Completed the repair and painting all in one visit. Will call again for sure.",
    author: "Jennifer L.",
    location: "Salt Lake City, UT",
  },
  {
    text: "Had water damage on our ceiling after a leak. Ivan came out quickly, repaired everything perfectly, and the texture match was spot on. Couldn't be happier.",
    author: "David K.",
    location: "South Jordan, UT",
  },
  {
    text: "Super impressed. We had a large hole from a plumbing repair that three other contractors couldn't match the texture on. Immaculate Drywall nailed it first try.",
    author: "Amanda P.",
    location: "Draper, UT",
  },
  {
    text: "Very clean work — he covered everything and left the room spotless. The repair is completely invisible. Fair price, no surprises. Will refer all my neighbors.",
    author: "Tom W.",
    location: "American Fork, UT",
  },
];

function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewDisplayItem[]>(FALLBACK_REVIEWS);
  const [isGoogle, setIsGoogle] = useState(false);
  const [aggregateRating, setAggregateRating] = useState<number | null>(null);
  const [totalReviews, setTotalReviews] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reviews")
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        if (data?.source === "google" && data.reviews?.length > 0) {
          setReviews(
            data.reviews.map((r: { author: string; rating: number; text: string; relativeTime: string; photoUrl?: string }) => ({
              text: r.text,
              author: r.author,
              rating: r.rating,
              relativeTime: r.relativeTime,
              photoUrl: r.photoUrl,
            }))
          );
          setIsGoogle(true);
          setAggregateRating(data.rating);
          setTotalReviews(data.totalReviews);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const displayReviews = reviews.length < 6 && !isGoogle
    ? reviews
    : reviews.slice(0, 6);

  return (
    <section className="py-14 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Testimonials</motion.p>

          {isGoogle && aggregateRating !== null && totalReviews !== null ? (
            <>
              <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">
                What Utah Homeowners Say
              </motion.h2>
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="flex items-center justify-center gap-3 flex-wrap">
                <div className="flex items-center gap-1.5 bg-white rounded-full px-4 py-2 border border-border shadow-sm">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-label="Google">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <span className="font-bold text-primary text-lg">{aggregateRating.toFixed(1)}</span>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`w-3.5 h-3.5 ${s <= Math.round(aggregateRating) ? "fill-accent text-accent" : "fill-muted text-muted"}`} />
                    ))}
                  </div>
                  <span className="text-muted-foreground text-sm">{totalReviews} reviews</span>
                </div>
              </motion.div>
            </>
          ) : (
            <>
              <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">What Utah Homeowners Say</motion.h2>
              <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">Real reviews from homeowners across Utah County and Salt Lake County.</motion.p>
            </>
          )}
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[0,1,2].map((idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-border p-7 animate-pulse">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <div key={s} className="w-4 h-4 bg-muted rounded" />)}
                </div>
                <div className="space-y-2 mb-6">
                  <div className="h-3 bg-muted rounded w-full" />
                  <div className="h-3 bg-muted rounded w-5/6" />
                  <div className="h-3 bg-muted rounded w-4/6" />
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                  <div className="w-9 h-9 rounded-full bg-muted" />
                  <div className="space-y-1.5">
                    <div className="h-3 bg-muted rounded w-20" />
                    <div className="h-2 bg-muted rounded w-16" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayReviews.map((review, idx) => {
              const starRating = review.rating ?? 5;
              return (
                <motion.div
                  key={idx}
                  custom={idx}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`bg-white rounded-2xl border border-border p-7 hover:border-accent/30 hover:shadow-lg transition-all duration-300 flex flex-col${idx >= 3 ? " hidden md:flex" : ""}`}
                >
                  <div className="flex gap-1 mb-4">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`w-4 h-4 ${s <= starRating ? "fill-accent text-accent" : "fill-muted text-muted"}`} />
                    ))}
                  </div>
                  <p className="text-foreground/80 text-sm leading-relaxed mb-6 flex-grow">"{review.text}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                    {review.photoUrl ? (
                      <img src={review.photoUrl} alt={review.author} className="w-9 h-9 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                        <span className="text-accent font-bold text-sm">{review.author[0]}</span>
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-primary text-sm leading-none">{review.author}</p>
                      {review.relativeTime ? (
                        <p className="text-xs text-muted-foreground mt-0.5">{review.relativeTime}</p>
                      ) : review.location ? (
                        <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1"><MapPin className="w-3 h-3" />{review.location}</p>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={5} className="mt-12 text-center">
          <a
            href="https://search.google.com/local/writereview?placeid=ChIJY1lEhr2Qs6kRNJNdvzVF1wI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/90 hover:-translate-y-0.5 transition-all shadow-lg text-sm"
          >
            <Star className="w-4 h-4 fill-white" /> Leave Us a Google Review
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-14 md:py-24 bg-accent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] border-[60px] border-white/8 rounded-full translate-x-1/3 -translate-y-1/3 -z-0" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] border-[30px] border-white/8 rounded-full -translate-x-1/3 translate-y-1/3 -z-0" />

      <div className="max-w-4xl mx-auto px-5 text-center relative z-10">
        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-white/60 font-bold uppercase tracking-widest text-xs mb-4">Get Started Today</motion.p>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
          Ready to fix those walls?
        </motion.h2>
        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-xl text-white/80 mb-10 max-w-xl mx-auto leading-relaxed">
          Free estimates — in person, by phone, or by photo. Most jobs completed same-day.
        </motion.p>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent hover:bg-white/95 shadow-2xl hover:-translate-y-1 transition-all duration-300 text-base"
          >
            Get Free Estimate <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="sms:+17208852838"
            className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-all duration-300 text-base"
          >
            <MessageSquare className="w-4 h-4" /> Text Us a Photo
          </a>
          <a
            href="tel:+17208852838"
            className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-all duration-300 text-base"
          >
            <Phone className="w-4 h-4" /> Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="w-full">
      <SeoHead
        title="Drywall Repair Salt Lake City | Immaculate Drywall Repair"
        description="Professional drywall repair in Salt Lake City and surrounding areas. Hole repair, ceiling repair, water damage repair, and same-day drywall service."
      />
      <LocalBusinessSchema />
      <HeroSection />
      <TrustBar />
      <CommonProblemsSection />
      <GallerySection />
      <ProcessSection />
      <WhyChooseUsSection />
      <ReviewsSection />
      <CTASection />
    </div>
  );
}
