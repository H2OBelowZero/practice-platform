import { BOOKING_DEMO } from "@/lib/booking/entry";
import Link from "@/components/ui/navigation-link";
import { listPublicSessions } from "@/lib/booking/public-sessions";
import { durationLabel, formatLabel } from "@/lib/booking/labels";
import { formatZar } from "@/lib/money";
import { SITE, LOCATION } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/lib/cx";

const description = LOCATION
  ? `Check therapy fees at ${SITE.brand ?? SITE.practitioner} in ${LOCATION}. Find out what to ask your medical aid about cover, pre-authorisation and co-payments.`
  : "See current session fees and find out what to check with your medical aid.";
export const metadata = pageMeta("/fees", "Psychologist fees and medical aid", description);

export default async function FeesPage() {
  const sessions = await listPublicSessions();
  return (
    <SiteShell>
      <PageIntro title="Psychologist fees and medical aid">{description}</PageIntro>
      <div className={cx(CONTAINER, "grid gap-10 py-10 sm:py-14 md:grid-cols-[1.35fr_1fr]")}>
        <section>
          <h2 className="text-2xl">How much does a therapy session cost?</h2>
          {sessions && sessions.length > 0 ? (
            <table className="mt-4 w-full text-left">
              <caption className="sr-only">Therapy session fees in South African rand</caption>
              <thead><tr className="border-b border-line">
                <th scope="col" className="py-3">Session</th>
                <th scope="col" className="py-3 text-right">Fee</th>
              </tr></thead>
              <tbody>
                {sessions.map((session) => (
                  <tr key={session.id} className="border-b border-line">
                    <th scope="row" className="py-4 pr-3 font-semibold">
                      {BOOKING_DEMO ? session.name : <Link href={`/book?type=${encodeURIComponent(session.id)}`} className="underline">{session.name}</Link>}
                      <div className="mt-1 text-sm font-normal text-ink-muted">{durationLabel(session.duration_min)} · {formatLabel(session.format)}</div>
                    </th>
                    <td className="whitespace-nowrap text-right font-semibold">{formatZar(session.fee_cents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="mt-4 max-w-prose text-ink-muted">
              {sessions ? "There are no session fees listed for online booking right now." : "Current session fees could not be loaded."}{" "}
              <Link href="/contact" className="font-semibold underline">Ask the practice for a quote</Link>.
            </p>
          )}
        </section>
        <section className="self-start rounded-card border border-line bg-surface p-6">
          <h2 className="text-2xl">Can I use medical aid?</h2>
          <p className="mt-3 text-ink-muted">{SITE.payment}</p>
          <p className="mt-3 text-ink-muted">Ask about fees for services that aren’t listed here. Review the <Link href="/booking-terms" className="underline">booking and cancellation terms</Link> before confirming.</p>
          <LinkButton className="mt-5" href="/contact" variant="secondary">Ask the practice</LinkButton>
        </section>
      </div>
    </SiteShell>
  );
}
