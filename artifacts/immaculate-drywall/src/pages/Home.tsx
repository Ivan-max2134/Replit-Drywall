import { motion } from "framer-motion";
import { Link } from "wouter";
import { Shield, Hammer, Sparkles, CircleDollarSign, SquareDashed, Droplets, Grid3X3, Maximize, CheckCircle2, Star, ArrowRight, Clock, Paintbrush, Wrench } from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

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
            <h1 className="font-display tracking-tight text-5xl md:text-6xl lg:text-7xl font-extrabold text-primary leading-[1.1] mb-6">
              IMMACULATE <br />
              <span className="text-accent">DRYWALL REPAIR</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Flawless Walls. Done Right. Professional drywall repair, texture matching, and interior painting across Utah County and Salt Lake County. Same-day service available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/contact" 
                className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold bg-accent text-accent-foreground shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/40 hover:-translate-y-0.5 transition-all duration-200 text-lg"
              >
                Get Free Estimate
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
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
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
    { icon: Clock, text: "Same-Day Service" },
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
          <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Our Services</h3>
          <p className="text-muted-foreground text-lg">We specialize in seamless drywall repair and texture matching so the repair becomes invisible. Our specialty is making your walls look like they were never damaged.</p>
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
          <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Before & After Results</h3>
          <p className="text-muted-foreground text-lg">See the difference our professional repairs make. Slide to reveal the transformation.</p>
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
             Start Your Transformation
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
    { title: "Seamless Results", desc: "Advanced sanding techniques and professional repair systems make patches blend invisibly with existing walls." },
    { title: "Honest Pricing", desc: "Transparent per-project quotes with no hidden fees. $150 minimum service call." }
  ];

  return (
    <section id="about" className="py-24 bg-muted/50 border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">About Us</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Why Choose Immaculate Drywall?</h3>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We aren't handymen who do drywall on the side. Immaculate Drywall Repair is a dedicated drywall specialist with 10 years of hands-on experience and a family tradition of craftsmanship. Our efficiency and extreme attention to detail set us apart.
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
              alt="Clean interior architecture" 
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
    { num: "01", title: "Request Estimate", desc: "Contact us for a free assessment — in person, by phone, or send us photos." },
    { num: "02", title: "On-Site Evaluation", desc: "We visit your home and carefully assess the damage to provide an accurate quote." },
    { num: "03", title: "Professional Repair", desc: "Expert drywall repair completed efficiently, often in a single visit." },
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
          <h3 className="font-display text-4xl md:text-5xl font-bold mb-6">What Our Customers Say</h3>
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
      </div>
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
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">Get your free, no-obligation estimate today. In-person, over the phone, or send us photos of the damage.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/contact" 
            className="inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold bg-white text-accent hover:bg-white/90 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-lg"
          >
            Request Estimate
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
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <GallerySection />
      <WhyChooseUsSection />
      <ProcessSection />
      <ReviewsSection />
      <CTASection />
    </div>
  );
}
