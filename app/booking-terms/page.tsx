import { APPOINTMENT_HREF } from "@/lib/booking/entry";
import Link from "@/components/ui/navigation-link";
import { pageMeta } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/lib/cx";

const description = "What to check when you book, change or cancel a session.";
export const metadata = pageMeta("/booking-terms", "Booking and cancellation terms", description);

export default function BookingTermsPage() {
  return (
    <SiteShell>
      <PageIntro title="Booking and cancellation terms">{description}</PageIntro>
      <div className={cx(CONTAINER, "py-10 sm:py-14")}>
        <div className="grid max-w-2xl gap-7">
          <section>
            <h2 className="text-2xl">Before you confirm</h2>
            <p className="mt-2 text-ink-muted">Review the session fee, notice period and any late cancellation or missed appointment fee on the confirmation screen. It also shows whether the practice needs to review your request before it is confirmed.</p>
          </section>
          <section>
            <h2 className="text-2xl">If you need to change a booking</h2>
            <p className="mt-2 text-ink-muted">Use the <Link href="/login" className="underline">client portal</Link> to change or cancel an eligible appointment. For other bookings, follow the instructions in your confirmation or <Link href="/contact" className="underline">contact the practice</Link>.</p>
          </section>
          <div><LinkButton href={APPOINTMENT_HREF}>Arrange an appointment</LinkButton></div>
        </div>
      </div>
    </SiteShell>
  );
}
