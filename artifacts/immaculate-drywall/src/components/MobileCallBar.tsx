import { Phone } from "lucide-react";

export function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden" role="complementary" aria-label="Call now">
      <a
        href="tel:+17208852838"
        aria-label="Call Immaculate Drywall Repair at (720) 885-2838"
        className="flex items-center justify-center gap-3 bg-accent text-white font-bold py-4 px-6 shadow-[0_-4px_20px_rgba(0,0,0,0.15)] active:bg-accent/90 transition-colors"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
        <span>(720) 885-2838 — Tap to Call</span>
      </a>
    </div>
  );
}
