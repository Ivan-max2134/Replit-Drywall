import { renderToString } from "react-dom/server";
import { HelmetProvider, HelmetServerState } from "react-helmet-async";
import { Router as WouterRouter, Switch, Route } from "wouter";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { LayoutSSR } from "@/components/LayoutSSR";
import { useSyncExternalStore } from "react";

import Home from "@/pages/Home";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import FAQ from "@/pages/FAQ";
import ServiceAreas from "@/pages/ServiceAreas";
import DrywallRepair from "@/pages/DrywallRepair";
import DrywallHoleRepair from "@/pages/DrywallHoleRepair";
import CeilingDrywallRepair from "@/pages/CeilingDrywallRepair";
import DrywallCrackRepair from "@/pages/DrywallCrackRepair";
import WaterDamageDrywallRepair from "@/pages/WaterDamageDrywallRepair";
import SameDayDrywallRepair from "@/pages/SameDayDrywallRepair";
import DrywallRepairCost from "@/pages/DrywallRepairCost";
import CityPage from "@/pages/CityPage";
import Gallery from "@/pages/Gallery";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import AccessibilityStatement from "@/pages/AccessibilityStatement";
import ServiceRepairDisclaimer from "@/pages/ServiceRepairDisclaimer";
import WhatToExpect from "@/pages/WhatToExpect";
import DrywallTextureMatching from "@/pages/DrywallTextureMatching";
import DrywallRepairLocation from "@/pages/DrywallRepairLocation";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import CookiePolicy from "@/pages/CookiePolicy";
import PrivacyRequest from "@/pages/PrivacyRequest";
import ServicePage from "@/pages/ServicePage";
import SubServicePage from "@/pages/SubServicePage";
import NotFound from "@/pages/not-found";
import { cityData } from "@/data/cityData";
import { blogPosts } from "@/data/blogPosts";
import { serviceCategories, subServices } from "@/data/services";

export const citySlugs = Object.keys(cityData);
export const blogSlugs = blogPosts.map((p) => p.slug);
export const categoryServiceSlugs = serviceCategories.map((c) => c.slug);
export const subServiceRoutes = subServices.map((s) => ({
  categorySlug: s.categorySlug,
  subSlug: s.slug,
}));

interface RenderResult {
  html: string;
  helmet: HelmetServerState;
}

function staticLocationHook(staticPath: string) {
  return function useStaticLocation() {
    const path = useSyncExternalStore(
      () => () => {},
      () => staticPath,
      () => staticPath,
    );
    const navigate = () => {};
    return [path, navigate] as [string, () => void];
  };
}

export function render(url: string): RenderResult {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <WouterRouter hook={staticLocationHook(url)}>
            <LayoutSSR>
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
                <Route path="/services/:category/:subService" component={SubServicePage} />
                <Route path="/services/:category" component={ServicePage} />
                <Route component={NotFound} />
              </Switch>
            </LayoutSSR>
          </WouterRouter>
        </MotionConfig>
      </LazyMotion>
    </HelmetProvider>
  );

  return { html, helmet: helmetContext.helmet! };
}
