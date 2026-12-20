import { BOOKING_DEMO, BOOKING_HREF } from "@/lib/booking/entry";
import Link from "@/components/ui/navigation-link";
import { listPublicSessions } from "@/lib/booking/public-sessions";
import { durationLabel, formatLabel } from "@/lib/booking/labels";
import { formatZar } from "@/lib/money";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/lib/cx";

const description = "See current online booking fees and find out what to check with your medical aid.";
export const metadata = pageMeta("/fees", "Fees and medical aid", description);

export default async function FeesPage() {
  const sessions = await listPublicSessions();
  return (
    <SiteShell>
      <PageIntro title="Fees and medical aid">{description}</PageIntro>
      <div className={cx(CONTAINER, "grid gap-10 py-10 sm:py-14 md:grid-cols-[1.35fr_1fr]")}>
        <section>
          <h2 className="text-2xl">Sessions available to book online</h2>
          {sessions && sessions.length > 0 ? (
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {sessions.map((session) => (
                <div key={session.id} className="flex items-start justify-between gap-4 py-4">
                  <dt>
                    <Link href={BOOKING_DEMO ? BOOKING_HREF : `/book?type=${encodeURIComponent(session.id)}`} className="font-semibold underline">{session.name}</Link>
                    <div className="mt-1 text-sm text-ink-muted">{durationLabel(session.duration_min)} · {formatLabel(session.format)}</div>
                  </dt>
                  <dd className="shrink-0 font-semibold">{formatZar(session.fee_cents)}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-4 max-w-prose text-ink-muted">
              {sessions ? "There are no session fees listed for online booking right now." : "Current session fees could not be loaded."}{" "}
              <Link href="/contact" className="font-semibold underline">Ask the practice for a quote</Link>.
            </p>
          )}
        </section>
        <section className="self-start rounded-card border border-line bg-surface p-6">
          <h2 className="text-2xl">Paying for a session</h2>
          <p className="mt-3 text-ink-muted">{SITE.payment}</p>
          <p className="mt-3 text-ink-muted">Ask about fees for services that aren’t listed here. Review the <Link href="/booking-terms" className="underline">booking and cancellation terms</Link> before confirming.</p>
          <LinkButton className="mt-5" href="/contact" variant="secondary">Ask the practice</LinkButton>
        </section>
      </div>
    </SiteShell>
  );
}
