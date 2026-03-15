import { Link } from "wouter";
import { SeoHead } from "@/components/SeoHead";
import { Phone, Mail, Shield, FileText, Trash2, PenLine } from "lucide-react";

export default function PrivacyRequest() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Privacy Data Request | Immaculate Drywall Repair – Lehi, Utah"
        description="Submit a privacy request to access, correct, or delete your personal data held by Immaculate Drywall Repair."
        canonical="https://immaculatedrywallrepair.com/privacy-request"
      />

      <div className="bg-primary py-12 md:py-16 border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">Privacy Request</h1>
          <p className="text-white/70 mt-3 text-sm">Exercise your data privacy rights</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-7 h-7 text-accent" />
            <h2 className="font-display text-2xl font-bold text-primary">Your Privacy Rights</h2>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-8">
            Immaculate Drywall LLC, doing business as Immaculate Drywall Repair, respects your privacy and your right to control your personal information. You may request access to, correction of, or deletion of any personal data we hold about you.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-muted/40 rounded-xl p-6 text-center">
              <FileText className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-display font-bold text-foreground mb-2">Access Your Data</h3>
              <p className="text-sm text-muted-foreground">Request a copy of the personal information we hold about you.</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-6 text-center">
              <PenLine className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-display font-bold text-foreground mb-2">Correct Your Data</h3>
              <p className="text-sm text-muted-foreground">Ask us to update or fix inaccurate personal information.</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-6 text-center">
              <Trash2 className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-display font-bold text-foreground mb-2">Delete Your Data</h3>
              <p className="text-sm text-muted-foreground">Request that we delete your personal data from our records.</p>
            </div>
          </div>

          <h2 className="font-display text-xl font-bold text-primary mb-4">How to Submit a Request</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            To submit a privacy request, please contact us using one of the methods below. Include your full name and enough detail so we can locate your information (for example, the email address or phone number you used when contacting us). We will respond to verified requests within 30 days.
          </p>

          <div className="bg-muted/40 rounded-xl p-6 space-y-4 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Email</p>
                <a href="mailto:immaculate.drywall.llc@gmail.com?subject=Privacy%20Request" className="text-accent hover:underline">immaculate.drywall.llc@gmail.com</a>
                <p className="text-xs text-muted-foreground mt-1">Include "Privacy Request" in the subject line</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Phone</p>
                <a href="tel:+17208852838" className="text-accent hover:underline">(720) 885-2838</a>
                <p className="text-xs text-muted-foreground mt-1">Monday – Saturday, 8:00 AM – 8:00 PM</p>
              </div>
            </div>
          </div>

          <h2 className="font-display text-xl font-bold text-primary mb-4">What to Expect</h2>
          <ul className="text-muted-foreground space-y-3 list-disc pl-6 mb-8">
            <li>We may ask you to verify your identity before processing your request to protect your privacy.</li>
            <li>We will acknowledge your request within 5 business days.</li>
            <li>Most requests are completed within 30 days. If we need more time, we will notify you.</li>
            <li>There is no charge for submitting a privacy request.</li>
          </ul>

          <div className="mt-10 pt-8 border-t border-border flex flex-wrap gap-6">
            <Link href="/privacy-policy" className="text-accent font-semibold hover:underline text-sm">Privacy Policy</Link>
            <Link href="/cookie-policy" className="text-accent font-semibold hover:underline text-sm">Cookie Policy</Link>
            <Link href="/" className="text-accent font-semibold hover:underline text-sm">&larr; Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
