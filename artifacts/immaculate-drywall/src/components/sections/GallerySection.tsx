import { useRef, useState, useEffect } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { Sparkles, MapPin, ArrowRight } from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { homepagePreviewItems, type GalleryDisplayItem } from "@/data/galleryData";

function useInViewOnce(margin = "0px 0px -80px 0px") {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => setInView(true);
    if (!("IntersectionObserver" in window)) {
      show();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { rootMargin: margin }
    );
    observer.observe(el);
    const fallback = window.setTimeout(show, 2000);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [margin]);
  return { ref, inView };
}

function GalleryPreviewCard({ item }: { item: GalleryDisplayItem }) {
  const { ref, inView } = useInViewOnce();
  const hasDetails = item.damageDescription || item.repairDescription || item.completionTime;

  return (
    <div className="flex flex-col gap-3" ref={ref}>
      <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-accent/5 text-accent text-xs font-semibold border border-accent/20">
        <Sparkles className="w-3 h-3" /> Real Repair Example
      </span>

      <div className="relative">
        {inView ? (
          <>
            <BeforeAfterSlider
              before={item.before}
              after={item.after}
              aspectRatio="4/3"
              beforeAlt={item.beforeAlt || `${item.title} — before drywall repair`}
              afterAlt={item.afterAlt || `${item.title} — after professional repair`}
              beforeSrcSet={item.beforeSrcSet}
              imageSizes={item.imageSizes}
            />
            <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold px-2.5 py-1 rounded-full z-10 pointer-events-none tracking-wide">
              Real Repairs. Real Results.
            </div>
          </>
        ) : (
          <div className="aspect-[4/3] rounded-2xl skeleton" aria-hidden="true" />
        )}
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

export function GallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const previewItems = homepagePreviewItems.slice(0, 3);

  return (
    <section className="py-14 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Our Work</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Real Repairs. Real Results.</h3>
          <p className="text-muted-foreground text-lg">See the difference our professional drywall repairs make for Utah homeowners. Slide to reveal the transformation.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previewItems.map((item, idx) => (
            <m.div
              key={`${item.title}-${idx}`}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={prefersReducedMotion ? { duration: 0 } : { delay: idx * 0.15 }}
            >
              <GalleryPreviewCard item={item} />
            </m.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/gallery" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-accent text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-transform duration-200">
            View Full Gallery <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
