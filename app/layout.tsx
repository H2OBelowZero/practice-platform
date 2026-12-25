import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import { SITE, SITE_INDEXABLE, siteUrl } from "@/lib/site";
import { DEFAULT_DESCRIPTION, PRACTICE_TITLE } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: `${PRACTICE_TITLE} | ${SITE.brand ?? SITE.practitioner}`, template: `%s | ${SITE.brand ?? SITE.practitioner}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE.brand ?? SITE.practitioner,
  openGraph: { type: "website", locale: "en_ZA", siteName: SITE.brand ?? SITE.practitioner, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  robots: { index: SITE_INDEXABLE, follow: SITE_INDEXABLE },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: SITE.palette.canvas };

// Next stamps the per-request CSP nonce on its scripts during server rendering.
export const dynamic = "force-dynamic";

const palette = Object.fromEntries(Object.entries(SITE.palette).map(([token, color]) => [`--practice-${token}`, color])) as CSSProperties;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA" style={palette} data-brand={SITE.brand ? "sinawe" : undefined}>
      <body>{children}</body>
    </html>
  );
}
