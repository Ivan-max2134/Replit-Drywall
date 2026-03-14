import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { SeoHead } from "@/components/SeoHead";

export default function AccessibilityStatement() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Accessibility Statement | Immaculate Drywall Repair"
        description="Accessibility commitment for the Immaculate Drywall Repair website. Learn about our efforts to provide an accessible experience for all users."
        canonical="https://immaculatedrywallrepair.com/accessibility"
      />
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="bg-primary py-12 md:py-16 border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">Accessibility Statement</h1>
          <p className="text-white/70 mt-3 text-sm">Last updated: March 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm prose prose-slate max-w-none">
          <h2 className="font-display text-xl font-bold text-primary mt-0 mb-4">Our Commitment</h2>
          <p className="text-muted-foreground leading-relaxed">
            Immaculate Drywall LLC, doing business as Immaculate Drywall Repair ("we," "us," or "our"), is committed to ensuring that our website is accessible to all visitors, including people with disabilities. We strive to provide a positive experience for everyone and are actively working to improve the accessibility and usability of our website.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Standards We Follow</h2>
          <p className="text-muted-foreground leading-relaxed">
            We aim to conform to the <strong>Web Content Accessibility Guidelines (WCAG) 2.1 Level AA</strong> standards. These guidelines help make web content more accessible to people with a wide range of disabilities, including visual, auditory, physical, speech, cognitive, language, learning, and neurological disabilities.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">What We Do</h2>
          <p className="text-muted-foreground leading-relaxed">Our accessibility efforts include:</p>
          <ul className="text-muted-foreground space-y-2 mt-3 list-disc pl-6">
            <li>Using semantic HTML to ensure proper document structure and navigation</li>
            <li>Providing descriptive alt text for images</li>
            <li>Ensuring sufficient color contrast between text and background</li>
            <li>Making all interactive elements keyboard-accessible</li>
            <li>Using clear and readable fonts at appropriate sizes</li>
            <li>Designing responsive layouts that work on all devices and screen sizes</li>
            <li>Providing clear labels for form fields</li>
          </ul>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Known Limitations</h2>
          <p className="text-muted-foreground leading-relaxed">
            While we strive for full accessibility, some content may not yet be fully accessible. We are continuously working to identify and resolve accessibility issues. If you encounter any barriers, please let us know so we can address them promptly.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Alternative Ways to Reach Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have difficulty using any part of our website, we are happy to assist you directly. You can reach us by:
          </p>
          <ul className="text-muted-foreground space-y-2 mt-3 list-disc pl-6">
            <li>Calling us at <a href="tel:+17208852838" className="text-accent hover:underline">(720) 885-2838</a></li>
            <li>Emailing us at <a href="mailto:immaculate.drywall.llc@gmail.com" className="text-accent hover:underline">immaculate.drywall.llc@gmail.com</a></li>
          </ul>
          <p className="text-muted-foreground leading-relaxed mt-4">
            We are available Monday through Saturday and will do our best to respond to accessibility-related requests within two business days.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Feedback</h2>
          <p className="text-muted-foreground leading-relaxed">
            We welcome your feedback on the accessibility of our website. If you experience any accessibility barriers or have suggestions for improvement, please contact us:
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
