import { BOOKING_DEMO, BOOKING_HREF } from "@/lib/booking/entry";
import { CopyEmail } from "./copy-email";
import Link from "@/components/ui/navigation-link";
import { ADDRESS, CONTACT, LOCATION, MAP_URL, SITE } from "@/lib/site";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/lib/cx";

const description = ADDRESS
  ? `Contact ${SITE.brand ?? SITE.practitioner} at ${ADDRESS}. Get directions or ask about therapy appointments, fees and online sessions.`
  : "Contact the practice about appointments, fees, access and how to get to your session.";
export const metadata = pageMeta("/contact", LOCATION ? `Appointments in ${LOCATION}` : "Contact the practice", description);

export default function Contact() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <PageIntro title={LOCATION ? `Psychology appointments in ${LOCATION}` : "Contact and appointments"}>Get in touch about availability, your preferred language or help choosing a service.</PageIntro>
      <div className={cx(CONTAINER, "grid gap-10 py-10 sm:py-14", ADDRESS && "md:grid-cols-[1.2fr_0.8fr]")}>
        <section>
          <h2 className="text-2xl">Arrange an appointment</h2>
          <p className="mt-3 max-w-prose text-ink-muted">{BOOKING_DEMO
            ? "Email the practice to request an appointment and confirm the fee. You can ask about meeting in person or online."
            : "See session options and prices online. If the service you need is missing from the booking page, contact the practice first."}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <LinkButton href={BOOKING_HREF} variant={BOOKING_DEMO ? "secondary" : "primary"}>{BOOKING_DEMO ? "Try the booking demo" : "See available sessions"}</LinkButton>
            {CONTACT.whatsApp && <a href={CONTACT.whatsApp} className="self-center font-semibold underline" rel="noreferrer">WhatsApp the practice</a>}
          </div>
          {(CONTACT.email || CONTACT.phone) && (
            <>
              <ul className="mt-6 space-y-2">
                {CONTACT.email && <li>Email <a href={CONTACT.email} className="break-all font-medium underline">{SITE.email}</a> <CopyEmail email={SITE.email!} /></li>}
                {CONTACT.phone && <li>Call <a href={CONTACT.phone.href} className="font-medium underline">{CONTACT.phone.label}</a></li>}
              </ul>
              <p className="mt-4 max-w-prose text-sm text-ink-muted">For an initial enquiry, share your name, a way to reach you and your scheduling preferences. Keep diagnoses, medical aid numbers and reports for the secure intake process. <Link href="/privacy" className="underline">Website privacy</Link></p>
            </>
          )}
        </section>
        {ADDRESS && MAP_URL && (
          <section className="rounded-card border border-line bg-surface p-6">
            <h2 className="text-2xl">Where is {SITE.brand ?? "the practice"}?</h2>
            <address className="mt-3 text-ink-muted not-italic">{ADDRESS}</address>
            {SITE.hours && <p className="mt-2 text-ink-muted">{SITE.hours}</p>}
            <p className="mt-3 text-ink-muted">Use the instructions in your appointment confirmation for the exact entrance.</p>
            <a href={MAP_URL} className="mt-4 inline-block font-semibold underline">Get directions</a>
          </section>
        )}
      </div>
    </SiteShell>
  );
}
