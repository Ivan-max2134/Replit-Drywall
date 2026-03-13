import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import {
  Shield, Sparkles, CircleDollarSign, CheckCircle2, Star,
  ArrowRight, Clock, Paintbrush, Wrench, MapPin, Phone,
  MessageSquare, Camera, Hammer, Droplets, Grid3X3,
  SquareDashed, Maximize, ChevronRight, Award, Users,
  Eye, FileText,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SeoHead } from "@/components/SeoHead";
import { LocalBusinessSchema, FaqSchema } from "@/components/LocalBusinessSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitContact } from "@/hooks/use-contact";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" } }),
} as unknown as Variants;

const faqData = [
  {
    question: "How much does drywall repair cost in Utah?",
    answer: "Our minimum service call is $100, and most jobs are priced per project based on the scope of work. We provide free estimates — in person, by phone, or by photo — so you know exactly what to expect before we start."
  },
  {
    question: "Can drywall repair be done the same day?",
    answer: "Yes — in many cases we complete the repair and paint touch-up in a single visit. Our efficient systems let us deliver same-day completion for most patch and repair jobs, reducing the need for repeat trips."
  },
  {
    question: "What areas do you serve in Utah?",
    answer: "We serve homeowners throughout Utah County and Salt Lake County, including Lehi, American Fork, Saratoga Springs, Eagle Mountain, Pleasant Grove, Orem, Provo, Draper, Sandy, South Jordan, Riverton, Herriman, Bluffdale, West Jordan, and Salt Lake City. If you don't see your city, give us a call — we likely cover your area."
  },
  {
    question: "How do you match existing wall texture?",
    answer: "We use professional-grade techniques and advanced tools to blend repairs with your existing texture — whether it's orange peel, knockdown, smooth, or another finish. Our goal is a result so seamless you can't find the repair."
  },
  {
    question: "Do you offer free estimates?",
    answer: "Yes — free, no-obligation estimates for all drywall repair projects. In person at your home, over the phone, or by sending us photos through our contact form."
  },
  {
    question: "Are you licensed and insured?",
    answer: "Yes. Immaculate Drywall Repair LLC is fully licensed and insured. Your home is protected throughout the entire repair process."
  },
  {
    question: "What types of damage do you repair?",
    answer: "We handle holes and dents, water damage, cracks, sagging ceilings, nail pops, damaged corners, and texture mismatches. Our services include demolition, insulation replacement, drywall hanging, taping, finishing, texture matching, and interior painting."
  },
  {
    question: "Can you repair the drywall and paint it in the same visit?",
    answer: "Yes — that's one of our specialties. We often complete the full cycle in one visit: patch, tape, sand, texture match, and paint. This saves you time compared to contractors who require multiple return trips."
  }
];

function HeroSection() {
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
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-8 border border-accent/20 tracking-wide">
              <Shield className="w-4 h-4" /> Licensed & Insured · Utah's Drywall Specialists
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

            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-4 pt-6 border-t border-border/60">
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
                before={`${import.meta.env.BASE_URL}images/hero-before.png`}
                after={`${import.meta.env.BASE_URL}images/hero-after.png`}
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
              before={`${import.meta.env.BASE_URL}images/hero-before.png`}
              after={`${import.meta.env.BASE_URL}images/hero-after.png`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: Wrench, text: "Professional Drywall Repair" },
    { icon: Sparkles, text: "Clean Job Sites" },
    { icon: CircleDollarSign, text: "Honest Pricing" },
    { icon: Clock, text: "Same-Day Availability" },
    { icon: Grid3X3, text: "Texture Matching Specialists" },
  ];

  return (
    <div className="bg-primary py-8 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(135deg,_#ffffff_25%,_transparent_25%,_transparent_50%,_#ffffff_50%,_#ffffff_75%,_transparent_75%,_transparent)] bg-[length:4px_4px]" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-5">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="flex items-center gap-3 text-white"
            >
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4 text-accent" />
              </div>
              <span className="font-semibold text-sm whitespace-nowrap">{item.text}</span>
              {idx < items.length - 1 && (
                <span className="hidden md:block text-white/20 ml-2">·</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommonProblemsSection() {
  const problems = [
    { icon: SquareDashed, title: "Holes in Walls", desc: "From doorknob dings to large punch-throughs — any size, perfectly patched." },
    { icon: Droplets, title: "Ceiling Water Damage", desc: "Water stains, soft spots, and sagging from leaks restored to like-new." },
    { icon: Wrench, title: "Stress & Settling Cracks", desc: "Cracks from foundation settling, temperature changes, or normal wear." },
    { icon: Hammer, title: "Nail Pops", desc: "Popped nail heads and fasteners repaired and refinished flush." },
    { icon: Eye, title: "Bad Previous Patches", desc: "Failed DIY patches or rough contractor work redone correctly." },
    { icon: Grid3X3, title: "Texture Mismatch", desc: "Repairs that don't match surrounding texture — blended invisibly." },
    { icon: Maximize, title: "Dents & Gouges", desc: "Surface damage from furniture, moving, or everyday life." },
    { icon: Paintbrush, title: "Paint Touch-Up After Repair", desc: "Color-matched paint blended so the repair disappears completely." },
  ];

  return (
    <section className="py-24 bg-muted/30">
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
              className="bg-white rounded-2xl border border-border p-6 hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <p.icon className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-primary mb-2 text-base">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={5} className="mt-12 text-center">
          <Link href="/contact" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors text-base">
            Not sure if we can fix yours? Send us a photo <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Drywall Hole Repair",
      desc: "From small nail holes to large sections of damage — every repair patched, finished, and painted seamlessly.",
      icon: SquareDashed,
    },
    {
      title: "Ceiling Repair",
      desc: "Sagging, cracked, or water-stained ceilings restored to perfect condition with matching texture and paint.",
      icon: Maximize,
    },
    {
      title: "Water Damage Repair",
      desc: "Damaged material safely removed, insulation replaced, and walls rebuilt to look and feel brand new.",
      icon: Droplets,
    },
    {
      title: "Texture Matching",
      desc: "Expert texture matching in orange peel, knockdown, smooth, and custom finishes — invisibly blended.",
      icon: Grid3X3,
    },
    {
      title: "Interior Painting",
      desc: "Color-matched paint applied to repair areas so the finish blends perfectly with the rest of your wall.",
      icon: Paintbrush,
    },
    {
      title: "Drywall Patch Repair",
      desc: "Professional patching, taping, and finishing for all patch repairs, including demolition and full replacement.",
      icon: Wrench,
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Our Services</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">Drywall Repair Services in Utah County</motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">Dedicated drywall specialists — not handymen. We make repairs that are completely invisible.</motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-muted/30 rounded-2xl border border-border p-8 hover:bg-white hover:border-accent/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent transition-all duration-300">
                <svc.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display font-bold text-xl text-primary mb-3">{svc.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6 flex-grow text-sm">{svc.desc}</p>
              <Link href="/contact" className="inline-flex items-center text-accent font-semibold hover:gap-3 gap-2 transition-all text-sm">
                Get Estimate <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={4} className="mt-12 text-center">
          <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-primary text-white shadow-lg hover:bg-primary/90 hover:-translate-y-0.5 transition-all duration-200 text-base">
            Send Photos for a Fast Estimate <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function GallerySection() {
  const items = [
    {
      before: `${import.meta.env.BASE_URL}images/gallery-1-before.png`,
      after: `${import.meta.env.BASE_URL}images/gallery-1-after.png`,
      label: "Ceiling Water Damage",
      location: "Lehi, UT",
    },
    {
      before: `${import.meta.env.BASE_URL}images/gallery-2-before.png`,
      after: `${import.meta.env.BASE_URL}images/gallery-2-after.png`,
      label: "Stress Crack Repair",
      location: "Draper, UT",
    },
    {
      before: `${import.meta.env.BASE_URL}images/gallery-3-before.png`,
      after: `${import.meta.env.BASE_URL}images/gallery-3-after.png`,
      label: "Texture Matching",
      location: "South Jordan, UT",
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_30%_20%,_#ffffff_0%,_transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Before & After</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-5">Real Repairs. Real Results.</motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-white/60 text-lg">Slide to reveal the transformation on actual Utah homeowner repairs.</motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 mb-4">
                <BeforeAfterSlider before={item.before} after={item.after} aspectRatio="4/3" />
              </div>
              <div className="flex items-center justify-between px-1">
                <h3 className="font-bold text-white text-base">{item.label}</h3>
                <span className="text-xs text-white/40 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {item.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={4} className="mt-14 text-center">
          <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-primary hover:bg-white/90 shadow-xl hover:-translate-y-0.5 transition-all duration-200 text-base">
            Get Your Walls Fixed Today <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

const quickQuoteSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(7, "Phone number is required"),
  email: z.string().email("Valid email is required"),
  description: z.string().min(10, "Please describe the damage"),
});

type QuickQuoteInput = z.infer<typeof quickQuoteSchema>;

function QuickQuoteSection() {
  const { mutate, isPending, isSuccess } = useSubmitContact();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuickQuoteInput>({
    resolver: zodResolver(quickQuoteSchema),
  });

  function onSubmit(data: QuickQuoteInput) {
    mutate(data, { onSuccess: () => reset() });
  }

  return (
    <section className="py-24 bg-muted/30 relative">
      <div className="absolute right-0 top-0 h-full w-1/2 bg-accent/3 -z-10 hidden lg:block" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Fast Quote</motion.p>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">Get a Fast Drywall Repair Quote</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg leading-relaxed mb-8">
              Tell us about your project and we'll get back to you quickly. For the fastest quote, text us a photo of the damage directly.
            </motion.p>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} className="space-y-5">
              {[
                { icon: Camera, title: "Text Us a Photo", desc: "Fastest option — text a photo to (720) 885-2838 and get an estimate quickly.", link: "sms:+17208852838", linkLabel: "Text Now" },
                { icon: Phone, title: "Call for an Estimate", desc: "Speak directly with Ivan for an immediate quote on your repair.", link: "tel:+17208852838", linkLabel: "Call (720) 885-2838" },
                { icon: FileText, title: "Fill Out the Form", desc: "Submit your info below and we'll reach out within a few hours.", link: null, linkLabel: null },
              ].map(({ icon: Icon, title, desc, link, linkLabel }, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-primary text-sm mb-0.5">{title}</p>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                    {link && (
                      <a href={link} className="inline-flex items-center gap-1 text-accent font-semibold text-sm mt-1 hover:text-primary transition-colors">
                        {linkLabel} <ChevronRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
            {isSuccess ? (
              <div className="bg-white rounded-2xl border border-border shadow-xl p-10 text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-display font-bold text-xl text-primary mb-2">Request Received</h3>
                <p className="text-muted-foreground text-sm">We'll be in touch within a few hours. For the fastest response, text us a photo at <a href="sms:+17208852838" className="text-accent font-semibold">(720) 885-2838</a>.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl border border-border shadow-xl p-8 space-y-5">
                <div>
                  <label htmlFor="qq-name" className="block text-sm font-semibold text-primary mb-1.5">Your Name *</label>
                  <input
                    id="qq-name"
                    {...register("name")}
                    placeholder="John Smith"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="qq-phone" className="block text-sm font-semibold text-primary mb-1.5">Phone *</label>
                    <input
                      id="qq-phone"
                      {...register("phone")}
                      placeholder="(801) 555-0100"
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="qq-email" className="block text-sm font-semibold text-primary mb-1.5">Email *</label>
                    <input
                      id="qq-email"
                      {...register("email")}
                      placeholder="you@email.com"
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="qq-description" className="block text-sm font-semibold text-primary mb-1.5">Describe the Damage *</label>
                  <textarea
                    id="qq-description"
                    {...register("description")}
                    placeholder="E.g. 6-inch hole in living room wall, ceiling water stain from old leak, texture mismatch after renovation..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all resize-none"
                  />
                  {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                </div>
                <div className="bg-accent/5 rounded-xl px-4 py-3 flex items-start gap-2.5 border border-accent/10">
                  <Camera className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-primary">Pro tip:</span> After submitting, text us a photo at{" "}
                    <a href="sms:+17208852838" className="text-accent font-semibold">(720) 885-2838</a> for the fastest estimate.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full py-4 px-6 bg-accent text-white font-bold rounded-xl shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/35 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed text-base"
                >
                  {isPending ? "Sending..." : "Request My Free Estimate →"}
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  We respond to most inquiries within a few hours.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  const reasons = [
    {
      icon: Award,
      title: "Precision Craftsmanship",
      desc: "Three generations of drywall expertise. Every repair is finished to a standard that makes the damage disappear — not just covered up."
    },
    {
      icon: Sparkles,
      title: "Clean Work",
      desc: "We use dustless sanders and tent off work areas to protect your home. You won't be cleaning up after us."
    },
    {
      icon: Users,
      title: "Honest Communication",
      desc: "Transparent per-project quotes with no hidden fees. You'll know the full price before we start — always."
    },
    {
      icon: CheckCircle2,
      title: "Professional Results",
      desc: "We aren't handymen who do drywall on the side. Drywall is our specialty — and it shows in every repair we deliver."
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Why Choose Us</motion.p>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">Why Homeowners Choose Immaculate Drywall Repair</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Ivan Johnson started Immaculate Drywall Repair to bring a higher standard of craftsmanship to Utah homeowners. With 10+ years of experience and a family trade passed through three generations, we treat your home with the care and attention it deserves.
            </motion.p>
            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((r, idx) => (
                <motion.div
                  key={idx}
                  custom={idx}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    <r.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1 text-base">{r.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={5} className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl font-bold bg-accent text-white shadow-lg shadow-accent/25 hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm">
                Get Free Estimate
              </Link>
              <Link href="/about" className="inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl font-bold border-2 border-border text-primary hover:border-accent hover:text-accent transition-all text-sm">
                Our Full Story <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="relative">
            <div className="absolute inset-4 bg-accent/8 rounded-3xl blur-2xl -z-10" />
            <img
              src="https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=1400"
              alt="Professional drywall repair craftsman finishing a wall in a Utah home"
              className="w-full rounded-2xl shadow-2xl object-cover aspect-[4/5]"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl border border-border p-5 hidden md:flex items-center gap-4">
              <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center shrink-0">
                <span className="font-display font-extrabold text-white text-lg">10+</span>
              </div>
              <div>
                <p className="font-bold text-primary text-sm leading-none">Years of</p>
                <p className="text-xs text-muted-foreground mt-0.5">Expert Experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    { num: "01", title: "Request Estimate", desc: "Call, text, or fill out the form. We respond quickly and offer free quotes in person, by phone, or by photo." },
    { num: "02", title: "Send Photos or Schedule Review", desc: "Text us a photo for a fast estimate, or we'll visit your home for an on-site assessment." },
    { num: "03", title: "We Repair & Match Texture / Paint", desc: "Expert repair completed efficiently — often in a single visit — with seamless texture and paint matching." },
    { num: "04", title: "Enjoy Flawless Walls", desc: "Your walls look perfect. You can't see where the damage was. That's the Immaculate standard." },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">The Process</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">How It Works</motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">Simple, transparent, and efficient from the first contact to flawless walls.</motion.p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 relative">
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

function PricingSection() {
  const ranges = [
    { label: "Small Hole Repair", range: "Starting at $150+", note: "Nail holes, minor dents, small patches", icon: SquareDashed },
    { label: "Medium Patch Repair", range: "Varies by scope", note: "Larger patches, multiple areas, finishing included", icon: Wrench },
    { label: "Ceiling Repair", range: "Custom quote", note: "Water damage, cracks, sagging — priced per project", icon: Maximize },
    { label: "Texture Match & Paint", range: "Based on scope", note: "Blending repair into surrounding finish", icon: Grid3X3 },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-14">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Pricing Guide</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Typical Drywall Repair Pricing</motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg max-w-2xl mx-auto">We believe in transparency. Here's a general guide to help set expectations — every project is unique, and your actual quote will be based on the specific scope of work.</motion.p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-10">
          {ranges.map((r, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex items-start gap-5 bg-muted/30 rounded-2xl border border-border p-6 hover:border-accent/30 hover:bg-white hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <r.icon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-bold text-primary text-base mb-0.5">{r.label}</h3>
                <p className="text-accent font-bold text-lg mb-1">{r.range}</p>
                <p className="text-xs text-muted-foreground">{r.note}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={5} className="bg-primary rounded-2xl p-8 text-center">
          <p className="text-white/80 text-base mb-4 max-w-xl mx-auto">Every project is different. The best way to get an accurate price is a free estimate — in person, by phone, or by photo.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl font-bold bg-accent text-white hover:-translate-y-0.5 transition-all text-sm">
              Get My Free Estimate
            </Link>
            <a href="sms:+17208852838" className="inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl font-bold border-2 border-white/20 text-white hover:bg-white/10 transition-all text-sm">
              <MessageSquare className="w-4 h-4" /> Text a Photo First
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const reviews = [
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

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Testimonials</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">What Utah Homeowners Say</motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">Real reviews from homeowners across Utah County and Salt Lake County.</motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-border p-7 hover:border-accent/30 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-accent text-accent" />)}
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed mb-6 flex-grow">"{review.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <span className="text-accent font-bold text-sm">{review.author[0]}</span>
                </div>
                <div>
                  <p className="font-bold text-primary text-sm leading-none">{review.author}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1"><MapPin className="w-3 h-3" />{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={5} className="mt-12 text-center">
          <a
            href="https://www.google.com/search?q=Immaculate+Drywall+Repair+Lehi+Utah+reviews"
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

function AreasWeServeSection() {
  const cities = [
    { name: "Lehi", badge: "Home Base" },
    { name: "American Fork" },
    { name: "Saratoga Springs" },
    { name: "Eagle Mountain" },
    { name: "Pleasant Grove" },
    { name: "Orem" },
    { name: "Provo" },
    { name: "Draper" },
    { name: "Bluffdale" },
    { name: "Riverton" },
    { name: "South Jordan" },
    { name: "Herriman" },
    { name: "West Jordan" },
    { name: "Sandy" },
    { name: "Salt Lake City" },
  ];

  return (
    <section id="service-areas" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Service Areas</motion.p>
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">Proudly Serving Homeowners Across Utah County & Salt Lake County</motion.h2>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg leading-relaxed mb-8">
              Based in Lehi, we're centrally located to serve homeowners throughout the valley quickly. If you don't see your city below, give us a call — we likely cover your area.
            </motion.p>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl font-bold bg-accent text-white shadow-lg shadow-accent/25 hover:-translate-y-0.5 transition-all text-sm">
                Request an Estimate
              </Link>
              <a href="tel:+17208852838" className="inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl font-bold border-2 border-border text-primary hover:border-accent hover:text-accent transition-all text-sm">
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </motion.div>
          </div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
            <div className="flex flex-wrap gap-3">
              {cities.map((city, idx) => (
                <motion.div
                  key={idx}
                  custom={idx}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all ${city.badge ? "bg-accent text-white border-accent" : "bg-muted/50 text-primary border-border hover:border-accent hover:text-accent"}`}>
                    <MapPin className="w-3.5 h-3.5" /> {city.name}
                    {city.badge && <span className="text-[10px] font-bold bg-white/20 rounded-full px-1.5 py-0.5 ml-0.5">{city.badge}</span>}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-14">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">FAQ</motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-5">Common Questions</motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">Everything homeowners want to know before booking a drywall repair.</motion.p>
        </div>

        <Accordion type="single" collapsible className="space-y-2.5">
          {faqData.map((faq, idx) => (
            <AccordionItem
              key={idx}
              value={`faq-${idx}`}
              className="bg-white border border-border rounded-xl px-6 overflow-hidden hover:border-accent/30 transition-colors"
            >
              <AccordionTrigger className="text-base font-semibold text-primary hover:no-underline py-5 text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-sm pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} className="mt-10 text-center">
          <p className="text-muted-foreground text-sm mb-4">Still have questions? We're happy to help.</p>
          <a href="tel:+17208852838" className="inline-flex items-center gap-2 text-accent font-bold hover:text-primary transition-colors">
            <Phone className="w-4 h-4" /> Call (720) 885-2838
          </a>
        </motion.div>
      </div>
      <FaqSchema faqs={faqData} />
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-accent relative overflow-hidden">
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
        title="Drywall Repair Near Me | Lehi, Utah County & Salt Lake County | Immaculate Drywall Repair"
        description="Expert drywall repair in Lehi, Utah County & Salt Lake County. Hole repair, ceiling repair, texture matching, interior painting. Same-day service available. Licensed & insured. Free estimates — call or text (720) 885-2838."
      />
      <LocalBusinessSchema />
      <HeroSection />
      <TrustBar />
      <CommonProblemsSection />
      <ServicesSection />
      <GallerySection />
      <QuickQuoteSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <PricingSection />
      <ReviewsSection />
      <AreasWeServeSection />
      <FAQSection />
      <CTASection />
    </div>
  );
}
