export type Service = {
  slug: string;
  title: string;
  summary: string;
  focusTitle?: string;
  focus: string;
  firstVisit: string;
  format: string;
  featured?: boolean;
  enquiry?: boolean;
  legacyIds?: readonly string[];
};

export type LanguageGuide = {
  slug: string;
  lang: string;
  name: string;
  title: string;
  introduction: string;
  servicesTitle: string;
  services: string;
  appointmentsTitle: string;
  appointments: string;
  contactLabel: string;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  sections: readonly { title: string; body: string }[];
};

export type Palette = {
  canvas: string;
  surface: string;
  inset: string;
  border: string;
  inputBorder: string;
  ink: string;
  muted: string;
  primaryTint: string;
  primarySoft: string;
  onDark: string;
  primaryMid: string;
  primary: string;
  primaryHover: string;
  dark: string;
  darkest: string;
  accentTint: string;
  accentSoft: string;
  accent: string;
  accentStrong: string;
  accentInk: string;
};

export type SiteProfile = {
  brand?: "Sinawe Psychology";
  practitioner: string;
  role: string;
  headline: string;
  introduction: string;
  biography: readonly string[];
  credentials?: readonly string[];
  portrait?: { src: string; width: number; height: number };
  textileAccent?: "xhosa-inspired";
  address?: { street: string; suburb: string; city: string; region: string; postalCode?: string };
  phone?: string;
  whatsApp?: string;
  email?: string;
  hours?: string;
  payment: string;
  languageNames: readonly string[];
  guides: readonly LanguageGuide[];
  services: readonly Service[];
  articles: readonly Article[];
  faqs?: readonly { q: string; a: string }[];
  palette: Palette;
};
