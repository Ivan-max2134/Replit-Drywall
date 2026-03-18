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
      <div className="below-fold-section"><CommonProblemsSection /></div>
      <div className="below-fold-section"><HomepageServicesSection /></div>
      <div className="below-fold-section"><GallerySection /></div>
      <div className="below-fold-section"><ProcessSection /></div>
      <div className="below-fold-section"><WhyChooseUsSection /></div>
      <div className="below-fold-section"><ReviewsSection /></div>
      <div className="below-fold-section"><CTASection /></div>
    </>
  );
}
