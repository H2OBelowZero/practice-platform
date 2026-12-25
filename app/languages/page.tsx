import Link from "@/components/ui/navigation-link";
import { LOCATION, SITE, guidePath } from "@/lib/site";
import { languageAlternates, pageMeta } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/lib/cx";

const description = `Speak with a psychologist${LOCATION ? ` in ${LOCATION}` : ""} in ${SITE.languageNames.join(", ")}. Ask for your preferred language when arranging an appointment.`;
export const metadata = pageMeta("/languages", LOCATION ? "Therapy in English, isiZulu and isiXhosa" : "Consultation languages", description, { alternates: languageAlternates("/languages") });

export default function LanguagesPage() {
  return (
    <SiteShell>
      <PageIntro title={LOCATION ? "Therapy in English, isiZulu and isiXhosa" : "Consultation languages"}>{description}</PageIntro>
      <div className={cx(CONTAINER, "grid max-w-6xl gap-6 py-10 sm:py-14")}>
        <section className="max-w-2xl">
          <h2 className="text-2xl">Who can the practice help?</h2>
          <p className="mt-2 text-ink-muted">{SITE.introduction}</p>
        </section>
        <section className="max-w-2xl">
          <h2 className="text-2xl">How do I get started?</h2>
          <p className="mt-2 text-ink-muted">Contact the practice to ask about appointments, fees and your preferred language. At the first appointment you can talk about what brings you in and what you hope to get from it.</p>
        </section>
        {SITE.guides.length > 0 && (
          <nav aria-label="Read this guide in another language" className="flex flex-wrap gap-x-5 gap-y-2">
            {SITE.guides.map((guide) => <Link key={guide.slug} href={guidePath(guide.slug)} hrefLang={guide.lang} lang={guide.lang} className="font-semibold underline">{guide.name}</Link>)}
          </nav>
        )}
        <div><LinkButton href="/contact">Contact the practice</LinkButton></div>
      </div>
    </SiteShell>
  );
}
