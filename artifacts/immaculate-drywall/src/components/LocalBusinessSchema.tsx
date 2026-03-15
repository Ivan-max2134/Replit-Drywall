export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": "#business",
    name: "Immaculate Drywall Repair",
    legalName: "Immaculate Drywall LLC",
    description:
      "Professional drywall repair, texture matching, and interior painting serving Utah County and Salt Lake County. Same-day service available. Licensed & insured with 10+ years experience.",
    telephone: "+1-720-885-2838",
    email: "immaculate.drywall.llc@gmail.com",
    url: "https://immaculatedrywallrepair.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lehi",
      addressRegion: "UT",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 40.3916,
      longitude: -111.8508,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Utah County, Utah" },
      { "@type": "AdministrativeArea", name: "Salt Lake County, Utah" },
    ],
    serviceType: [
      "Drywall Repair",
      "Drywall Hole Repair",
      "Water Damage Drywall Repair",
      "Texture Matching",
      "Ceiling Repair",
      "Interior Painting",
      "Drywall Hanging",
      "Trim Repair",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "20:00",
      },
    ],
    priceRange: "$$",
    image:
      "https://immaculatedrywallrepair.com/images/schema-photo.webp",
    founder: {
      "@type": "Person",
      name: "Ivan Johnson",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface FaqItem {
  question: string;
  answer: string;
}

interface HowToStep {
  name: string;
  text: string;
}

export function HowToSchema({
  name,
  description,
  steps,
  totalTime,
}: {
  name: string;
  description: string;
  steps: HowToStep[];
  totalTime?: string;
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
  if (totalTime) schema.totalTime = totalTime;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FaqSchema({ faqs }: { faqs: FaqItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
