import Link from "@/components/ui/navigation-link";
import { LOCATION, SITE } from "@/lib/site";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, CtaBand, PageIntro, Portrait } from "@/components/site/parts";
import { cx } from "@/lib/cx";

export const metadata = pageMeta("/about", LOCATION ? `${SITE.practitioner}, ${SITE.role}` : `About ${SITE.practitioner}`, SITE.biography[0] ?? SITE.introduction);

export default function About() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <PageIntro title={SITE.practitioner}>{SITE.role}{LOCATION && ` in ${LOCATION}`}</PageIntro>
      <section className={cx(CONTAINER, "grid items-start gap-10 py-12 sm:py-16", SITE.portrait && "md:grid-cols-[1.35fr_1fr]")}>
        <div className="max-w-2xl">
          <h2 id="psychologist" className="text-3xl">About {SITE.practitioner}</h2>
          <div className="mt-5 space-y-4 text-lg text-ink-muted">
            {SITE.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <p className="mt-6"><Link href="/languages" className="font-semibold underline">Consultation languages</Link> · <Link href="/practices" className="font-semibold underline">Therapy and assessments</Link></p>
          {!!SITE.credentials?.length && (
            <div className="mt-8 border-t border-line pt-5">
              <h3>Registration and qualifications</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-muted">
                {SITE.credentials.map((credential) => <li key={credential}>{credential}</li>)}
              </ul>
            </div>
          )}
        </div>
        <Portrait />
      </section>
      <CtaBand />
    </SiteShell>
  );
}
