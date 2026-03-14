import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Star, MapPin } from "lucide-react";
import { fadeUp, getReducedVariants } from "@/lib/animations";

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

export function ReviewsSection() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getReducedVariants(prefersReducedMotion);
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
          <motion.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Testimonials</motion.p>

          {isGoogle && aggregateRating !== null && totalReviews !== null ? (
            <>
              <motion.h2 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">
                What Utah Homeowners Say
              </motion.h2>
              <motion.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="flex items-center justify-center gap-3 flex-wrap">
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
              <motion.h2 variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-5">What Utah Homeowners Say</motion.h2>
              <motion.p variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="text-muted-foreground text-lg">Real reviews from homeowners across Utah County and Salt Lake County.</motion.p>
            </>
          )}
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[0,1,2,3,4,5].map((idx) => (
              <div key={idx} className={`bg-white rounded-2xl border border-border p-7 flex flex-col${idx >= 3 ? " hidden md:flex" : ""}`} aria-hidden="true">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <div key={s} className="skeleton w-4 h-4 rounded-sm" />)}
                </div>
                <div className="flex-grow space-y-2 mb-6">
                  <div className="skeleton h-3 rounded w-full" />
                  <div className="skeleton h-3 rounded w-full" />
                  <div className="skeleton h-3 rounded w-5/6" />
                  <div className="skeleton h-3 rounded w-4/6" />
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                  <div className="skeleton w-9 h-9 rounded-full shrink-0" />
                  <div className="space-y-1.5 flex-grow">
                    <div className="skeleton h-3 rounded w-24" />
                    <div className="skeleton h-2.5 rounded w-16" />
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
                  variants={variants}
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
                      <img src={review.photoUrl} alt={`Photo of ${review.author}`} width={36} height={36} loading="lazy" className="w-9 h-9 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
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

        <motion.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={5} className="mt-12 text-center">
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
