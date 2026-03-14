import { Link, useLocation } from "wouter";
import { Phone, Mail, MapPin, Instagram, Facebook, Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { CookieNotice } from "@/components/CookieNotice";

import { tier1Cities } from "@/data/cityData";

function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <a
        href="tel:+17208852838"
        className="flex items-center justify-center gap-3 bg-accent text-white font-bold py-4 px-6 shadow-[0_-4px_20px_rgba(0,0,0,0.15)] active:bg-accent/90 transition-colors"
      >
        <Phone className="w-5 h-5" />
        <span>(720) 885-2838 — Tap to Call</span>
      </a>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden">
      {/* Top Utility Bar */}
      <div className="bg-primary text-primary-foreground py-2.5 px-4 text-xs font-medium hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-8">
            <a href="tel:+17208852838" className="flex items-center gap-2 hover:text-accent-foreground/80 transition-colors">
              <Phone className="w-3.5 h-3.5"/> (720) 885-2838
            </a>
            <a href="mailto:immaculate.drywall.llc@gmail.com" className="flex items-center gap-2 hover:text-accent-foreground/80 transition-colors">
              <Mail className="w-3.5 h-3.5"/> immaculate.drywall.llc@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5"/> Serving Utah County & Salt Lake County
          </div>
        </div>
      </div>
      
      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/95 backdrop-blur-lg shadow-md py-3' : 'bg-background py-5 border-b border-border/50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className="font-display font-extrabold text-xl md:text-2xl text-primary tracking-tight leading-none">
              IMMACULATE
            </span>
            <span className="text-[0.65rem] md:text-xs font-bold text-accent tracking-[0.2em] uppercase mt-0.5">
              Drywall Repair
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/drywall-repair" className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors">Drywall Repair</Link>
            <Link href="/gallery" className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors">Gallery</Link>
            <div className="relative group">
              <Link href="/service-areas" className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors flex items-center gap-1">
                Service Areas
                <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              <div className="hidden group-hover:block absolute top-full left-1/2 -translate-x-1/2 pt-2 w-56 z-50">
                <div className="bg-white rounded-xl shadow-xl border border-border/50 py-2">
                  {tier1Cities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/service-areas/${city.slug}`}
                      className="block px-4 py-2 text-sm text-foreground/80 hover:text-accent hover:bg-muted/50 transition-colors"
                    >
                      {city.name}
                    </Link>
                  ))}
                  <div className="border-t border-border/50 mt-1 pt-1">
                    <Link
                      href="/service-areas"
                      className="block px-4 py-2 text-sm font-semibold text-accent hover:bg-muted/50 transition-colors"
                    >
                      View All Service Areas →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <Link href="/about" className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors">
              Contact
            </Link>
            <Link 
              href="/contact" 
              className="px-6 py-2.5 bg-accent text-accent-foreground font-bold rounded-lg shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 transition-all"
            >
              Get Free Estimate
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border shadow-xl p-6 flex flex-col gap-6 md:hidden animate-in slide-in-from-top-2">
            <Link href="/drywall-repair" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold text-foreground/80">Drywall Repair</Link>
            <Link href="/gallery" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold text-foreground/80">Gallery</Link>
            <Link href="/service-areas" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold text-foreground/80">Service Areas</Link>
            <div className="pl-4 flex flex-col gap-3">
              {tier1Cities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/service-areas/${city.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-medium text-foreground/60 hover:text-accent transition-colors"
                >
                  {city.name}
                </Link>
              ))}
              <Link
                href="/service-areas"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-semibold text-accent hover:text-primary transition-colors"
              >
                View All Service Areas →
              </Link>
            </div>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold text-foreground/80">
              About Us
            </Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold text-foreground/80">
              Contact
            </Link>
            <div className="h-px bg-border my-2"></div>
            <Link 
              href="/contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-6 py-3 bg-accent text-accent-foreground text-center font-bold rounded-lg shadow-md"
            >
              Get Free Estimate
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col pb-20 md:pb-0">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-16 pb-24 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex flex-col mb-6 inline-block">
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
            
            <div>
              <h3 className="font-display font-bold text-lg mb-6">Quick Links</h3>
              <ul className="space-y-4 text-white/80">
                <li><Link href="/drywall-repair" className="hover:text-white transition-colors">Drywall Repair</Link></li>
                <li><Link href="/service-areas" className="hover:text-white transition-colors">Service Areas</Link></li>
                <li><Link href="/gallery" className="hover:text-white transition-colors">Before & After Gallery</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Request an Estimate</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-lg mb-6">Resources</h3>
              <ul className="space-y-4 text-white/80">
                <li><Link href="/what-to-expect" className="hover:text-white transition-colors">What to Expect</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link href="/service-repair-disclaimer" className="hover:text-white transition-colors">Service Disclaimer</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-lg mb-6">Contact Info</h3>
              <ul className="space-y-4 text-white/80">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>(720) 885-2838<br/>Mon-Sat: 8am - 8pm</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>immaculate.drywall.llc@gmail.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>Lehi, Utah<br/>Serving Utah County<br/>& Salt Lake County</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 mb-8">
            <p className="text-sm text-white/60 mb-3 font-semibold">Drywall Repair Service Areas:</p>
            <p className="text-sm text-white/50 leading-relaxed">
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
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/50">
            <p>&copy; {new Date().getFullYear()} Immaculate Drywall Repair LLC. All rights reserved.</p>
            <div className="flex flex-wrap gap-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
              <Link href="/service-repair-disclaimer" className="hover:text-white transition-colors">Service Disclaimer</Link>
            </div>
          </div>
        </div>
      </footer>

      <MobileCallBar />
      <CookieNotice />
    </div>
  );
}
