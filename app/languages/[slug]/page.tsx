import Link from "@/components/ui/navigation-link";
import { notFound } from "next/navigation";
import { SITE, guidePath } from "@/lib/site";
import { languageAlternates, pageMeta } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/lib/cx";

type Props = { params: Promise<{ slug: string }> };
const findGuide = (slug: string) => SITE.guides.find((guide) => guide.slug === slug);

export async function generateMetadata({ params }: Props) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();
  const path = guidePath(guide.slug);
  return pageMeta(path, guide.title, guide.introduction, { alternates: languageAlternates(path) });
}

export default async function LanguageGuidePage({ params }: Props) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();
  return (
    <SiteShell>
      <div lang={guide.lang}>
        <PageIntro title={guide.title}>{guide.introduction}</PageIntro>
        <div className={cx(CONTAINER, "grid gap-6 py-10 sm:py-14")}>
          <section className="max-w-2xl"><h2 className="text-2xl">{guide.servicesTitle}</h2><p className="mt-2 text-ink-muted">{guide.services}</p></section>
          <section className="max-w-2xl"><h2 className="text-2xl">{guide.appointmentsTitle}</h2><p className="mt-2 text-ink-muted">{guide.appointments}</p></section>
          <div><LinkButton href="/contact">{guide.contactLabel}</LinkButton></div>
          <nav aria-label="Language" lang="en-ZA" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/languages" hrefLang="en-ZA" className="font-semibold underline">English</Link>
            {SITE.guides.filter((other) => other !== guide).map((other) => (
              <Link key={other.slug} href={guidePath(other.slug)} lang={other.lang} hrefLang={other.lang} className="font-semibold underline">{other.name}</Link>
            ))}
          </nav>
        </div>
      </div>
    </SiteShell>
  );
}
