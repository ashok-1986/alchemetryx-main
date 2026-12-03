import { COMPANY } from "@/lib/constants";

/**
 * Organization schema. Verified facts only.
 * No address is emitted until COMPANY.ukAddress is confirmed. An empty
 * address field is better than a wrong one.
 */
const SITE = "https://alchemetryx.com";
const ORG_ID = `${SITE}/#organization`;

export function OrganizationJsonLd() {
  // No telephone: there is no public business number to publish.
  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: SITE,
    email: COMPANY.email,
    identifier: COMPANY.companyNumber,
    sameAs: [COMPANY.companiesHouseUrl, "https://www.linkedin.com/company/alchemetryx"],
    founder: { "@type": "Person", name: "Ashok Verma" },
  };

  if (COMPANY.ukAddress) {
    organization.address = {
      "@type": "PostalAddress",
      addressCountry: "GB",
      streetAddress: COMPANY.ukAddress,
    };
  }

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: COMPANY.name,
        inLanguage: "en-GB",
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "Service",
        "@id": `${SITE}/#service`,
        name: "Operational systems and automation",
        serviceType: "Business process automation",
        description:
          "We take one critical, high-friction workflow inside a growing business and rebuild it into an automated system that runs itself.",
        url: `${SITE}/how-we-work`,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "United Kingdom" },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
