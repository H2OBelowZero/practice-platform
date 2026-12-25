import Link from "@/components/ui/navigation-link";
import { SITE, articlePath } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { cx } from "@/lib/cx";

const description = "Read about starting therapy, choosing a service and questions to ask before your first appointment.";
export const metadata = pageMeta("/blog", "Mental health and therapy resources", description);

export default function Blog() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: "Resources", path: "/blog" }])} />
      <PageIntro title="Mental health and therapy resources">{description}</PageIntro>
      <div className={cx(CONTAINER, "py-10 sm:py-14")}>
        {SITE.articles.length > 0 && (
          <ul className="divide-y divide-line border-y border-line">
            {SITE.articles.map((article) => (
              <li key={article.slug} className="py-5">
                <Link href={articlePath(article.slug)} className="text-lg font-semibold underline">{article.title}</Link>
                <p className="mt-1 max-w-2xl text-ink-muted">{article.description}</p>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6">Looking for practical information? <Link href="/faq" className="font-medium underline">See common questions</Link>.</p>
      </div>
    </SiteShell>
  );
}
