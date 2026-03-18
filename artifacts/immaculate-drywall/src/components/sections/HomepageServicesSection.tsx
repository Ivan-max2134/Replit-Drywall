import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { m } from "framer-motion";
import { serviceCategories, mainServices } from "@/data/services";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// Short display labels for tabs as specified in task
const tabLabels: Record<string, string> = {
  "drywall-repair": "Drywall Repair",
  "texture-finishing": "Texture & Finishing",
  "drywall-installation": "Installation",
  "painting": "Painting",
};

export function HomepageServicesSection() {
  const [activeTab, setActiveTab] = useState(serviceCategories[0].slug);

  const activeCategory = serviceCategories.find((c) => c.slug === activeTab)!;
  const activeServices = mainServices.filter((s) => s.categorySlug === activeTab);

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        {/* Heading */}
        <m.div
          variants={variants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-accent font-bold uppercase tracking-widest text-xs mb-3">
            What We Do
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From small hole patches to full-room installations — third-generation craftsmanship across every service we offer.
          </p>
        </m.div>

        {/* Tab buttons */}
        <m.div
          variants={variants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Service categories"
        >
          {serviceCategories.map((cat) => (
            <button
              key={cat.slug}
              role="tab"
              aria-selected={activeTab === cat.slug}
              aria-controls={`tab-panel-${cat.slug}`}
              onClick={() => setActiveTab(cat.slug)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeTab === cat.slug
                  ? "bg-accent text-white shadow-lg shadow-accent/20"
                  : "bg-white border border-border text-foreground/70 hover:border-accent hover:text-accent"
              }`}
            >
              {tabLabels[cat.slug] ?? cat.title}
            </button>
          ))}
        </m.div>

        {/* Tab panel */}
        <div
          id={`tab-panel-${activeCategory.slug}`}
          role="tabpanel"
          aria-label={tabLabels[activeCategory.slug] ?? activeCategory.title}
        >
          {/* Category description */}
          <m.p
            key={activeCategory.slug + "-desc"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {activeCategory.shortDescription}
          </m.p>

          {/* Service cards using Card UI component */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {activeServices.map((svc, idx) => (
              <m.div
                key={svc.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group"
              >
                <Card className="h-full flex flex-col hover:shadow-md hover:border-accent/20 transition-all">
                  <CardHeader className="pb-3">
                    <CardTitle className="font-display text-lg font-bold text-primary group-hover:text-accent transition-colors">
                      {svc.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pt-0">
                    <CardDescription className="text-sm leading-relaxed">
                      {svc.shortDescription}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Link
                      href={`/services/${svc.categorySlug}`}
                      className="inline-flex items-center gap-1.5 text-accent text-sm font-bold hover:gap-2.5 transition-all"
                    >
                      Learn More <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </CardFooter>
                </Card>
              </m.div>
            ))}
          </div>

          {/* View all link */}
          <div className="text-center mt-10">
            <Link
              href={`/services/${activeCategory.slug}`}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors shadow-lg"
            >
              View All {tabLabels[activeCategory.slug] ?? activeCategory.title} Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
