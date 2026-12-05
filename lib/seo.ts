// Search metadata and structured data (schema.org JSON-LD) for SitaraHub Exports.
// Everything here is built from lib/data.ts, so edits to industries flow through to search results.
import { INDUSTRIES, SITE, type Industry } from "./data";

export const ORG_ID = `${SITE.domain}/#organization`;
export const WEBSITE_ID = `${SITE.domain}/#website`;

export const DEFAULT_TITLE = "SitaraHub Exports | Merchant Exporter & Sourcing Agent in India";
export const DEFAULT_DESCRIPTION =
  "Merchant exporter and sourcing agent in India. We source, inspect and export products across 16 industries, from apparel to engineering parts, shipped worldwide.";

/** Share image for link previews (WhatsApp, LinkedIn, X, Slack). 1200x800 photo of a loaded container ship. */
export const OG_IMAGE = {
  url: "/assets/media/hero-ship-1200.jpg",
  width: 1200,
  height: 800,
  alt: "A loaded container ship carrying export cargo from India",
};

/** Open Graph fields every page shares. A page's own openGraph replaces the layout's, so spread this in. */
export const OG_BASE = {
  type: "website" as const,
  siteName: SITE.name,
  locale: "en_US",
  images: [OG_IMAGE],
};

/** "Apparel & textiles" -> "Apparel & Textiles" for search titles */
export const titleCase = (s: string) => s.replace(/\b[a-z]/g, (c) => c.toUpperCase());

export const SITE_KEYWORDS = [
  "export company in India",
  "Indian exporter",
  "merchant exporter India",
  "sourcing agent India",
  "buying agent India",
  "India sourcing company",
  "export from India",
  "import from India",
  "contract manufacturing India",
  "private label manufacturer India",
  "OEM manufacturing India",
  "India buying office",
  "global sourcing India",
  "pre-shipment inspection India",
  "FOB CIF exporter India",
  ...INDUSTRIES.map((i) => `${i.name.toLowerCase()} exporter India`),
];

export function industryKeywords(i: Industry) {
  const name = i.name.toLowerCase();
  return [
    `${name} exporter India`,
    `${name} sourcing agent India`,
    `${name} manufacturer India`,
    `${name} suppliers India`,
    `import ${name} from India`,
    ...i.families.map((f) => `${f.toLowerCase()} exporter India`),
  ];
}

/** Absolute URL for a site path */
export const abs = (path: string) => new URL(path, SITE.domain).toString();

/** Sitewide graph: the business and the website. Rendered once in the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE.name,
        legalName: SITE.legal_entity,
        url: abs("/"),
        logo: { "@type": "ImageObject", url: abs("/assets/brand/logo.png"), width: 457, height: 176 },
        image: abs(OG_IMAGE.url),
        description: DEFAULT_DESCRIPTION,
        email: SITE.email,
        telephone: SITE.phone,
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        areaServed: "Worldwide",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          name: SITE.contact_name,
          email: SITE.email,
          telephone: SITE.phone,
          areaServed: "Worldwide",
          availableLanguage: ["English"],
        },
        knowsAbout: [
          "Merchant exports",
          "Global sourcing",
          "Contract manufacturing",
          "Private label and OEM manufacturing",
          "Pre-shipment quality inspection",
          "Export documentation",
          "Sea freight",
          "Air freight",
          ...INDUSTRIES.map((i) => i.name),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Industries we source and export from India",
          itemListElement: INDUSTRIES.map((i) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: i.title, url: abs(`/industries/${i.slug}/`) },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: abs("/"),
        name: SITE.name,
        description: DEFAULT_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function faqGraph(faqs: readonly (readonly [string, string])[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function industryGraph(i: Industry) {
  const url = abs(`/industries/${i.slug}/`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: "Industries", item: abs("/#industries") },
          { "@type": "ListItem", position: 3, name: i.name, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: i.title,
        serviceType: `${i.name} sourcing and export`,
        description: i.lede,
        url,
        provider: { "@id": ORG_ID },
        areaServed: "Worldwide",
        audience: { "@type": "BusinessAudience", audienceType: i.buyers.join(", ") },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${i.name} product families`,
          itemListElement: i.families.map((f) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `${f} sourcing and export from India` },
          })),
        },
      },
    ],
  };
}
