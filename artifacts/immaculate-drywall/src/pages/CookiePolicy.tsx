import { Link } from "wouter";
import { SeoHead } from "@/components/SeoHead";
import { openCookiePreferences } from "@/components/CookieNotice";

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Cookie Policy | Immaculate Drywall Repair – Lehi, Utah County"
        description="Learn about the cookies used on the Immaculate Drywall Repair website, how to manage your preferences, and your choices regarding cookie usage."
        canonical="https://immaculatedrywallrepair.com/cookie-policy"
      />

      <div className="bg-primary py-12 md:py-16 border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">Cookie Policy</h1>
          <p className="text-white/70 mt-3 text-sm">Last updated: March 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm prose prose-slate max-w-none">
          <p className="text-muted-foreground leading-relaxed">
            Immaculate Drywall LLC, doing business as Immaculate Drywall Repair ("we," "us," or "our"), uses cookies and similar technologies on our website. This Cookie Policy explains what cookies are, the types we use, and how you can manage your preferences.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">What Are Cookies?</h2>
          <p className="text-muted-foreground leading-relaxed">
            Cookies are small text files placed on your device when you visit a website. They help websites remember your preferences, understand how you use the site, and improve your overall experience. Cookies may be set by the website you are visiting ("first-party cookies") or by third-party services operating on the site ("third-party cookies").
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Cookie Categories We Use</h2>

          <h3 className="font-display text-lg font-bold text-primary mt-8 mb-3">Strictly Necessary Cookies</h3>
          <p className="text-muted-foreground leading-relaxed">
            These cookies are essential for the website to function properly. They enable core functionality such as remembering your cookie consent preferences and ensuring security. These cookies cannot be disabled.
          </p>
          <ul className="text-muted-foreground space-y-2 mt-3 list-disc pl-6">
            <li><strong>Cookie consent preference</strong> — Stores your cookie choices so we do not ask you again on each visit</li>
          </ul>

          <h3 className="font-display text-lg font-bold text-primary mt-8 mb-3">Analytics Cookies</h3>
          <p className="text-muted-foreground leading-relaxed">
            Analytics cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This data allows us to improve our site's content and usability. These cookies are optional and can be disabled through your preferences.
          </p>

          <h3 className="font-display text-lg font-bold text-primary mt-8 mb-3">Marketing Cookies</h3>
          <p className="text-muted-foreground leading-relaxed">
            Marketing cookies are used to track visitors across websites to enable the display of relevant advertisements. These cookies are optional and can be disabled through your preferences.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Managing Your Cookie Preferences</h2>
          <p className="text-muted-foreground leading-relaxed">
            When you first visit our website, a cookie banner will appear allowing you to accept all cookies, reject non-essential cookies, or manage your preferences by category. You can change your preferences at any time by clicking the button below or the "Cookie Preferences" link in our website footer.
          </p>
          <div className="mt-4">
            <button
              onClick={openCookiePreferences}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-bold hover:bg-accent/90 transition-colors"
            >
              Manage Cookie Preferences
            </button>
          </div>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Browser Cookie Controls</h2>
          <p className="text-muted-foreground leading-relaxed">
            Most web browsers allow you to control cookies through their settings. You can typically find these options in your browser's "Settings," "Preferences," or "Privacy" menu. Common actions include:
          </p>
          <ul className="text-muted-foreground space-y-2 mt-3 list-disc pl-6">
            <li>Viewing and deleting existing cookies</li>
            <li>Blocking all cookies or only third-party cookies</li>
            <li>Setting your browser to notify you when a cookie is being set</li>
          </ul>
          <p className="text-muted-foreground leading-relaxed mt-4">
            Please note that blocking all cookies may affect your experience on our website and limit certain functionality.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Changes to This Policy</h2>
          <p className="text-muted-foreground leading-relaxed">
            We may update this Cookie Policy periodically to reflect changes in our practices or for legal, regulatory, or operational reasons. Any changes will be posted on this page with an updated "Last updated" date. If we make significant changes, we may reset your cookie preferences so you can make a new choice.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have questions about our use of cookies, please contact us:
          </p>
          <div className="mt-4 bg-muted/40 rounded-xl p-6 text-muted-foreground">
            <p className="font-semibold text-foreground">Immaculate Drywall LLC</p>
            <p>Lehi, Utah</p>
            <p>Phone: <a href="tel:+17208852838" className="text-accent hover:underline">(720) 885-2838</a></p>
            <p>Email: <a href="mailto:immaculate.drywall.llc@gmail.com" className="text-accent hover:underline">immaculate.drywall.llc@gmail.com</a></p>
          </div>

          <div className="mt-10 pt-8 border-t border-border flex flex-wrap gap-6">
            <Link href="/privacy-policy" className="text-accent font-semibold hover:underline text-sm">Privacy Policy</Link>
            <Link href="/" className="text-accent font-semibold hover:underline text-sm">&larr; Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
