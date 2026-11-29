import type { Metadata } from "next";
import { CONTACT, LOCATION, SITE, SITE_INDEXABLE, guidePath, siteUrl } from "@/lib/site";
import type { Article, Service } from "@/lib/site/types";

export const DEFAULT_DESCRIPTION = SITE.introduction;
export const PRACTICE_TITLE = LOCATION ? `${SITE.role} in ${LOCATION}` : SITE.role;

export function pageMeta(path: string, title: string, description: string, extra: Metadata = {}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_ZA", siteName: SITE.practitioner, title, description, url: path, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
    ...extra,
    ...(!SITE_INDEXABLE && { robots: { index: false, follow: false } }),
  };
}

const abs = (path: string) => `${siteUrl()}${path}`;

export function languageAlternates(path: string) {
  return {
    canonical: path,
    languages: {
      "en-ZA": "/languages",
      "x-default": "/languages",
      ...Object.fromEntries(SITE.guides.map(({ lang, slug }) => [lang, guidePath(slug)])),
    },
  };
}

export function practiceSchema() {
  const address = SITE.address;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": abs("/#practice"),
    name: SITE.practitioner,
    url: siteUrl(),
    description: DEFAULT_DESCRIPTION,
    image: abs(SITE.portrait?.src ?? "/opengraph-image"),
    ...(address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: address.street,
        addressLocality: address.city,
        ...(address.postalCode && { postalCode: address.postalCode }),
        addressRegion: address.region,
        addressCountry: "ZA",
      },
      areaServed: [address.city, address.region],
    }),
    ...(CONTACT.phone && { telephone: CONTACT.phone.href.slice(4) }),
    ...(SITE.email && { email: SITE.email }),
    availableLanguage: SITE.languageNames,
    founder: { "@type": "Person", name: SITE.practitioner, jobTitle: SITE.role },
  };
}

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#website"),
  name: SITE.practitioner,
  url: siteUrl(),
  inLanguage: "en-ZA",
  publisher: { "@id": abs("/#practice") },
});

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
});

export const serviceSchema = (service: Service, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.title,
  description: service.summary,
  url: abs(path),
  provider: { "@id": abs("/#practice") },
  availableChannel: { "@type": "ServiceChannel", serviceUrl: abs(service.enquiry ? "/contact" : "/book"), availableLanguage: SITE.languageNames },
});

export const articleSchema = (article: Article, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: article.title,
  description: article.description,
  inLanguage: "en-ZA",
  mainEntityOfPage: abs(path),
  publisher: { "@id": abs("/#practice") },
});
