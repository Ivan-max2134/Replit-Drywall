import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";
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
import AdminGallery from "@/pages/AdminGallery";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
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
        <Route path="/admin" component={AdminGallery} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
