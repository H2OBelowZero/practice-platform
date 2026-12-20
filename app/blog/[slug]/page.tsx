import Link from "@/components/ui/navigation-link";
import { notFound } from "next/navigation";
import { SITE, articlePath } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import { articleSchema, breadcrumbSchema, pageMeta } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, CtaBand, PageIntro } from "@/components/site/parts";
import { cx } from "@/lib/cx";

type Props = { params: Promise<{ slug: string }> };
const findArticle = (slug: string) => SITE.articles.find((article) => article.slug === slug);

export async function generateMetadata({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article) notFound();
  return pageMeta(articlePath(article.slug), article.title, article.description);
}

export default async function ArticlePage({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article) notFound();
  const path = articlePath(article.slug);
  return (
    <SiteShell>
      <JsonLd data={[breadcrumbSchema([{ name: "Resources", path: "/blog" }, { name: article.title, path }]), articleSchema(article, path)]} />
      <PageIntro title={article.title}>{article.description}</PageIntro>
      <article className={cx(CONTAINER, "py-10 sm:py-14")}>
        <Link href="/blog" className="font-medium underline">All resources</Link>
        <div className="mt-7 grid max-w-2xl gap-7">
          {article.sections.map(({ title, body }) => (
            <section key={title}><h2 className="text-2xl">{title}</h2><p className="mt-2 text-ink-muted">{body}</p></section>
          ))}
        </div>
      </article>
      <CtaBand />
    </SiteShell>
  );
}
