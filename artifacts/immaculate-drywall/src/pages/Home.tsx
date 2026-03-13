import { motion } from "framer-motion";
import { Link } from "wouter";
import { Shield, Hammer, Sparkles, CircleDollarSign, SquareDashed, Droplets, Grid3X3, Maximize, CheckCircle2, Star, ArrowRight, Clock, Paintbrush, Wrench, MapPin, ExternalLink, Phone } from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SeoHead } from "@/components/SeoHead";
import { LocalBusinessSchema, FaqSchema } from "@/components/LocalBusinessSchema";

const faqData = [
  {
    question: "How much does drywall repair cost in Utah?",
    answer: "Our minimum service call is $150, and most jobs are priced per project based on the scope of the repair. We provide free estimates — in person, by phone, or by photo — so you know exactly what to expect before we start. Time & materials pricing is also available on request for certain projects."
  },
  {
    question: "Can drywall repair be done the same day?",
    answer: "Yes — in many cases, we can complete the drywall repair and paint touch-up in the same visit. Our efficient repair systems and advanced techniques allow us to deliver same-day completion for most common patch and repair jobs, reducing the need for repeat visits."
  },
  {
    question: "What areas do you serve in Utah?",
    answer: "We serve homeowners throughout Utah County and Salt Lake County, including Lehi, American Fork, Saratoga Springs, Eagle Mountain, Pleasant Grove, Orem, Provo, Draper, Sandy, South Jordan, Riverton, West Jordan, and Salt Lake City. If you don't see your city listed, give us a call — we likely cover your area."
  },
  {
    question: "How do you match existing wall texture?",
    answer: "We use advanced sanding techniques and professional-grade repair systems to match your existing texture — whether it's orange peel, knockdown, smooth, or another finish. Our goal is to make the repair blend so seamlessly that it becomes completely invisible."
  },
  {
    question: "Do you offer free estimates for drywall repair?",
    answer: "Absolutely. We provide free, no-obligation estimates for all drywall repair projects. You can get an estimate in person at your home, over the phone, or by sending us photos of the damage through our contact form."
  },
  {
    question: "Are you licensed and insured in Utah?",
    answer: "Yes. Immaculate Drywall Repair LLC is fully licensed and insured. Your home is protected throughout the entire repair process, and we carry full liability coverage for your peace of mind."
  },
  {
    question: "What types of drywall damage do you repair?",
    answer: "We handle all types of drywall damage including holes and dents, water damage, cracks, sagging ceilings, nail pops, and damaged corners. Our services include demolition, insulation replacement, drywall hanging, taping and finishing, texture matching, trim repair, and interior painting to blend the repair."
  },
  {
    question: "Can you repair the drywall and paint it in the same visit?",
    answer: "Yes — that's one of our specialties. We often complete the full repair cycle in a single visit: patch, tape, sand, texture match, and paint. This saves you time and gets your walls looking perfect faster than most contractors who require multiple return trips."
  }
];

function HeroSection() {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[100px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-6 border border-accent/20">
              <Sparkles className="w-4 h-4" /> Utah's Drywall Repair Specialists
            </div>
            <h1 className="font-display tracking-tight text-5xl md:text-6xl lg:text-7xl font-extrabold text-primary leading-[1.1] mb-4">
              IMMACULATE <br />
              <span className="text-accent">DRYWALL REPAIR</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground font-medium mb-4">
              Drywall Repair in Lehi, Utah County & Salt Lake County
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Flawless Walls. Done Right. Professional drywall repair, texture matching, and interior painting. Same-day repair and paint completion available for most projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/contact" 
                className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold bg-accent text-accent-foreground shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/40 hover:-translate-y-0.5 transition-all duration-200 text-lg"
              >
                Get a Fast Quote Today
              </Link>
              <a 
                href="tel:+17208852838" 
                className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold bg-white border-2 border-border text-primary hover:border-primary hover:bg-muted/50 transition-all duration-200 text-lg"
              >
                Call (720) 885-2838
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-sm font-medium text-muted-foreground">
              <div className="flex -space-x-2">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt={`Utah homeowner review avatar ${i}`} />
                  </div>
                ))}
              </div>
              <p>Trusted by Utah homeowners</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full relative"
          >
            <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-2xl transform translate-y-4 translate-x-4"></div>
            <BeforeAfterSlider 
              before={`${import.meta.env.BASE_URL}images/hero-before.png`}
              after={`${import.meta.env.BASE_URL}images/hero-after.png`}
            />
          </motion.div>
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
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://pixabay.com/get/g16deca935c88f25624305b36b85f2abc671e0cfa6720db3d6e9e2a1b0902478d79499b93eb4f8667a971289504108ab2616f73f118fe1708dbcf7ea8d51647af_1280.jpg')] bg-cover"></div>
      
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

function ServicesSection() {
  const services = [
    {
      title: "Drywall Repair",
      desc: "From small nail holes to large damaged sections, we repair all drywall damage seamlessly. Same-day repair and paint completion available.",
      icon: SquareDashed
    },
    {
      title: "Water Damage Repair",
      desc: "We assess and repair water-damaged drywall, removing compromised materials, replacing insulation, and restoring your walls.",
      icon: Droplets
    },
    {
      title: "Texture Matching",
      desc: "Expert texture matching using advanced techniques to blend repairs invisibly with your existing walls. Orange peel, knockdown, or smooth finish.",
      icon: Grid3X3
    },
    {
      title: "Ceiling Repair",
      desc: "Sagging, cracked, or water-stained ceilings restored to perfect condition. Includes taping, finishing, and texture matching.",
      icon: Maximize
    },
    {
      title: "Interior Painting",
      desc: "We paint repaired areas to blend seamlessly with the rest of your wall, so the repair becomes completely invisible.",
      icon: Paintbrush
    },
    {
      title: "Drywall Hanging & Finishing",
      desc: "Professional drywall hanging, taping, and finishing for repair projects. Includes demolition and insulation replacement when needed.",
      icon: Wrench
    },
    {
      title: "Trim Repair",
      desc: "Damaged baseboards, crown molding, or door trim repaired or replaced to complement your drywall repair.",
      icon: Hammer
    },
    {
      title: "Drywall Demolition",
      desc: "When repairs require removing damaged sections, we handle safe demolition and proper disposal of old drywall materials.",
      icon: Maximize
    }
  ];

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">What We Do</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Drywall Repair Services in Utah County</h3>
          <p className="text-muted-foreground text-lg">We specialize in seamless drywall repair and texture matching throughout Utah County and Salt Lake County. Our specialty is making your walls look like they were never damaged.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <svc.icon className="w-7 h-7" />
              </div>
              <h4 className="font-display font-bold text-xl text-primary mb-3">{svc.title}</h4>
              <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">{svc.desc}</p>
              <Link href="/contact" className="inline-flex items-center text-accent font-semibold hover:text-primary transition-colors">
                Get Estimate <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/contact" className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold bg-accent text-accent-foreground shadow-lg shadow-accent/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 text-lg">
            Send Photos for a Quick Estimate <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const galleryItems = [
    {
      before: `${import.meta.env.BASE_URL}images/gallery-1-before.png`,
      after: `${import.meta.env.BASE_URL}images/gallery-1-after.png`,
      title: "Ceiling Water Damage Repair"
    },
    {
      before: `${import.meta.env.BASE_URL}images/gallery-2-before.png`,
      after: `${import.meta.env.BASE_URL}images/gallery-2-after.png`,
      title: "Structural Crack Repair"
    },
    {
      before: `${import.meta.env.BASE_URL}images/gallery-3-before.png`,
      after: `${import.meta.env.BASE_URL}images/gallery-3-after.png`,
      title: "Expert Texture Matching"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Our Work</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Before & After Drywall Repair Results</h3>
          <p className="text-muted-foreground text-lg">See the difference our professional drywall repairs make for Utah homeowners. Slide to reveal the transformation.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {galleryItems.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="flex flex-col gap-4"
            >
              <BeforeAfterSlider before={item.before} after={item.after} aspectRatio="4/3" />
              <h4 className="font-display font-bold text-lg text-center text-primary">{item.title}</h4>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <Link href="/contact" className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg transition-all duration-200">
             Get Your Wall or Ceiling Fixed Fast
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
    { title: "Honest Pricing", desc: "Transparent per-project quotes with no hidden fees. $150 minimum service call." }
  ];

  return (
    <section id="about" className="py-24 bg-muted/50 border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Your Local Utah Drywall Specialist</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Why Choose Immaculate Drywall?</h3>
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
    { num: "01", title: "Request Estimate", desc: "Contact us for a free assessment — in person, by phone, or send us photos of the damage." },
    { num: "02", title: "On-Site Evaluation", desc: "We visit your home and carefully assess the damage to provide an accurate quote." },
    { num: "03", title: "Professional Repair", desc: "Expert drywall repair completed efficiently, often in a single visit with same-day completion." },
    { num: "04", title: "Perfect Finish", desc: "Texture matched, painted, and blended so the repair is completely invisible." }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">How It Works</h3>
          <p className="text-muted-foreground text-lg">A simple, transparent process to get your walls looking perfect again.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-8 left-12 right-12 h-0.5 bg-border z-0"></div>
          
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-background border-4 border-accent text-primary flex items-center justify-center font-display font-bold text-xl mb-6 shadow-md">
                {step.num}
              </div>
              <h4 className="font-bold text-xl text-primary mb-3">{step.title}</h4>
              <p className="text-muted-foreground text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const reviews = [
    {
      text: "Ivan did an amazing job repairing our drywall. You can't even tell where the hole was. He was punctual, clean, and extremely professional. Same-day completion!",
      author: "Sarah M.",
      location: "Lehi, UT"
    },
    {
      text: "Fast, clean, and professional. The texture matching was absolutely perfect on our knockdown ceilings. Highly recommend their services to anyone in Utah County.",
      author: "Mike R.",
      location: "Provo, UT"
    },
    {
      text: "Best drywall contractor I've ever hired. Transparent pricing and impeccable work. Completed the repair and painting all in one visit. Will definitely call again.",
      author: "Jennifer L.",
      location: "Salt Lake City, UT"
    }
  ];

  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://pixabay.com/get/g3fdee96f2f305febe71985fcf04b06af131394337ec63daac38652ca50cf9f27785096cf2e10c1a3d1a21e16bb7d867c22a15745a3d45a7d24aadc98320f4c30_1280.jpg')] bg-cover"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Testimonials</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold mb-4">What Our Customers Say</h3>
          <p className="text-white/70 text-lg">Serving homeowners across Utah County and Salt Lake County</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl"
            >
              <div className="flex gap-1 mb-6 text-accent">
                {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-white/90 text-lg leading-relaxed mb-8 italic">"{review.text}"</p>
              <div>
                <p className="font-bold text-white">{review.author}</p>
                <p className="text-sm text-white/50">{review.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="https://www.google.com/search?q=Immaculate+Drywall+Repair+Lehi+Utah+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 transition-colors shadow-lg"
          >
            <Star className="w-5 h-5 fill-current" /> Leave a Google Review <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://www.google.com/search?q=Immaculate+Drywall+Repair+Lehi+Utah+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white font-medium transition-colors"
          >
            See All Reviews <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-white/50">
          <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-accent" /> Licensed & Insured</span>
          <span className="text-white/20">·</span>
          <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-accent" /> 10+ Years Experience</span>
          <span className="text-white/20">·</span>
          <span className="flex items-center gap-2"><Hammer className="w-4 h-4 text-accent" /> 3rd Generation Family Trade</span>
        </div>
      </div>
    </section>
  );
}

function AreasWeServeSection() {
  const utahCountyCities = [
    { name: "Lehi", label: "Home Base" },
    { name: "American Fork", label: "Utah County" },
    { name: "Saratoga Springs", label: "Utah County" },
    { name: "Eagle Mountain", label: "Utah County" },
    { name: "Pleasant Grove", label: "Utah County" },
    { name: "Orem", label: "Utah County" },
    { name: "Provo", label: "Utah County" },
  ];

  const slCountyCities = [
    { name: "Draper", label: "Salt Lake County" },
    { name: "Sandy", label: "Salt Lake County" },
    { name: "South Jordan", label: "Salt Lake County" },
    { name: "Riverton", label: "Salt Lake County" },
    { name: "West Jordan", label: "Salt Lake County" },
    { name: "Salt Lake City", label: "Salt Lake County" },
  ];

  const allCities = [...utahCountyCities, ...slCountyCities];

  return (
    <section id="service-areas" className="py-24 bg-muted/30 border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Service Areas</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Areas We Serve in Utah</h3>
          <p className="text-muted-foreground text-lg">We provide professional drywall repair and texture matching throughout the greater Salt Lake and Utah Valley areas. Based in Lehi, we're never far from your door.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {allCities.map((city, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03 }}
              className={`bg-card p-5 rounded-xl border shadow-sm text-center group hover:shadow-md hover:-translate-y-0.5 transition-all ${city.label === "Home Base" ? "border-accent/50 bg-accent/5" : "border-border"}`}
            >
              <MapPin className={`w-5 h-5 mx-auto mb-2 ${city.label === "Home Base" ? "text-accent" : "text-muted-foreground"}`} />
              <p className="font-bold text-primary text-sm">{city.name}</p>
              <p className="text-xs text-muted-foreground mt-1">{city.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-6">Don't see your city listed? Give us a call — we likely serve your area.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold bg-accent text-accent-foreground shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-lg"
            >
              Request a Fast Quote
            </Link>
            <a
              href="tel:+17208852838"
              className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all text-lg"
            >
              <Phone className="w-5 h-5 mr-2" /> Call Now for Drywall Repair
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Common Questions</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Drywall Repair FAQ</h3>
          <p className="text-muted-foreground text-lg">Answers to common questions about our drywall repair services in Utah County and Salt Lake County.</p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqData.map((faq, idx) => (
            <AccordionItem key={idx} value={`faq-${idx}`} className="bg-card border border-border rounded-xl px-6 overflow-hidden">
              <AccordionTrigger className="text-base font-semibold text-primary hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Have another question about drywall repair?</p>
          <a
            href="tel:+17208852838"
            className="inline-flex items-center gap-2 text-accent font-bold text-lg hover:text-primary transition-colors"
          >
            <Phone className="w-5 h-5" /> Call (720) 885-2838
          </a>
        </div>
      </div>
      <FaqSchema faqs={faqData} />
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-accent relative overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] border-[40px] border-white/10 rounded-full"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-[400px] h-[400px] border-[20px] border-white/10 rounded-full"></div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Ready to fix those walls?</h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">Get your free, no-obligation estimate today. In-person, over the phone, or send us photos of the damage for a fast quote.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/contact" 
            className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold bg-white text-accent hover:bg-white/90 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-lg"
          >
            Get a Fast Quote Today
          </Link>
          <a 
            href="tel:+17208852838" 
            className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold border-2 border-white text-white hover:bg-white/10 transition-all duration-300 text-lg"
          >
            Call (720) 885-2838
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="w-full">
      <SeoHead
        title="Drywall Repair Near Me | Lehi, Utah County & Salt Lake County | Immaculate Drywall Repair"
        description="Professional drywall repair in Lehi, Utah County & Salt Lake County. Same-day service, texture matching, ceiling repair, and interior painting. Licensed & insured. Call (720) 885-2838 for a free estimate."
      />
      <LocalBusinessSchema />
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <GallerySection />
      <WhyChooseUsSection />
      <ProcessSection />
      <ReviewsSection />
      <AreasWeServeSection />
      <FAQSection />
      <CTASection />
    </div>
  );
}
