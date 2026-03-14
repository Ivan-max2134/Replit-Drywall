import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { SeoHead } from "@/components/SeoHead";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Terms of Service | Immaculate Drywall Repair"
        description="Terms of service for the Immaculate Drywall Repair website. Review acceptable use, disclaimers, and limitations of liability."
        canonical="https://immaculatedrywallrepair.com/terms-of-service"
      />
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="bg-primary py-12 md:py-16 border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">Terms of Service</h1>
          <p className="text-white/70 mt-3 text-sm">Last updated: March 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm prose prose-slate max-w-none">
          <p className="text-muted-foreground leading-relaxed">
            Welcome to the Immaculate Drywall LLC, doing business as Immaculate Drywall Repair ("we," "us," or "our"), website. By accessing or using this website, you agree to be bound by these Terms of Service. If you do not agree, please do not use this website.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Use of This Website</h2>
          <p className="text-muted-foreground leading-relaxed">
            This website is provided for informational purposes and to facilitate communication regarding drywall repair services. You agree to use this website only for lawful purposes and in accordance with these Terms. You may not:
          </p>
          <ul className="text-muted-foreground space-y-2 mt-3 list-disc pl-6">
            <li>Use the website in any way that violates applicable local, state, or federal laws</li>
            <li>Submit false, misleading, or fraudulent information through our forms</li>
            <li>Attempt to gain unauthorized access to any part of the website or its systems</li>
            <li>Interfere with the proper functioning of the website</li>
            <li>Use automated tools to scrape, harvest, or collect information from the website</li>
          </ul>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Service Estimates & Pricing</h2>
          <p className="text-muted-foreground leading-relaxed">
            All estimates provided through this website, by phone, or in person are non-binding and subject to change upon on-site inspection of the work required. Final pricing is determined at the time of service and may differ from initial estimates. Our minimum service call is $100.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Intellectual Property</h2>
          <p className="text-muted-foreground leading-relaxed">
            All content on this website — including text, images, logos, and design — is the property of Immaculate Drywall LLC or its content providers and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from this content without our express written permission.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Gallery & Photos</h2>
          <p className="text-muted-foreground leading-relaxed">
            Before and after photos shown on this website represent actual work completed by Immaculate Drywall LLC. Results may vary based on the specific conditions of each project. Photos are provided to illustrate our capabilities and should not be taken as a guarantee of identical results.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Disclaimer of Warranties</h2>
          <p className="text-muted-foreground leading-relaxed">
            This website is provided on an "as is" and "as available" basis without warranties of any kind, either express or implied. Immaculate Drywall LLC does not warrant that the website will be uninterrupted, error-free, or free of viruses or other harmful components. We make no representations about the accuracy or completeness of the content on this website.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Limitation of Liability</h2>
          <p className="text-muted-foreground leading-relaxed">
            To the fullest extent permitted by law, Immaculate Drywall LLC, its owner, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of this website. Our total liability for any claim related to this website shall not exceed $100.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Indemnification</h2>
          <p className="text-muted-foreground leading-relaxed">
            You agree to indemnify and hold harmless Immaculate Drywall LLC, its owner, employees, and agents from any claims, damages, or expenses arising from your use of this website or violation of these Terms.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Third-Party Links</h2>
          <p className="text-muted-foreground leading-relaxed">
            This website may contain links to third-party websites or services. We are not responsible for the content, privacy practices, or availability of those sites. Linking to a third-party site does not imply endorsement.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Governing Law</h2>
          <p className="text-muted-foreground leading-relaxed">
            These Terms of Service shall be governed by and construed in accordance with the laws of the State of Utah, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be resolved in the courts of Utah County, Utah.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Changes to These Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            We reserve the right to update these Terms of Service at any time. Changes will be posted on this page with an updated "Last updated" date. Your continued use of the website after changes are posted constitutes acceptance of the revised Terms.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have questions about these Terms of Service, please contact us:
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
