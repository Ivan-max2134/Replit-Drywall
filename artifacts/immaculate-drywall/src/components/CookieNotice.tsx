import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { X, Settings, Shield } from "lucide-react";

const STORAGE_KEY = "cookie_consent";
const CONSENT_VERSION = "1";

type ConsentState = {
  version: string;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

function getStoredConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed as ConsentState;
  } catch {
    return null;
  }
}

function storeConsent(consent: ConsentState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  } catch {}
}

export function openCookiePreferences() {
  window.dispatchEvent(new CustomEvent("open-cookie-preferences"));
}

export function CookieNotice() {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    const handler = () => {
      const stored = getStoredConsent();
      if (stored) {
        setAnalytics(stored.analytics);
        setMarketing(stored.marketing);
      }
      setShowPreferences(true);
      setVisible(true);
    };
    window.addEventListener("open-cookie-preferences", handler);
    return () => window.removeEventListener("open-cookie-preferences", handler);
  }, []);

  const saveConsent = useCallback((a: boolean, m: boolean) => {
    storeConsent({ version: CONSENT_VERSION, necessary: true, analytics: a, marketing: m });
    setVisible(false);
    setShowPreferences(false);
  }, []);

  const acceptAll = () => saveConsent(true, true);
  const rejectNonEssential = () => saveConsent(false, false);
  const savePreferences = () => saveConsent(analytics, marketing);

  if (!visible) return null;

  if (showPreferences) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
          <button
            onClick={() => { setShowPreferences(false); if (!getStoredConsent()) setVisible(true); else setVisible(false); }}
            className="absolute top-3 right-3 p-1 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close preferences"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-5">
            <Shield className="w-6 h-6 text-accent" />
            <h2 className="font-display text-xl font-bold text-primary">Cookie Preferences</h2>
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            Choose which cookies you allow. Strictly necessary cookies cannot be disabled as they are essential for the website to function. Learn more in our{" "}
            <Link href="/cookie-policy" className="text-accent underline hover:text-accent/80">Cookie Policy</Link>.
          </p>

          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="font-semibold text-sm text-foreground">Strictly Necessary</p>
                <p className="text-xs text-muted-foreground mt-0.5">Essential for website functionality</p>
              </div>
              <div className="px-3 py-1 text-xs font-medium text-accent bg-accent/10 rounded-full">Always On</div>
            </div>

            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer">
              <div>
                <p className="font-semibold text-sm text-foreground">Analytics</p>
                <p className="text-xs text-muted-foreground mt-0.5">Help us understand how visitors use the site</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={analytics}
                onClick={() => setAnalytics(!analytics)}
                className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${analytics ? "bg-accent" : "bg-gray-300"}`}
              >
                <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform mt-0.5 ${analytics ? "translate-x-[22px]" : "translate-x-0.5"}`} />
              </button>
            </label>

            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer">
              <div>
                <p className="font-semibold text-sm text-foreground">Marketing</p>
                <p className="text-xs text-muted-foreground mt-0.5">Used to deliver relevant advertisements</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={marketing}
                onClick={() => setMarketing(!marketing)}
                className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${marketing ? "bg-accent" : "bg-gray-300"}`}
              >
                <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform mt-0.5 ${marketing ? "translate-x-[22px]" : "translate-x-0.5"}`} />
              </button>
            </label>
          </div>

          <div className="flex gap-3">
            <button
              onClick={rejectNonEssential}
              className="flex-1 px-4 py-2.5 text-sm font-semibold rounded-xl border border-border text-foreground hover:bg-gray-50 transition-colors"
            >
              Reject Non-Essential
            </button>
            <button
              onClick={savePreferences}
              className="flex-1 px-4 py-2.5 text-sm font-bold rounded-xl bg-accent text-white hover:bg-accent/90 transition-colors"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pb-[72px] md:pb-6 md:p-6 pointer-events-none">
      <div className="max-w-3xl mx-auto bg-primary/95 backdrop-blur-sm text-white rounded-2xl shadow-2xl border border-white/10 px-6 py-5 pointer-events-auto">
        <p className="text-sm text-white/80 leading-relaxed mb-4">
          We use cookies to improve your experience. Strictly necessary cookies are always active. You can choose to accept or reject optional cookies. See our{" "}
          <Link href="/cookie-policy" className="text-accent underline hover:text-accent/80">Cookie Policy</Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className="text-accent underline hover:text-accent/80">Privacy Policy</Link>{" "}
          for details.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button
            onClick={acceptAll}
            className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors"
          >
            Accept All
          </button>
          <button
            onClick={rejectNonEssential}
            className="px-5 py-2.5 rounded-xl bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
          >
            Reject Non-Essential
          </button>
          <button
            onClick={() => setShowPreferences(true)}
            className="px-5 py-2.5 rounded-xl bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors inline-flex items-center justify-center gap-2"
          >
            <Settings className="w-4 h-4" /> Manage Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
