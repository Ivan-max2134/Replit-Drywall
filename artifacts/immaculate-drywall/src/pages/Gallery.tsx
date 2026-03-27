import { useState, useEffect } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import {
  Sparkles, MapPin, Phone, ArrowRight,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { SeoHead } from "@/components/SeoHead";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  staticGalleryItems,
  homepagePreviewItems,
  CATEGORY_FILTERS,
  CATEGORY_LABEL_MAP,
  mapApiItemsToDisplay,
  type GalleryDisplayItem,
  type GalleryApiItem,
} from "@/data/galleryData";
import { fadeUp, getReducedVariants } from "@/lib/animations";

function ImageGallerySchema({ items }: { items: GalleryDisplayItem[] }) {
  const schema = items.map((item) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: item.title,
    description: [item.damageDescription, item.repairDescription].filter(Boolean).join(" — "),
    contentUrl: `https://immaculatedrywallrepair.com${item.after.replace(import.meta.env.BASE_URL, "/")}`,
    thumbnailUrl: `https://immaculatedrywallrepair.com${item.before.replace(import.meta.env.BASE_URL, "/")}`,
    representativeOfPage: false,
    contentLocation: {
      "@type": "Place",
      name: item.location,
      address: {
        "@type": "PostalAddress",
        addressRegion: "UT",
        addressCountry: "US",
      },
    },
    about: {
      "@type": "HomeAndConstructionBusiness",
      name: "Immaculate Drywall Repair",
    },
  }));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function GalleryCard({ item }: { item: GalleryDisplayItem }) {
  const hasDetails = item.damageDescription || item.repairDescription || item.completionTime;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/5 text-accent text-xs font-semibold border border-accent/20">
          <Sparkles className="w-3 h-3" /> Real Repair Example
        </span>
        {item.category && CATEGORY_LABEL_MAP[item.category] && (
          <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
            {CATEGORY_LABEL_MAP[item.category]}
          </span>
        )}
      </div>

      <div className="relative">
        <BeforeAfterSlider before={item.before} after={item.after} aspectRatio="4/3" beforeAlt={item.beforeAlt || `${item.title} — before drywall repair`} afterAlt={item.afterAlt || `${item.title} — after professional repair`} beforeSrcSet={item.beforeSrcSet} imageSizes={item.imageSizes} />
        <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold px-2.5 py-1 rounded-full z-10 pointer-events-none tracking-wide">
          Real Repairs. Real Results.
        </div>
      </div>

      <div className="text-center">
        <h3 className="font-display font-bold text-lg text-primary">{item.title}</h3>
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

function FinishedProjectCard({ item, onClick }: { item: GalleryDisplayItem; onClick: () => void }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  return (
    <button
      onClick={onClick}
      aria-label={`View full photo: ${item.title}`}
      className="group relative overflow-hidden rounded-2xl border border-border/50 shadow-md hover:shadow-xl hover:-translate-y-1 transition-transform duration-300 cursor-pointer text-left w-full"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        {!imgLoaded && (
          <div className="absolute inset-0 skeleton z-10" aria-hidden="true" />
        )}
        <img
          src={item.after}
          alt={item.afterAlt || `${item.title} — finished result`}
          loading="lazy"
          decoding="async"
          width={600}
          height={450}
          onLoad={() => setImgLoaded(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-[transform,opacity] duration-300">
        <p className="text-white font-bold text-sm">{item.title}</p>
        <span className="text-white/80 text-xs flex items-center gap-1 mt-0.5">
          <MapPin className="w-3 h-3" /> {item.location}
        </span>
      </div>
      <div className="p-3 bg-white">
        <p className="font-semibold text-primary text-sm truncate">{item.title}</p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {item.location}
          </span>
          {item.category && CATEGORY_LABEL_MAP[item.category] && (
            <span className="px-2 py-0.5 rounded-full bg-accent/5 text-accent text-[10px] font-semibold">
              {CATEGORY_LABEL_MAP[item.category]}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

function LightboxDialog({ item, onClose }: { item: GalleryDisplayItem | null; onClose: () => void }) {
  if (!item) return null;

  return (
    <Dialog open={!!item} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="max-w-4xl p-2 sm:p-4 bg-background/95 backdrop-blur-sm border-border/50">
        <DialogTitle className="sr-only">{item.title}</DialogTitle>
        <DialogDescription className="sr-only">Finished drywall repair photo: {item.title} in {item.location}</DialogDescription>
        <img
          src={item.after}
          alt={item.afterAlt || `${item.title} — finished result`}
          loading="lazy"
          decoding="async"
          width={1200}
          height={900}
          className="w-full max-h-[75vh] object-contain rounded-xl"
        />
        <div className="text-center pb-2">
          <p className="font-bold text-lg text-primary">{item.title}</p>
          <span className="text-muted-foreground text-sm flex items-center justify-center gap-1 mt-1">
            <MapPin className="w-3.5 h-3.5" /> {item.location}
          </span>
          {item.category && CATEGORY_LABEL_MAP[item.category] && (
            <span className="inline-block mt-2 px-3 py-1 rounded-full bg-accent/5 text-accent text-xs font-semibold border border-accent/20">
              {CATEGORY_LABEL_MAP[item.category]}
            </span>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

const SERVICE_LINKS = [
  { label: "Hole Repair", href: "/drywall-hole-repair" },
  { label: "Crack Repair", href: "/drywall-crack-repair" },
  { label: "Ceiling Repair", href: "/ceiling-drywall-repair" },
  { label: "Water Damage", href: "/water-damage-drywall-repair" },
  { label: "Texture Matching", href: "/drywall-texture-matching" },
  { label: "Same-Day Service", href: "/same-day-drywall-repair" },
];

export default function Gallery() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
  const [apiItems, setApiItems] = useState<GalleryDisplayItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [lightboxItem, setLightboxItem] = useState<GalleryDisplayItem | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        const items = data?.items as GalleryApiItem[] | undefined;
        if (items && items.length > 0) {
          setApiItems(mapApiItemsToDisplay(items));
        }
      })
      .catch(() => {});
  }, []);

  const galleryItems = [...staticGalleryItems, ...homepagePreviewItems, ...apiItems];

  const showBeforeAfter = activeFilter !== "finished" && (activeFilter === "before-after" || galleryItems.some(item => item.before !== item.after));
  const showFinished = activeFilter !== "before-after";

  const filteredItems = (() => {
    let items = activeFilter === "all" || activeFilter === "before-after" || activeFilter === "finished"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

    if (activeFilter === "before-after") {
      items = items.filter(item => item.before !== item.after);
    }

    return items;
  })();

  const beforeAfterItems = filteredItems.filter(item => item.before !== item.after);

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Drywall Repair Gallery | Before & After Photos | Utah Projects"
        description="Before and after drywall repair photos from real projects in Utah County and Salt Lake County. See hole repairs, ceiling repairs, crack repairs, and texture matching examples. Serving Lehi, Orem, Sandy, and more."
        canonical="https://immaculatedrywallrepair.com/gallery"
      />
      <ImageGallerySchema items={staticGalleryItems} />

      <LightboxDialog item={lightboxItem} onClose={() => setLightboxItem(null)} />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <m.p variants={variants} initial="hidden" animate="visible" className="text-[hsl(214,76%,72%)] font-bold uppercase tracking-widest text-xs mb-3">
            Real Repairs · Real Results · Actual Project Examples
          </m.p>
          <m.h1 variants={variants} initial="hidden" animate="visible" custom={1} className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Drywall Repair Gallery
          </m.h1>
          <m.p variants={variants} initial="hidden" animate="visible" custom={2} className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Every photo below is a real project completed by our team for Utah homeowners. Slide to see the transformation, or browse finished results to see the quality of our work.
          </m.p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2 py-6 px-4 bg-background border-b border-border/30 sticky top-0 z-20" role="group" aria-label="Filter gallery by category">
        {CATEGORY_FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            aria-pressed={activeFilter === f.key}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${
              activeFilter === f.key
                ? "bg-accent text-white shadow-md"
                : "bg-muted/60 text-muted-foreground border border-border hover:border-accent/40 hover:text-accent"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {showBeforeAfter && (
        <section className="py-14 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Before & After</h2>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">See the Transformation</h3>
              <p className="text-muted-foreground text-lg">
                Drag the slider to reveal the before and after on each project. Every repair includes texture matching and paint — completed in a single visit.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {beforeAfterItems.map((item, idx) => (
                <m.div
                  key={`${item.title}-${idx}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={prefersReducedMotion ? { duration: 0 } : { delay: idx * 0.1 }}
                >
                  <GalleryCard item={item} />
                </m.div>
              ))}
            </div>

            {beforeAfterItems.length === 0 && (
              <p className="text-center text-muted-foreground py-12">No repairs found in this category yet.</p>
            )}

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <p className="w-full text-center text-sm text-muted-foreground mb-1">See related repair services:</p>
              {SERVICE_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="text-xs font-semibold text-accent hover:text-primary transition-colors underline underline-offset-2">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {showFinished && (
        <section className="py-14 md:py-24 bg-muted/30 border-t border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-accent font-bold uppercase tracking-wider text-sm mb-2">Finished Projects</h2>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">Completed Results</h3>
              <p className="text-muted-foreground text-lg">
                Browse finished drywall repairs from homes across Utah County and Salt Lake County. Tap any photo for a closer look.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredItems.map((item, idx) => (
                <m.div
                  key={`finished-${item.title}-${idx}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={prefersReducedMotion ? { duration: 0 } : { delay: idx * 0.08 }}
                >
                  <FinishedProjectCard item={item} onClick={() => setLightboxItem(item)} />
                </m.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-14 md:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
            Explore Our Repair Services
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            From small holes to full ceiling restorations, we handle every type of drywall damage. Learn more about what we can do for your home.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/drywall-repair" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-primary/10 text-primary hover:bg-primary/20 transition-colors border border-primary/20">
              All Drywall Services <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/service-areas" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-primary/10 text-primary hover:bg-primary/20 transition-colors border border-primary/20">
              Service Areas <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready for Flawless Walls?
          </h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Every repair you see above was completed same-day with texture matching and paint included. Get a free estimate for your project today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-transform">
              Get Free Estimate <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+17208852838" aria-label="Call Immaculate Drywall Repair at (720) 885-2838" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white text-white hover:bg-white/10 transition-colors">
              <Phone className="w-4 h-4" /> (720) 885-2838
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
