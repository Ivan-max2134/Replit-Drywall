import { Link, useLocation } from "wouter";
import { Phone, Mail, MapPin, Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef, useCallback, useId } from "react";
import { navCities } from "@/data/navCities";
import { serviceCategories as allServiceCategories } from "@/data/services";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

// Tab display labels for the nav (shorter than full category titles)
const navTabLabels: Record<string, string> = {
  "drywall-repair": "Drywall Repair",
  "texture-finishing": "Texture & Finishing",
  "drywall-installation": "Installation",
  "painting": "Painting",
};

// Derive nav items from canonical services data
const serviceNavItems = allServiceCategories.map((cat) => ({
  label: navTabLabels[cat.slug] ?? cat.title,
  href: `/services/${cat.slug}`,
}));

const serviceAreaCities = navCities;

// ─── Generic Desktop Dropdown ─────────────────────────────────────────────────

interface DesktopDropdownProps {
  label: string;
  menuLabel?: string;
  children: (close: () => void, handleItemKeyDown: (e: React.KeyboardEvent<HTMLElement>, idx: number) => void) => React.ReactNode;
}

function DesktopDropdown({ label, menuLabel, children }: DesktopDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((v) => !v), []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        triggerRef.current?.focus();
      }
      if (e.key === "Tab") {
        setTimeout(() => {
          if (!containerRef.current?.contains(document.activeElement)) close();
        }, 0);
      }
    };
    const handleClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open, close]);

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setTimeout(() => {
        containerRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
      }, 0);
    }
  };

  const handleItemKeyDown = (e: React.KeyboardEvent<HTMLElement>, idx: number) => {
    const items = containerRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]');
    if (!items) return;
    if (e.key === "ArrowDown") { e.preventDefault(); items[Math.min(idx + 1, items.length - 1)]?.focus(); }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (idx === 0) { close(); triggerRef.current?.focus(); }
      else { items[idx - 1]?.focus(); }
    }
    if (e.key === "Escape") { close(); triggerRef.current?.focus(); }
    if (e.key === "Home") { e.preventDefault(); items[0]?.focus(); }
    if (e.key === "End") { e.preventDefault(); items[items.length - 1]?.focus(); }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={toggle}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onKeyDown={handleTriggerKeyDown}
        className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors flex items-center gap-1 cursor-pointer"
      >
        {label}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={id}
          role="menu"
          aria-label={menuLabel ?? label}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-56 z-50"
        >
          <div className="bg-white rounded-xl shadow-xl border border-border/50 py-2">
            {children(close, handleItemKeyDown)}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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

  const handleMenuKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setMobileMenuOpen(false);
      menuButtonRef.current?.focus();
      return;
    }
    if (e.key !== "Tab" || !mobileMenuRef.current) return;
    const focusable = mobileMenuRef.current.querySelectorAll<HTMLElement>(
      'a[href], button, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.addEventListener("keydown", handleMenuKeyDown);
      const firstLink = mobileMenuRef.current?.querySelector<HTMLElement>("a[href]");
      firstLink?.focus();
    } else {
      document.removeEventListener("keydown", handleMenuKeyDown);
    }
    return () => document.removeEventListener("keydown", handleMenuKeyDown);
  }, [mobileMenuOpen, handleMenuKeyDown]);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  return (
    <>
      <div className="bg-primary text-primary-foreground py-2.5 px-4 text-xs font-medium hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-8">
            <a href="tel:+17208852838" aria-label="Call Immaculate Drywall Repair at (720) 885-2838" className="flex items-center gap-2 hover:text-accent-foreground/80 transition-colors">
              <Phone className="w-3.5 h-3.5" /> (720) 885-2838
            </a>
            <a href="mailto:immaculate.drywall.llc@gmail.com" className="flex items-center gap-2 hover:text-accent-foreground/80 transition-colors text-[11px]">
              <Mail className="w-3.5 h-3.5" /> immaculate.drywall.llc@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5" /> Serving Utah County & Salt Lake County
          </div>
        </div>
      </div>

      <nav aria-label="Main navigation" className={`sticky top-0 z-50 bg-background ${isScrolled ? "py-3" : "py-5"}`}>
        <div
          className="absolute inset-0 bg-background/95 backdrop-blur-lg shadow-md"
          style={{ opacity: isScrolled ? 1 : 0, transition: "opacity 0.3s", willChange: "opacity" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 border-b border-border/50"
          style={{ opacity: isScrolled ? 0 : 1, transition: "opacity 0.3s", willChange: "opacity" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex flex-col" aria-label="Immaculate Drywall Repair — Home">
            <span className="font-display font-extrabold text-xl md:text-2xl text-primary tracking-tight leading-none">
              IMMACULATE
            </span>
            <span className="text-[0.65rem] md:text-xs font-bold text-accent tracking-[0.2em] uppercase mt-0.5">
              Drywall Repair
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {/* Single Services dropdown */}
            <DesktopDropdown label="Services" menuLabel="Services">
              {(close, handleItemKeyDown) => (
                <>
                  {serviceNavItems.map((cat, idx) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      role="menuitem"
                      tabIndex={0}
                      onKeyDown={(e) => handleItemKeyDown(e, idx)}
                      onClick={close}
                      className="block px-4 py-2 text-sm text-foreground/80 hover:text-accent hover:bg-muted/50 transition-colors focus:outline-none focus:bg-muted/50 focus:text-accent"
                    >
                      {cat.label}
                    </Link>
                  ))}
                  <div className="border-t border-border/50 mt-1 pt-1">
                    <Link
                      href="/services"
                      role="menuitem"
                      tabIndex={0}
                      onKeyDown={(e) => handleItemKeyDown(e, serviceNavItems.length)}
                      onClick={close}
                      className="block px-4 py-2 text-sm font-semibold text-accent hover:bg-muted/50 transition-colors focus:outline-none focus:bg-muted/50"
                    >
                      View All Services →
                    </Link>
                  </div>
                </>
              )}
            </DesktopDropdown>

            <Link href="/gallery" className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors">Gallery</Link>

            {/* Service Areas dropdown */}
            <DesktopDropdown label="Service Areas" menuLabel="Service Areas">
              {(close, handleItemKeyDown) => (
                <>
                  {serviceAreaCities.map((city, idx) => (
                    <Link
                      key={city.slug}
                      href={`/service-areas/${city.slug}`}
                      role="menuitem"
                      tabIndex={0}
                      onKeyDown={(e) => handleItemKeyDown(e, idx)}
                      onClick={close}
                      className="block px-4 py-2 text-sm text-foreground/80 hover:text-accent hover:bg-muted/50 transition-colors focus:outline-none focus:bg-muted/50 focus:text-accent"
                    >
                      {city.name}
                    </Link>
                  ))}
                  <div className="border-t border-border/50 mt-1 pt-1">
                    <Link
                      href="/service-areas"
                      role="menuitem"
                      tabIndex={0}
                      onKeyDown={(e) => handleItemKeyDown(e, serviceAreaCities.length)}
                      onClick={close}
                      className="block px-4 py-2 text-sm font-semibold text-accent hover:bg-muted/50 transition-colors focus:outline-none focus:bg-muted/50"
                    >
                      View All Service Areas →
                    </Link>
                  </div>
                </>
              )}
            </DesktopDropdown>

            <Link href="/about" className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors">
              Contact
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2.5 bg-accent text-accent-foreground font-bold rounded-lg shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 transition-transform"
            >
              Get Free Estimate
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div
            ref={mobileMenuRef}
            id="mobile-nav-menu"
            role="navigation"
            aria-label="Mobile navigation"
            className="absolute top-full left-0 right-0 bg-background border-b border-border shadow-xl p-6 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-2 max-h-[80vh] overflow-y-auto"
          >
            {/* Single Services accordion */}
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="services" className="border-border/50">
                <AccordionTrigger className="text-sm font-semibold text-foreground/80 hover:text-accent hover:no-underline py-3">
                  Services
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pl-2 flex flex-col gap-2 pb-2">
                    {serviceNavItems.map((cat) => (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        onClick={closeMobileMenu}
                        className="text-xs font-medium text-foreground/70 hover:text-accent transition-colors py-1"
                      >
                        {cat.label}
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      onClick={closeMobileMenu}
                      className="text-xs font-semibold text-accent hover:text-primary transition-colors py-1"
                    >
                      View All Services →
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Link href="/gallery" onClick={closeMobileMenu} className="text-sm font-semibold text-foreground/80">Gallery</Link>

            {/* Service Areas */}
            <Link href="/service-areas" onClick={closeMobileMenu} className="text-sm font-semibold text-foreground/80">Service Areas</Link>
            <div className="pl-4 flex flex-col gap-3">
              {navCities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/service-areas/${city.slug}`}
                  onClick={closeMobileMenu}
                  className="text-xs font-medium text-foreground/70 hover:text-accent transition-colors"
                >
                  {city.name}
                </Link>
              ))}
              <Link
                href="/service-areas"
                onClick={closeMobileMenu}
                className="text-xs font-semibold text-accent hover:text-primary transition-colors"
              >
                View All Service Areas →
              </Link>
            </div>

            <Link href="/about" onClick={closeMobileMenu} className="text-sm font-semibold text-foreground/80">
              About Us
            </Link>
            <Link href="/contact" onClick={closeMobileMenu} className="text-sm font-semibold text-foreground/80">
              Contact
            </Link>
            <div className="h-px bg-border my-2"></div>
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="px-6 py-3 bg-accent text-accent-foreground text-center font-bold rounded-lg shadow-md"
            >
              Get Free Estimate
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
