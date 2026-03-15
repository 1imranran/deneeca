import type { FaqItem } from "@/data/faqs";
import type { District } from "@/data/districts";
import { absoluteUrl, siteConfig } from "@/lib/site";

type Thing = Record<string, unknown>;

export function createBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HVACBusiness"],
    name: siteConfig.name,
    image: absoluteUrl("/og-image.jpg"),
    url: siteConfig.domain,
    telephone: siteConfig.phoneDisplay,
    areaServed: siteConfig.serviceArea,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      addressCountry: siteConfig.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneDisplay,
      contactType: "customer service",
      areaServed: siteConfig.serviceArea,
      availableLanguage: ["Turkish"],
    },
  } satisfies Thing;
}

export function createFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  } satisfies Thing;
}

export function createDistrictSchema(district: District) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${district.name} ECA Kombi Servisi`,
    provider: {
      "@type": ["LocalBusiness", "HVACBusiness"],
      name: siteConfig.name,
      telephone: siteConfig.phoneDisplay,
    },
    areaServed: {
      "@type": "City",
      name: district.name,
    },
    description: district.shortDescription,
    url: absoluteUrl(`/hizmet-bolgeleri/${district.slug}`),
  } satisfies Thing;
}

export function JsonLd({ data }: { data: Thing | Thing[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
