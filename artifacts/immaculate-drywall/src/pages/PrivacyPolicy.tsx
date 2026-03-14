import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { SeoHead } from "@/components/SeoHead";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Privacy Policy | Immaculate Drywall Repair"
        description="Privacy policy for Immaculate Drywall Repair. Learn how we collect, use, and protect your personal information."
        canonical="https://immaculatedrywallrepair.com/privacy-policy"
      />
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="bg-primary py-12 md:py-16 border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">Privacy Policy</h1>
          <p className="text-white/70 mt-3 text-sm">Last updated: March 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm prose prose-slate max-w-none">
          <p className="text-muted-foreground leading-relaxed">
            Immaculate Drywall LLC, doing business as Immaculate Drywall Repair ("we," "us," or "our"), is committed to protecting the privacy of visitors to our website. This Privacy Policy explains what information we collect, how we use it, and your choices regarding that information.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Information We Collect</h2>
          <p className="text-muted-foreground leading-relaxed">We collect information you voluntarily provide when you:</p>
          <ul className="text-muted-foreground space-y-2 mt-3 list-disc pl-6">
            <li>Submit our contact or estimate request form (name, phone number, email address, property address, project details)</li>
            <li>Call, text, or email us directly</li>
          </ul>
          <p className="text-muted-foreground leading-relaxed mt-4">
            We may also automatically collect limited technical information when you visit our website, including your IP address, browser type, and pages viewed. This information is used solely for website analytics and security purposes (e.g., rate-limiting and abuse prevention).
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">How We Use Your Information</h2>
          <p className="text-muted-foreground leading-relaxed">We use the information we collect to:</p>
          <ul className="text-muted-foreground space-y-2 mt-3 list-disc pl-6">
            <li>Respond to your estimate requests and service inquiries</li>
            <li>Schedule and coordinate drywall repair services</li>
            <li>Communicate with you about your project</li>
            <li>Improve and maintain our website</li>
            <li>Prevent spam and abuse of our web forms</li>
          </ul>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Information Sharing</h2>
          <p className="text-muted-foreground leading-relaxed">
            We do not sell, rent, or trade your personal information to third parties. We may share information only when required by law, to protect our rights, or with service providers who help us operate our business (e.g., web hosting) under strict confidentiality obligations.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Cookies & Analytics</h2>
          <p className="text-muted-foreground leading-relaxed">
            Our website may use cookies — small text files stored on your device — to improve your browsing experience. These may include essential cookies required for the website to function properly and analytics cookies that help us understand how visitors use the site. You can control cookie settings through your browser preferences.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Data Security</h2>
          <p className="text-muted-foreground leading-relaxed">
            We take reasonable precautions to protect your personal information from unauthorized access, alteration, or disclosure. Our website uses HTTPS encryption for all data transmitted between your browser and our servers. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Data Retention</h2>
          <p className="text-muted-foreground leading-relaxed">
            We retain personal information submitted through our contact forms for as long as necessary to provide our services and comply with legal obligations. You may request deletion of your data at any time by contacting us.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Your Rights</h2>
          <p className="text-muted-foreground leading-relaxed">You have the right to:</p>
          <ul className="text-muted-foreground space-y-2 mt-3 list-disc pl-6">
            <li>Request access to the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal data</li>
            <li>Opt out of any future communications from us</li>
          </ul>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Children's Privacy</h2>
          <p className="text-muted-foreground leading-relaxed">
            Our website is not directed at children under 13 years of age. We do not knowingly collect personal information from children.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Changes to This Policy</h2>
          <p className="text-muted-foreground leading-relaxed">
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last updated" date. Your continued use of the website after changes are posted constitutes acceptance of the updated policy.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have questions about this Privacy Policy or wish to exercise your data rights, please contact us:
          </p>
          <div className="mt-4 bg-muted/40 rounded-xl p-6 text-muted-foreground">
            <p className="font-semibold text-foreground">Immaculate Drywall LLC</p>
            <p>Lehi, Utah</p>
            <p>Phone: <a href="tel:+17208852838" className="text-accent hover:underline">(720) 885-2838</a></p>
            <p>Email: <a href="mailto:immaculate.drywall.llc@gmail.com" className="text-accent hover:underline">immaculate.drywall.llc@gmail.com</a></p>
          </div>

          <div className="mt-10 pt-8 border-t border-border">
            <Link href="/" className="text-accent font-semibold hover:underline text-sm">&larr; Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
