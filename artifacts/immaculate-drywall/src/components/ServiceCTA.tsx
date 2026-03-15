import { Link } from "wouter";
import { Phone, ArrowRight } from "lucide-react";

interface ServiceCTAProps {
  title: string;
  description: string;
  showServiceAreasLink?: boolean;
}

export function ServiceCTA({ title, description, showServiceAreasLink = true }: ServiceCTAProps) {
  return (
    <section className="py-16 bg-accent">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
        <p className="text-white text-lg mb-8 max-w-2xl mx-auto">{description}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold bg-white text-accent shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-transform">
            Get Free Estimate <ArrowRight className="w-4 h-4" />
          </Link>
          <a href="tel:+17208852838" aria-label="Call Immaculate Drywall Repair at (720) 885-2838" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white text-white hover:bg-white/10 transition-colors">
            <Phone className="w-4 h-4" /> (720) 885-2838
          </a>
        </div>
        {showServiceAreasLink && (
          <p className="text-white text-sm mt-6">
            <Link href="/service-areas" className="underline hover:text-white transition-colors">View all service areas</Link> we cover across Utah County and Salt Lake County.
          </p>
        )}
      </div>
    </section>
  );
}
