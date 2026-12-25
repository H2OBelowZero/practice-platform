import Link from "@/components/ui/navigation-link";
import { LOCATION, QUESTIONS } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { cx } from "@/lib/cx";

const description = LOCATION ? `What to expect when you see a psychologist in ${LOCATION}. Find answers about referrals, confidentiality, therapy fees and online appointments.` : "Answers about getting started, confidentiality, fees and booking.";
export const metadata = pageMeta("/faq", "Therapy and booking questions", description);

export default function FaqPage() {
  return (
    <SiteShell>
      <PageIntro title="Common questions about therapy">{description}</PageIntro>
      <div className={cx(CONTAINER, "py-10 sm:py-14")}>
        <div className="grid max-w-3xl gap-6">
          {QUESTIONS.map(({ q, a }) => (
            <section key={q} className="border-b border-line pb-6">
              <h2 className="text-xl">{q}</h2>
              <p className="mt-2 text-ink-muted">{a}</p>
            </section>
          ))}
          <section>
            <h2 className="text-xl">What if I need urgent help?</h2>
            <p className="mt-2 text-ink-muted">See <a href="#crisis-support" className="underline">urgent support</a> for help outside the appointment booking process.</p>
          </section>
        </div>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-medium">
          <Link href="/fees" className="underline">Fees and medical aid</Link>
          <Link href="/contact" className="underline">Contact the practice</Link>
        </p>
      </div>
    </SiteShell>
  );
}
