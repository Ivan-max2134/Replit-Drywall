import { CommonProblemsSection } from "./CommonProblemsSection";
import { GallerySection } from "./GallerySection";
import { ProcessSection } from "./ProcessSection";
import { WhyChooseUsSection } from "./WhyChooseUsSection";
import { ReviewsSection } from "./ReviewsSection";
import { CTASection } from "./CTASection";
import { HomepageServicesSection } from "./HomepageServicesSection";

export default function BelowFoldSections() {
  return (
    <>
      <CommonProblemsSection />
      <HomepageServicesSection />
      <GallerySection />
      <ProcessSection />
      <WhyChooseUsSection />
      <ReviewsSection />
      <CTASection />
    </>
  );
}
