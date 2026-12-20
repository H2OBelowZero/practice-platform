import Link from "@/components/ui/navigation-link";
import { pageMeta } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { cx } from "@/lib/cx";

const description = "How the website handles appointment bookings, enquiries and sign-in.";
export const metadata = pageMeta("/privacy", "Website privacy", description);

export default function PrivacyPage() {
  return (
    <SiteShell>
      <PageIntro title="Website privacy">{description}</PageIntro>
      <div className={cx(CONTAINER, "py-10 sm:py-14")}>
        <div className="grid max-w-2xl gap-7">
          <section>
            <h2 className="text-2xl">Enquiries and bookings</h2>
            <p className="mt-2 text-ink-muted">The practice uses the contact details and scheduling preferences you share to reply and arrange your appointment. Booking online uses an account and records the session and time you select, along with your acceptance of the booking terms.</p>
          </section>
          <section>
            <h2 className="text-2xl">Your account and clinical information</h2>
            <p className="mt-2 text-ink-muted">The website uses cookies to keep you signed in. Use the <Link href="/login" className="underline">client portal</Link> for forms and documents requested by the practice. Ask the practice for a secure way to share any other clinical information.</p>
          </section>
          <section>
            <h2 className="text-2xl">Privacy questions</h2>
            <p className="mt-2 text-ink-muted"><Link href="/contact" className="underline">Contact the practice</Link> to ask how your information is handled, request access or ask for a correction. Existing clients can also make a request from the portal’s privacy page.</p>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
