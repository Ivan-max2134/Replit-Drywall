import { Link } from "wouter";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import { tier1Cities } from "@/data/cityData";
import { openCookiePreferences } from "@/components/CookieNotice";

const footerServiceAreaCities = [
  { name: "Salt Lake City", slug: "salt-lake-city" },
  { name: "Provo", slug: "provo" },
  { name: "Orem", slug: "orem" },
  { name: "Lehi", slug: "lehi" },
  { name: "Sandy", slug: "sandy" },
  { name: "South Jordan", slug: "south-jordan" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-10 mb-12">
          {/* Brand col — spans 2 on xl */}
          <div className="sm:col-span-2 lg:col-span-3 xl:col-span-2">
            <Link href="/" className="flex flex-col mb-6 inline-block" aria-label="Immaculate Drywall Repair — Home">
              <span className="font-display font-extrabold text-2xl text-white tracking-tight leading-none">
                IMMACULATE
              </span>
              <span className="text-xs font-bold text-accent tracking-[0.2em] uppercase mt-1">
                Drywall Repair
              </span>
            </Link>
            <p className="text-white/70 max-w-sm mb-6 leading-relaxed">
              Flawless Walls. Done Right. Professional drywall repair, texture matching, and interior painting. Serving homeowners across Utah County and Salt Lake County from our base in Lehi, Utah.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/immaculatedrywallrepair/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors" aria-label="Follow us on Instagram">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="https://www.facebook.com/immaculatedrywallrepair/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors" aria-label="Follow us on Facebook">
                <Facebook className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <nav aria-label="Quick links">
            <h3 className="font-display font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4 text-white/80">
              <li><Link href="/drywall-repair" className="hover:text-white transition-colors">Drywall Repair</Link></li>
              <li><Link href="/service-areas" className="hover:text-white transition-colors">Service Areas</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition-colors">Before & After Gallery</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Request an Estimate</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/what-to-expect" className="hover:text-white transition-colors">What to Expect</Link></li>
            </ul>
          </nav>

          {/* Our Services */}
          <nav aria-label="Our services">
            <h3 className="font-display font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-4 text-white/80">
              <li><Link href="/services/drywall-repair/small-hole-repair" className="hover:text-white transition-colors">Hole Repair</Link></li>
              <li><Link href="/services/drywall-repair/hairline-crack-repair" className="hover:text-white transition-colors">Crack Repair</Link></li>
              <li><Link href="/services/drywall-repair/water-stain-repair" className="hover:text-white transition-colors">Water Damage Repair</Link></li>
              <li><Link href="/services/texture-finishing/knockdown-texture" className="hover:text-white transition-colors">Texture Matching</Link></li>
              <li><Link href="/services/texture-finishing/popcorn-ceiling-removal" className="hover:text-white transition-colors">Popcorn Ceiling Removal</Link></li>
              <li><Link href="/services/painting/interior-wall-painting" className="hover:text-white transition-colors">Interior Painting</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors font-semibold text-[hsl(214,76%,72%)]">View All Services →</Link></li>
            </ul>
          </nav>

          {/* Service Areas column */}
          <nav aria-label="Service areas by city">
            <h3 className="font-display font-bold text-lg mb-6">Service Areas</h3>
            <ul className="space-y-4 text-white/80">
              {footerServiceAreaCities.map((city) => (
                <li key={city.slug}>
                  <Link href={`/service-areas/${city.slug}`} className="hover:text-white transition-colors">
                    {city.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/service-areas" className="hover:text-white transition-colors font-semibold text-[hsl(214,76%,72%)]">
                  View All Locations →
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4 text-white/80">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span><a href="tel:+17208852838" aria-label="Call Immaculate Drywall Repair at (720) 885-2838" className="hover:text-white transition-colors">(720) 885-2838</a><br/>Mon-Sat: 8am - 8pm</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <a href="mailto:immaculate.drywall.llc@gmail.com" className="hover:text-white transition-colors text-sm">immaculate.drywall.llc@gmail.com</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>Lehi, Utah<br/>Serving Utah County<br/>& Salt Lake County</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                <a href="https://immaculatedrywallrepair.com" className="hover:text-white transition-colors">immaculatedrywallrepair.com</a>
              </li>
            </ul>
          </div>
        </div>

        <nav aria-label="All drywall repair service areas" className="border-t border-white/10 pt-8 mb-8">
          <p className="text-sm text-white/80 mb-3 font-semibold">Drywall Repair Service Areas:</p>
          <p className="text-sm text-white/70 leading-relaxed">
            {tier1Cities.map((city, i) => (
              <span key={city.slug}>
                <Link href={`/service-areas/${city.slug}`} className="hover:text-white transition-colors">
                  {city.name}
                </Link>
                {i < tier1Cities.length - 1 && <span className="mx-1.5">|</span>}
              </span>
            ))}
            <span className="mx-1.5">|</span>
            <Link href="/service-areas" className="hover:text-white transition-colors font-semibold">
              View All →
            </Link>
          </p>
        </nav>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/70">
          <div>
            <p>&copy; 2026 Immaculate Drywall LLC. All rights reserved.</p>
            <p className="text-white/50 text-xs mt-1">Immaculate Drywall Repair is a registered trade name of Immaculate Drywall LLC.</p>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap gap-6 mt-4 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
            <Link href="/service-repair-disclaimer" className="hover:text-white transition-colors">Service Disclaimer</Link>
            <Link href="/privacy-request" className="hover:text-white transition-colors">Privacy Request</Link>
            <button onClick={openCookiePreferences} className="hover:text-white transition-colors">Cookie Preferences</button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
