import { lazy, Suspense } from "react";
import { SeoHead } from "@/components/SeoHead";
import { LocalBusinessSchema } from "@/components/LocalBusinessSchema";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";

const BelowFoldSections = lazy(
  () => import("@/components/sections/BelowFoldSections"),
);

export default function Home() {
  return (
    <div className="w-full">
      <SeoHead
        title="Drywall Repair in Utah County & Salt Lake City | Immaculate Drywall"
        description="Professional drywall repair in Salt Lake City and surrounding areas. Hole repair, ceiling repair, water damage repair, and same-day drywall service."
        canonical="https://immaculatedrywallrepair.com/"
      />
      <LocalBusinessSchema />
      <HeroSection />
      <TrustBar />
      <Suspense fallback={null}>
        <BelowFoldSections />
      </Suspense>
    </div>
  );
}
