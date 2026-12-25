import type { Metadata } from "next";
import { CONTACT, LOCATION, MAP_URL, SITE, SITE_INDEXABLE, guidePath, siteUrl } from "@/lib/site";
import { APPOINTMENT_HREF } from "@/lib/booking/entry";
import type { Article, Service } from "@/lib/site/types";

const siteName = SITE.brand ?? SITE.practitioner;
export const DEFAULT_DESCRIPTION = LOCATION
  ? `${SITE.practitioner} offers therapy for adults, teens and children from age five in ${LOCATION}. Ask about online sessions, fees and medical aid.`
  : SITE.introduction;
export const PRACTICE_TITLE = SITE.address ? `${SITE.role} in ${SITE.address.city}` : SITE.role;

export function pageMeta(path: string, title: string, description: string, extra: Metadata = {}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_ZA", siteName, title, description, url: path, images: ["/opengraph-image"] },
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
    name: siteName,
    url: siteUrl(),
    description: SITE.introduction,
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
      areaServed: [address.suburb, address.city],
      hasMap: MAP_URL,
    }),
    ...(CONTACT.phone && { telephone: CONTACT.phone.href.slice(4) }),
    ...(SITE.email && { email: SITE.email }),
    employee: {
      "@type": "Person",
      "@id": abs("/about#psychologist"),
      name: SITE.practitioner,
      jobTitle: SITE.role,
      url: abs("/about"),
      knowsLanguage: SITE.languageNames,
      ...(SITE.portrait && { image: abs(SITE.portrait.src) }),
    },
  };
}

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#website"),
  name: siteName,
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
  ...(LOCATION && { areaServed: LOCATION }),
  availableChannel: { "@type": "ServiceChannel", serviceUrl: abs(service.enquiry ? "/contact" : APPOINTMENT_HREF), availableLanguage: SITE.languageNames },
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
