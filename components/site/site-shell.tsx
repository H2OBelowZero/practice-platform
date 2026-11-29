import Link from "next/link";
import { cx } from "@/lib/cx";
import { ADDRESS, CONTACT, NAV, SITE } from "@/lib/site";
import { getCrisisText } from "@/lib/practice";
import { SkipLink } from "@/components/ui/skip-link";
import { EmergencyNotice } from "@/components/ui/emergency-notice";
import { Wordmark } from "@/components/shell/ornament";
import { SiteHeader } from "./site-header";
import { CONTAINER, TextileAccent } from "./parts";

const FOOT_LINK = "text-sage-300 underline-offset-4 hover:text-white";

export async function SiteShell({ children, narrow }: { children: React.ReactNode; narrow?: boolean }) {
  const crisis = await getCrisisText();
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <SiteHeader name={SITE.practitioner} role={SITE.role} nav={NAV} />
      <main id="main" tabIndex={-1} className={cx("flex-1", narrow && "page-enter mx-auto w-full max-w-xl px-5 py-10 sm:px-8 lg:py-14")}>{children}</main>
      <div id="crisis-support" className={cx(CONTAINER, "scroll-mt-24 py-7")}><EmergencyNotice text={crisis} /></div>
      <footer className="on-dark bg-sage-950 text-sage-300">
        <div className={cx(CONTAINER, "grid gap-8 py-10 md:grid-cols-[1.2fr_1fr_1fr]")}>
          <div>
            <TextileAccent className="mb-4" />
            <Wordmark name={SITE.practitioner} tagline={SITE.role} dark />
            {ADDRESS && <p className="mt-3 text-sm">{ADDRESS}</p>}
            {CONTACT.email && <a href={CONTACT.email} className={cx(FOOT_LINK, "mt-2 inline-block break-all text-sm")}>{SITE.email}</a>}
          </div>
          <nav aria-label="Patient information">
            <ul className="grid gap-2 text-sm">
              <li><Link href="/faq" className={FOOT_LINK}>Common questions</Link></li>
              <li><Link href="/languages" className={FOOT_LINK}>Consultation languages</Link></li>
              <li><Link href="/referrals" className={FOOT_LINK}>Professional referrals</Link></li>
            </ul>
          </nav>
          <nav aria-label="Practice policies">
            <ul className="grid gap-2 text-sm">
              <li><Link href="/privacy" className={FOOT_LINK}>Website privacy</Link></li>
              <li><Link href="/booking-terms" className={FOOT_LINK}>Booking terms</Link></li>
              <li><a href="#crisis-support" className={FOOT_LINK}>Urgent support</a></li>
            </ul>
          </nav>
        </div>
        {!!SITE.credentials?.length && <p className={cx(CONTAINER, "border-t border-white/10 py-4 text-sm")}>{SITE.credentials.join(" · ")}</p>}
      </footer>
    </div>
  );
}
