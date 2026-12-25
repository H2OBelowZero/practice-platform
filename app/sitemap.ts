import type { MetadataRoute } from "next";
import { BOOKING_DEMO } from "@/lib/booking/entry";
import { SITE, SITE_INDEXABLE, articlePath, guidePath, servicePath, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_INDEXABLE) return [];
  const origin = siteUrl();
  const pages = ["/", "/practices", "/about", "/contact", "/fees", "/faq", "/languages", "/referrals", "/privacy", "/booking-terms"];
  if (!BOOKING_DEMO) pages.push("/book");
  if (SITE.articles.length) pages.push("/blog", ...SITE.articles.map(({ slug }) => articlePath(slug)));
  pages.push(...SITE.services.map(({ slug }) => servicePath(slug)), ...SITE.guides.map(({ slug }) => guidePath(slug)));
  return pages.map((path) => ({ url: `${origin}${path}` }));
}
