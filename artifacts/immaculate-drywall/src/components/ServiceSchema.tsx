interface ServiceSchemaProps {
  serviceName: string;
  serviceDescription: string;
  serviceUrl: string;
}

export function ServiceSchema({ serviceName, serviceDescription, serviceUrl }: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description: serviceDescription,
    url: serviceUrl,
    provider: {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
      "@id": "#business",
      name: "Immaculate Drywall Repair",
      telephone: "+1-720-885-2838",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lehi",
        addressRegion: "UT",
        addressCountry: "US",
      },
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Utah County, Utah" },
      { "@type": "AdministrativeArea", name: "Salt Lake County, Utah" },
    ],
    serviceType: serviceName,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
