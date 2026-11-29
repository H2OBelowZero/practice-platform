import { sage } from "./palettes";
import type { SiteProfile } from "./types";

/** Copy this profile to onboard a practice. It contains fictional details and is never indexable. */
export const example = {
  practitioner: "Example Practice",
  role: "Clinical psychology",
  headline: "A place to start a conversation",
  introduction: "Individual therapy and appointment information for a private practice.",
  biography: ["Add the practitioner’s approved biography, experience and therapeutic approach here."],
  payment: "Ask the practice to confirm the fee and payment options before booking.",
  languageNames: ["English"],
  guides: [],
  services: [{
    slug: "individual-therapy",
    title: "Individual therapy",
    summary: "One-to-one appointments with a psychologist.",
    focus: "You and the psychologist can talk about what brings you to therapy and what you would like to work towards.",
    firstVisit: "Your first appointment is a chance to ask questions and discuss next steps.",
    format: "See the booking calendar for current options.",
    featured: true,
  }],
  articles: [],
  palette: sage,
} satisfies SiteProfile;
