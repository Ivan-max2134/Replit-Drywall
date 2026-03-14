import { useState, useEffect } from "react";
import { Link } from "wouter";
import { X } from "lucide-react";

const STORAGE_KEY = "cookie_notice_dismissed";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pb-[72px] md:pb-6 md:p-6 pointer-events-none">
      <div className="max-w-3xl mx-auto bg-primary/95 backdrop-blur-sm text-white rounded-2xl shadow-2xl border border-white/10 px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 pointer-events-auto">
        <p className="text-sm text-white/80 flex-1 leading-relaxed">
          This website uses cookies to improve your experience and for basic analytics.
          By continuing to browse, you consent to our use of cookies. See our{" "}
          <Link href="/privacy-policy" className="text-accent underline hover:text-accent/80">
            Privacy Policy
          </Link>{" "}
          for details.
        </p>
        <button
          onClick={dismiss}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors shrink-0"
        >
          OK
        </button>
        <button
          onClick={dismiss}
          className="absolute top-2 right-2 sm:static p-1 text-white/50 hover:text-white transition-colors"
          aria-label="Dismiss cookie notice"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
