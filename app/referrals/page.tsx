import { CONTACT } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/lib/cx";

const description = "How to ask about availability, suitability and the secure referral process.";
export const metadata = pageMeta("/referrals", "Professional referrals", description);

export default function ReferralsPage() {
  return (
    <SiteShell>
      <PageIntro title="Professional referrals">{description}</PageIntro>
      <div className={cx(CONTAINER, "py-10 sm:py-14")}>
        <div className="max-w-2xl">
          <h2 className="text-2xl">Contact the practice first</h2>
          <p className="mt-3 text-lg text-ink-muted">Ask about the service, current availability and whether the practice can take the referral. For an assessment, start with a general question about scope.</p>
          <h2 className="mt-7 text-2xl">Arrange a secure handover</h2>
          <p className="mt-3 text-lg text-ink-muted">The practice can confirm what information is needed and how to send it securely. Keep patient identifiers, clinical notes and reports out of the initial email or message.</p>
          <LinkButton className="mt-7" href={CONTACT.email ?? "/contact"}>Contact the practice</LinkButton>
        </div>
      </div>
    </SiteShell>
  );
}
