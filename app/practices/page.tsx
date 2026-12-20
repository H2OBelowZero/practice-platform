import Link from "@/components/ui/navigation-link";
import { SITE, LOCATION } from "@/lib/site";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, CtaBand, PageIntro, ServiceList } from "@/components/site/parts";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { cx } from "@/lib/cx";

export const metadata = pageMeta("/practices", LOCATION ? `Psychology services in ${LOCATION}` : "Psychology services", SITE.introduction);

export default function Practices() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/practices" }])} />
      <PageIntro title="Psychology services">{SITE.introduction}</PageIntro>
      <div className={cx(CONTAINER, "py-10 sm:py-14")}>
        <ServiceList services={SITE.services} />
        <p className="mt-6 text-ink-muted">Read about <Link href="/fees" className="underline">fees</Link> or find answers to <Link href="/faq" className="underline">common questions</Link>.</p>
      </div>
      <CtaBand />
    </SiteShell>
  );
}
