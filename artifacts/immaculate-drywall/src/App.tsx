import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { HelmetProvider } from "react-helmet-async";
import { LazyMotion, MotionConfig } from "framer-motion";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";

const loadMotionFeatures = () => import("@/lib/motionFeatures").then((m) => m.default);

const Toaster = lazy(() =>
  import("@/components/ui/toaster").then((m) => ({ default: m.Toaster })),
);

const Services = lazy(() => import("@/pages/Services"));
const Contact = lazy(() => import("@/pages/Contact"));
const About = lazy(() => import("@/pages/About"));
const FAQ = lazy(() => import("@/pages/FAQ"));
const ServiceAreas = lazy(() => import("@/pages/ServiceAreas"));
const DrywallRepair = lazy(() => import("@/pages/DrywallRepair"));
const DrywallHoleRepair = lazy(() => import("@/pages/DrywallHoleRepair"));
const CeilingDrywallRepair = lazy(() => import("@/pages/CeilingDrywallRepair"));
const DrywallCrackRepair = lazy(() => import("@/pages/DrywallCrackRepair"));
const WaterDamageDrywallRepair = lazy(() => import("@/pages/WaterDamageDrywallRepair"));
const SameDayDrywallRepair = lazy(() => import("@/pages/SameDayDrywallRepair"));
const DrywallRepairCost = lazy(() => import("@/pages/DrywallRepairCost"));
const CityPage = lazy(() => import("@/pages/CityPage"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const PrivacyPolicy = lazy(() => import("@/pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("@/pages/TermsOfService"));
const AccessibilityStatement = lazy(() => import("@/pages/AccessibilityStatement"));
const ServiceRepairDisclaimer = lazy(() => import("@/pages/ServiceRepairDisclaimer"));
const WhatToExpect = lazy(() => import("@/pages/WhatToExpect"));
const DrywallTextureMatching = lazy(() => import("@/pages/DrywallTextureMatching"));
const DrywallRepairLocation = lazy(() => import("@/pages/DrywallRepairLocation"));
const AdminGallery = lazy(() => import("@/pages/AdminGallery"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const CookiePolicy = lazy(() => import("@/pages/CookiePolicy"));
const PrivacyRequest = lazy(() => import("@/pages/PrivacyRequest"));
const ServicePage = lazy(() => import("@/pages/ServicePage"));
const SubServicePage = lazy(() => import("@/pages/SubServicePage"));
const NotFound = lazy(() => import("@/pages/not-found"));

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <Suspense fallback={<PageFallback />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/services" component={Services} />
          <Route path="/drywall-repair" component={DrywallRepair} />
          <Route path="/drywall-hole-repair" component={DrywallHoleRepair} />
          <Route path="/ceiling-drywall-repair" component={CeilingDrywallRepair} />
          <Route path="/drywall-crack-repair" component={DrywallCrackRepair} />
          <Route path="/water-damage-drywall-repair" component={WaterDamageDrywallRepair} />
          <Route path="/same-day-drywall-repair" component={SameDayDrywallRepair} />
          <Route path="/drywall-repair-cost" component={DrywallRepairCost} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/contact" component={Contact} />
          <Route path="/about" component={About} />
          <Route path="/faq" component={FAQ} />
          <Route path="/service-areas" component={ServiceAreas} />
          <Route path="/service-areas/:city" component={CityPage} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/terms-of-service" component={TermsOfService} />
          <Route path="/accessibility" component={AccessibilityStatement} />
          <Route path="/service-repair-disclaimer" component={ServiceRepairDisclaimer} />
          <Route path="/what-to-expect" component={WhatToExpect} />
          <Route path="/drywall-texture-matching" component={DrywallTextureMatching} />
          <Route path="/drywall-repair-lehi" component={DrywallRepairLocation} />
          <Route path="/drywall-repair-salt-lake-city" component={DrywallRepairLocation} />
          <Route path="/drywall-repair-utah-county" component={DrywallRepairLocation} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={BlogPost} />
          <Route path="/cookie-policy" component={CookiePolicy} />
          <Route path="/privacy-request" component={PrivacyRequest} />
          <Route path="/admin" component={AdminGallery} />
          <Route path="/services/:category/:subService" component={SubServicePage} />
          <Route path="/services/:category" component={ServicePage} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <HelmetProvider>
      <LazyMotion features={loadMotionFeatures}>
        <MotionConfig reducedMotion="user">
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Suspense fallback={null}>
            <Toaster />
          </Suspense>
        </MotionConfig>
      </LazyMotion>
    </HelmetProvider>
  );
}

export default App;
