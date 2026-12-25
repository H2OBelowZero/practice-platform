import Link from "@/components/ui/navigation-link";
import { SITE, LOCATION } from "@/lib/site";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, CtaBand, PageIntro, ServiceList } from "@/components/site/parts";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { cx } from "@/lib/cx";

const title = LOCATION ? `Psychology services in ${LOCATION}` : "Psychology services";
const description = LOCATION
  ? `Explore mental health support in ${LOCATION}. Ask about individual therapy, play therapy, couples counselling, DBT groups and assessments.`
  : SITE.introduction;
export const metadata = pageMeta("/practices", title, description);

export default function Practices() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/practices" }])} />
      <PageIntro title={title}>{description}</PageIntro>
      <div className={cx(CONTAINER, "py-10 sm:py-14")}>
        <ServiceList services={SITE.services} />
        <p className="mt-6 text-ink-muted">Read about <Link href="/fees" className="underline">fees</Link> or find answers to <Link href="/faq" className="underline">common questions</Link>.</p>
      </div>
      <CtaBand />
    </SiteShell>
  );
}
