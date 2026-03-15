import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  Shield, ArrowRight, Clock, MapPin,
  MessageSquare, Award, CheckCircle2, Star,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

export function HeroSection() {
  const base = import.meta.env.BASE_URL;
  const staticBefore = `${base}images/hero-before.webp`;
  const staticAfter = `${base}images/hero-after.webp`;
  const [heroBefore, setHeroBefore] = useState(staticBefore);
  const [heroAfter, setHeroAfter] = useState(staticAfter);
  const [useStaticImages, setUseStaticImages] = useState(true);

  useEffect(() => {
    const doFetch = () => {
      fetch("/api/gallery?hero=true")
        .then((r) => r.ok ? r.json() : null)
        .then((data) => {
          const item = data?.items?.[0];
          if (item?.beforeUrl && item?.afterUrl) {
            setHeroBefore(item.beforeUrl);
            setHeroAfter(item.afterUrl);
            setUseStaticImages(false);
          }
        })
        .catch(() => {});
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(doFetch);
      return () => window.cancelIdleCallback(id);
    }
    const tid = setTimeout(doFetch, 2000);
    return () => clearTimeout(tid);
  }, []);

  const afterSrcSet = useStaticImages
    ? `${base}images/hero-after-480.webp 480w, ${base}images/hero-after.webp 950w`
    : undefined;
  const beforeSrcSet = useStaticImages
    ? `${base}images/hero-before-480.webp 480w, ${base}images/hero-before.webp 660w`
    : undefined;
  const heroSizes = "(max-width: 640px) 480px, 800px";

  return (
    <section className="relative min-h-[90vh] flex items-center pt-10 pb-20 md:pt-16 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] bg-accent/6 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-primary/5 rounded-full blur-[80px] -translate-x-1/3 translate-y-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="min-w-0">
            <div
              className="hero-item inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-accent/5 text-accent font-semibold text-xs sm:text-sm mb-8 border border-accent/20 tracking-wide sm:whitespace-nowrap"
              style={{ "--hero-delay": "0s" } as React.CSSProperties}
            >
              <Shield className="w-4 h-4 shrink-0" /> <span>Licensed & Insured · Utah's Drywall Specialists</span>
            </div>

            <h1
              className="hero-item font-display font-extrabold tracking-tight leading-[1.05] text-primary mb-6"
              style={{ "--hero-delay": "0.1s" } as React.CSSProperties}
            >
              <span className="block text-4xl sm:text-6xl lg:text-7xl">IMMACULATE</span>
              <span className="block text-3xl sm:text-5xl lg:text-6xl text-accent">Drywall Repair</span>
            </h1>

            <p
              className="hero-item text-lg md:text-xl text-foreground/75 leading-relaxed mb-3 max-w-xl"
              style={{ "--hero-delay": "0.2s" } as React.CSSProperties}
            >
              Professional drywall repair, texture matching, and interior painting. Same-day repair and paint completion available for most projects.
            </p>

            <p
              className="hero-item text-sm font-medium text-foreground/70 mb-10 flex items-center gap-1.5"
              style={{ "--hero-delay": "0.3s" } as React.CSSProperties}
            >
              <MapPin className="w-3.5 h-3.5 text-accent" />
              Serving Lehi, Utah County, Salt Lake County, and surrounding areas
            </p>

            <div
              className="hero-item flex flex-col sm:flex-row gap-3 mb-12"
              style={{ "--hero-delay": "0.4s" } as React.CSSProperties}
            >
              <Link
                href="/contact"
                className="inline-flex justify-center items-center gap-2 px-7 py-4 rounded-xl font-bold bg-accent text-white shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:-translate-y-0.5 transition-transform duration-200 text-base"
              >
                Get Free Estimate <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="sms:+17208852838"
                className="inline-flex justify-center items-center gap-2 px-7 py-4 rounded-xl font-bold border-2 border-primary/20 text-primary hover:border-accent hover:text-accent hover:bg-accent/5 transition-colors duration-200 text-base"
              >
                <MessageSquare className="w-4 h-4" /> Text Us a Photo
              </a>
            </div>

            <div
              className="hero-item grid grid-cols-3 gap-2 sm:gap-4 pt-6 border-t border-border/60"
              style={{ "--hero-delay": "0.5s" } as React.CSSProperties}
            >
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
            </div>
          </div>

          <div
            className="hero-image relative hidden lg:block"
            style={{ "--hero-delay": "0.2s" } as React.CSSProperties}
          >
            <div className="absolute inset-6 bg-accent/10 rounded-3xl blur-3xl -z-10" />
            <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/10">
              <BeforeAfterSlider
                before={heroBefore}
                after={heroAfter}
                beforeAlt="Damaged drywall before professional repair"
                afterAlt="Flawless wall after Immaculate Drywall Repair restoration"
                beforeSrcSet={beforeSrcSet}
                afterSrcSet={afterSrcSet}
                imageSizes={heroSizes}
                priority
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
          </div>

          <div className="lg:hidden rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/10">
            <BeforeAfterSlider
              before={heroBefore}
              after={heroAfter}
              beforeAlt="Damaged drywall before professional repair"
              afterAlt="Flawless wall after Immaculate Drywall Repair restoration"
              beforeSrcSet={beforeSrcSet}
              afterSrcSet={afterSrcSet}
              imageSizes={heroSizes}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
