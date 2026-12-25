import { APPOINTMENT_HREF } from "@/lib/booking/entry";
import Link from "@/components/ui/navigation-link";
import { cx } from "@/lib/cx";
import { ADDRESS, CONTACT, NAV, SITE } from "@/lib/site";
import { getCrisisText } from "@/lib/practice";
import { SkipLink } from "@/components/ui/skip-link";
import { EmergencyNotice } from "@/components/ui/emergency-notice";
import { BrandWave, SinaweMark, Wordmark } from "@/components/shell/ornament";
import { SiteHeader } from "./site-header";
import { CONTAINER } from "./parts";

const FOOT_LINK = "text-sage-300 underline-offset-4 hover:text-white";

export async function SiteShell({ children, width }: { children: React.ReactNode; width?: "narrow" | "standard" }) {
  const crisis = await getCrisisText();
  return (
    <div className="site-shell flex min-h-dvh flex-col">
      <SkipLink />
      <SiteHeader name={SITE.practitioner} role={SITE.role} nav={NAV} services={SITE.services.map(({slug,title}) => ({ href: "/practices/" + slug, label: title, slug }))} branded={!!SITE.brand} />
      <main id="main" tabIndex={-1} className={cx("flex-1", width && "mx-auto w-full px-5 py-10 sm:px-8 lg:py-14", width === "narrow" && "max-w-xl", width === "standard" && "max-w-5xl")}>{children}</main>
      <div id="crisis-support" className={cx(CONTAINER, "scroll-mt-24 py-7")}><EmergencyNotice text={crisis} /></div>
      <footer className={cx("on-dark bg-sage-950 text-sage-300", SITE.brand && "site-footer")}>
        {SITE.brand && <BrandWave className="site-footer-wave" />}
        <div className={cx(CONTAINER, "relative flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-b border-white/15 py-6")}>
          <Link href="/" className="rounded-md no-underline" aria-label={SITE.brand ? "Sinawe Psychology home" : undefined}>
            {SITE.brand ? <SinaweMark dark /> : <Wordmark name={SITE.practitioner} tagline={SITE.role} dark />}
          </Link>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {NAV.map(({ href, label }) => <li key={href}><Link href={href} className="text-white no-underline hover:text-gold-200 hover:underline">{label}</Link></li>)}
            </ul>
          </nav>
          <Link href={APPOINTMENT_HREF} className="action-control inline-flex min-h-11 min-w-25 items-center justify-center rounded-xl border border-gold-200 bg-sage-700 px-5 font-semibold text-white no-underline hover:bg-sage-800 hover:text-white">Book</Link>
        </div>
        <div className={cx(CONTAINER, "relative grid gap-6 py-7 md:grid-cols-[1.2fr_1fr_1fr]")}>
          <div>
            <p className="text-sm font-semibold text-white">{SITE.practitioner} · {SITE.role}</p>
            {ADDRESS && <p className="mt-1 text-sm">{ADDRESS}</p>}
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
