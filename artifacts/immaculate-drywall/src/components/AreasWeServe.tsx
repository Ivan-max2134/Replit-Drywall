import { Link } from "wouter";
import { MapPin } from "lucide-react";
import { cityData } from "@/data/cityData";

const cities = Object.values(cityData)
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((c) => ({ name: c.name, slug: c.slug }));

export function AreasWeServe() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-10">
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">Service Areas</p>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">
            Areas We Serve
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Based in Lehi, we provide professional drywall repair throughout Utah County and Salt Lake County.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/service-areas/${city.slug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-border text-sm font-medium text-foreground/80 hover:border-accent hover:text-accent hover:bg-accent/5 transition-colors"
            >
              <MapPin className="w-3 h-3" />
              {city.name}
            </Link>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link href="/service-areas" className="text-accent font-bold hover:text-primary transition-colors text-sm">
            View all service areas →
          </Link>
        </div>
      </div>
    </section>
  );
}
