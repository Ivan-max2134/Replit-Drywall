import { SeoHead } from "@/components/SeoHead";
import { LocalBusinessSchema } from "@/components/LocalBusinessSchema";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { CommonProblemsSection } from "@/components/sections/CommonProblemsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <div className="w-full">
      <SeoHead
        title="Drywall Repair Salt Lake City | Immaculate Drywall Repair"
        description="Professional drywall repair in Salt Lake City and surrounding areas. Hole repair, ceiling repair, water damage repair, and same-day drywall service."
        canonical="https://immaculatedrywallrepair.com/"
      />
      <LocalBusinessSchema />
      <HeroSection />
      <TrustBar />
      <CommonProblemsSection />
      <GallerySection />
      <ProcessSection />
      <WhyChooseUsSection />
      <ReviewsSection />
      <CTASection />
    </div>
  );
}
