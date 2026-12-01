import Link from "next/link";
import { requireRole } from "@/lib/auth/session";
import { getCrisisText, getPractice } from "@/lib/practice";
import { portalNav } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { SkipLink } from "@/components/ui/skip-link";
import { EmergencyNotice } from "@/components/ui/emergency-notice";
import { NavLinks } from "@/components/shell/nav-links";
import { SignOutButton } from "@/components/shell/sign-out";
import { SinaweMark, Wordmark } from "@/components/shell/ornament";

// Settings sits beside Sign out in the header (the four main links stay the only items of the main navigation).
const SettingsLink = () => (
  <Link href="/portal/settings" className="inline-flex min-h-11 items-center rounded-xl px-3 font-medium text-ink no-underline hover:bg-sunk hover:text-ink">Settings</Link>
);

export const metadata = { robots: { index: false, follow: false } };

// The layout gates the portal, but is NOT the authorisation: every page and server action under /portal calls requireRole itself (R26).
export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  await requireRole(["patient", "guardian"]);
  const [practice, crisis] = await Promise.all([getPractice(), getCrisisText()]);
  const items = portalNav();

  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <header className="site-workspace-header no-print sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <Link href="/portal" aria-label={SITE.brand ? "Sinawe Psychology client portal" : undefined} className="min-w-0 no-underline">{SITE.brand ? <SinaweMark /> : <Wordmark name={practice?.name ?? "Practice"} tagline="Your care, your space" className="text-[0.95rem]" />}</Link>
          <div className="hidden items-center gap-2 lg:flex">
            <NavLinks items={items} variant="top" label="Main" />
            <SettingsLink />
            <SignOutButton className="w-auto" />
          </div>
          <div className="flex items-center gap-2 lg:hidden"><SettingsLink /><SignOutButton className="w-auto" /></div>
        </div>
      </header>
      <div className="has-bottom-nav flex-1">
        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-8 lg:py-12">{children}</main>
        <footer className="no-print mx-auto w-full max-w-4xl px-4 pb-8 sm:px-8">
          <EmergencyNotice text={crisis} />
          <p className="mt-4 text-sm"><Link href="/portal/privacy">Privacy and consent</Link></p>
        </footer>
      </div>
      <div className="no-print on-dark fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-sage-900 pb-[env(safe-area-inset-bottom)] lg:hidden">
        <NavLinks items={items} variant="bottom" label="Main (phone)" />
      </div>
    </div>
  );
}
