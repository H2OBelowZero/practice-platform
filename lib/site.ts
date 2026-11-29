import "server-only";
import { example } from "./site/example";
import { nkala } from "./site/nkala";
import type { SiteProfile } from "./site/types";

const profiles: Record<string, SiteProfile> = { nkala, example };
const profileId = process.env.PRACTICE_SITE?.trim() || "nkala";

if (!Object.hasOwn(profiles, profileId)) {
  throw new Error(`Unknown PRACTICE_SITE "${profileId}". Choose a registered practice profile.`);
}

export const SITE = profiles[profileId];
export const SITE_INDEXABLE = profileId !== "example" && process.env.PRACTICE_SITE_NOINDEX !== "true";
export const LOCATION = SITE.address && `${SITE.address.suburb}, ${SITE.address.city}`;
export const ADDRESS = SITE.address && `${SITE.address.street}, ${LOCATION}`;
export const MAP_URL = ADDRESS && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

const phoneDigits = (value?: string) => {
  const number = value?.replace(/[ ()-]/g, "");
  return number && /^\+27[1-9]\d{8}$/.test(number) ? number : undefined;
};
const phone = phoneDigits(SITE.phone);
const whatsApp = phoneDigits(SITE.whatsApp);

export const CONTACT = {
  phone: phone && { href: `tel:${phone}`, label: SITE.phone! },
  whatsApp: whatsApp && `https://wa.me/${whatsApp.slice(1)}`,
  email: SITE.email && `mailto:${SITE.email}`,
};

export const NAV = [
  { href: "/practices", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/fees", label: "Fees" },
  { href: "/blog", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export const servicePath = (slug: string) => `/practices/${slug}`;
export const guidePath = (slug: string) => `/languages/${slug}`;
export const articlePath = (slug: string) => `/blog/${slug}`;

export const QUESTIONS = [
  { q: "What happens at the first appointment?", a: "You can discuss what brings you to the practice, what you hope to get from therapy and whether the service suits your needs. There is also time to ask about fees, confidentiality and what happens next." },
  { q: "Can I come to therapy if I am unsure what to say?", a: "Yes. You can start with a question, a recent experience or a general sense that something feels difficult. You can talk about what you feel ready to share." },
  { q: "Is therapy confidential?", a: "Your psychologist will explain how privacy works, when information may need to be shared, and how records are handled. You can ask about the limits of confidentiality before sharing personal information." },
  { q: "Do I need a referral?", a: "Contact the practice to ask whether your appointment needs a referral. If you plan to use medical aid, check your scheme’s requirements before booking." },
  { q: "What will I pay and how long is an appointment?", a: "The fees page lists the price and duration of sessions currently offered for online booking. For other services, ask the practice for a quote before confirming." },
  { q: "What if I need to cancel or reschedule?", a: "The notice period and any fee appear before you confirm an online booking. If you arranged your appointment with the practice, use the contact details in your confirmation." },
  { q: "What languages are available?", a: `The practice lists ${SITE.languageNames.join(", ")}. Tell the practice which language you prefer when arranging your appointment.` },
  ...(SITE.faqs ?? []),
];

/** The canonical origin also feeds the sitemap, structured data and social cards. */
export function siteUrl(): string {
  const url = process.env.APP_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}
