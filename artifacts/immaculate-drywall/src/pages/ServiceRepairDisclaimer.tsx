import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { SeoHead } from "@/components/SeoHead";

export default function ServiceRepairDisclaimer() {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Service & Repair Disclaimer | Immaculate Drywall Repair"
        description="Service and repair disclaimer for Immaculate Drywall Repair. Learn about our estimate policies, texture and paint matching limitations, and workmanship warranty."
        canonical="https://immaculatedrywallrepair.com/service-repair-disclaimer"
      />
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="bg-primary py-12 md:py-16 border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">Service & Repair Disclaimer</h1>
          <p className="text-white/70 mt-3 text-sm">Last updated: March 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm prose prose-slate max-w-none">
          <p className="text-muted-foreground leading-relaxed">
            Immaculate Drywall LLC, doing business as Immaculate Drywall Repair ("we," "us," or "our"), is committed to delivering high-quality drywall repair services. The following disclaimer outlines important limitations, expectations, and policies related to our services. By requesting an estimate or hiring us for a project, you acknowledge and agree to the terms described below.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Estimate Accuracy</h2>
          <p className="text-muted-foreground leading-relaxed">
            Estimates provided online, over the phone, or through photos are based on the information available at the time and are intended as approximate projections. Final pricing may change after an in-person inspection of the property and the scope of work required. Factors such as the extent of damage, accessibility of the repair area, and the materials needed can all affect the final cost. A revised estimate will be provided before any additional work begins.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Texture Matching</h2>
          <p className="text-muted-foreground leading-relaxed">
            We take great care to match the existing wall and ceiling textures as closely as possible. However, an exact texture match cannot always be guaranteed. Variations in the original application technique, the age of existing textures, material differences, and the specific area of the wall or ceiling can all affect the final result. While we strive for a seamless finish, minor differences in texture may be visible in certain lighting conditions.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Paint Matching</h2>
          <p className="text-muted-foreground leading-relaxed">
            Paint color matching is influenced by many factors beyond our control, including lighting conditions, the number of previous paint layers, the age and fading of existing paint, and differences between paint batches. Even when using the same paint color and brand, slight variations in appearance may occur between the repaired area and the surrounding wall. For the best possible color match, we recommend repainting the entire wall or room after repairs are complete.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Hidden Damage</h2>
          <p className="text-muted-foreground leading-relaxed">
            Once drywall repairs begin, additional damage may be discovered behind or around the original repair area. This can include water damage, mold, pest damage, faulty framing, or deteriorated insulation that was not visible during the initial assessment. If hidden damage is found, we will inform you of the issue and provide a revised estimate before proceeding with any additional work. We are not responsible for pre-existing conditions that were concealed behind the wall surface.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Repair Limitations</h2>
          <p className="text-muted-foreground leading-relaxed">
            Drywall repairs address surface-level damage and restore the appearance and integrity of walls and ceilings. However, repairs cannot always prevent future cracks, nail pops, or joint separation caused by structural settling, foundation movement, temperature fluctuations, or building shift over time. If recurring damage is observed, we recommend consulting a structural engineer to address the underlying cause. Our repairs are not a substitute for structural remediation.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Scheduling & Appointment Timing</h2>
          <p className="text-muted-foreground leading-relaxed">
            We do our best to arrive at scheduled appointment times and complete projects within estimated timeframes. However, appointment timing may vary depending on prior job conditions, unexpected complications on earlier projects, material availability, weather conditions, and other factors outside our control. We will communicate any significant delays as soon as possible and work with you to reschedule if needed.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Workmanship Warranty</h2>
          <p className="text-muted-foreground leading-relaxed">
            Immaculate Drywall LLC provides a 3-month workmanship warranty on all labor performed. This warranty covers defects in our craftsmanship, including issues such as cracking, bubbling, or peeling of repaired areas that result from our work. The warranty does not cover:
          </p>
          <ul className="text-muted-foreground space-y-2 mt-3 list-disc pl-6">
            <li>Damage caused by water intrusion, leaks, or flooding</li>
            <li>Cracks or separation resulting from structural settling or foundation movement</li>
            <li>Damage caused by the homeowner, tenants, or third parties</li>
            <li>Normal wear and tear</li>
            <li>Issues arising from pre-existing conditions not addressed during the original repair</li>
          </ul>
          <p className="text-muted-foreground leading-relaxed mt-4">
            To make a warranty claim, please contact us within the 3-month warranty period with a description of the issue. We will assess the concern and, if covered, perform the necessary repair at no additional charge.
          </p>

          <h2 className="font-display text-xl font-bold text-primary mt-10 mb-4">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have questions about this disclaimer or our service policies, please contact us:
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
