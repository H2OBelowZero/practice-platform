import { BOOKING_HREF } from "@/lib/booking/entry";
import Link from "@/components/ui/navigation-link";
import { ADDRESS, LOCATION, MAP_URL, SITE, articlePath } from "@/lib/site";
import { DEFAULT_DESCRIPTION, PRACTICE_TITLE, pageMeta, practiceSchema, websiteSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, Portrait, ServiceList, TextileAccent } from "@/components/site/parts";
import { LinkButton } from "@/components/ui/button";
import { BrandWave } from "@/components/shell/ornament";
import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";

export const metadata = pageMeta("/", PRACTICE_TITLE, DEFAULT_DESCRIPTION);

export default function Home() {
  const featured = SITE.services.filter((service) => service.featured);
  const primaryServices = featured.length ? featured : SITE.services;
  const resources = SITE.articles.slice(0, 2);

  return (
    <SiteShell>
      <JsonLd data={[practiceSchema(), websiteSchema()]} />
      <section className={cx("overflow-hidden border-b border-line", SITE.brand && "sinawe-hero")}>
        {SITE.brand && <BrandWave className="hero-wave" />}
        <div className={cx(CONTAINER, "grid items-center gap-10 pt-12 pb-12 sm:pt-16 sm:pb-16", SITE.portrait && "md:grid-cols-[1.3fr_1fr]")}>
          <div className="hero-in">
            <TextileAccent className="mb-4" />
            <p className="mb-5 font-medium text-sage-700">{SITE.role}{LOCATION && <span> · {LOCATION}</span>}</p>
            <h1 className="max-w-[15ch] text-[clamp(2.65rem,6.8vw,5.2rem)] leading-[1.04] tracking-[-0.055em]">
              {SITE.brand ? <>A space for the conversations <span className="text-sage-700">that matter.</span></> : SITE.headline}
            </h1>
            <p className="mt-5 max-w-xl text-xl text-ink-muted">{SITE.introduction}</p>
            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
              <LinkButton href={BOOKING_HREF} className="rounded-full!"><Icon name="calendar" />Book an appointment<Icon name="chevron" /></LinkButton>
              <LinkButton href="/contact" variant="secondary" className="rounded-full!"><Icon name="phone" />Contact the practice<Icon name="chevron" /></LinkButton>
            </div>
            <p className="mt-6 text-sm leading-relaxed">
              <Link href="/languages" className="inline-flex min-h-11 items-center font-medium underline">{SITE.languageNames.join(" · ")}</Link>
            </p>
          </div>
          {SITE.portrait && (
            <div className="mx-auto w-full max-w-[25rem] md:justify-self-end">
              <Portrait priority />
              <Link href="/about" className={cx("mt-2 flex min-h-11 items-center justify-center text-center text-sm font-semibold underline", SITE.brand && "portrait-caption")}>{SITE.practitioner}</Link>
            </div>
          )}
        </div>
      </section>

      <section className={cx(CONTAINER, "grid gap-7 py-12 md:grid-cols-[0.7fr_1.5fr] md:gap-12 sm:py-16")} aria-labelledby="home-services">
        <div>
          <h2 id="home-services" className="text-3xl sm:text-4xl">How the practice can help</h2>
          <Link href="/practices" className="mt-4 inline-block font-semibold underline">Explore all services</Link>
        </div>
        <ServiceList services={primaryServices} />
      </section>

      <section className="border-y border-line bg-sage-100" aria-labelledby="home-first">
        <div className={cx(CONTAINER, "grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr]")}>
          <div>
            <h2 id="home-first" className="text-3xl sm:text-4xl">Your first appointment</h2>
            <ol className="mt-6 space-y-5">
              <li><h3>Choose a session or get in touch</h3><p className="mt-1 max-w-prose text-ink-muted">See session options and prices before creating an account. Contact the practice to ask about a service you can’t see online.</p></li>
              <li><h3>Check your confirmation</h3><p className="mt-1 max-w-prose text-ink-muted">The practice will let you know how to attend and whether you need to complete anything in the secure portal.</p></li>
              <li><h3>Meet your psychologist</h3><p className="mt-1 max-w-prose text-ink-muted">You’ll have time to talk about what brought you in and ask questions about confidentiality, fees and next steps.</p></li>
            </ol>
          </div>
          <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
            <h3 className="text-2xl">Before you book</h3>
            <ul className="mt-4 divide-y divide-line">
              <li><Link className="inline-block py-3 font-medium underline" href="/fees">Session fees and medical aid</Link></li>
              <li><Link className="inline-block py-3 font-medium underline" href="/faq">Confidentiality and common questions</Link></li>
              <li><Link className="inline-block py-3 font-medium underline" href="/referrals">Information for referring professionals</Link></li>
            </ul>
            {ADDRESS && MAP_URL && <p className="mt-5 text-sm text-ink-muted">In-person appointments at <a href={MAP_URL} className="underline">{ADDRESS}</a>.</p>}
          </div>
        </div>
      </section>

      {resources.length > 0 && (
        <section className={cx(CONTAINER, "grid gap-6 py-12 md:grid-cols-[0.7fr_1.5fr] md:gap-12 sm:py-16")} aria-labelledby="home-resources">
          <div>
            <h2 id="home-resources" className="text-3xl sm:text-4xl">Resources</h2>
            <Link href="/blog" className="mt-4 inline-block font-semibold underline">Browse all resources</Link>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {resources.map((article) => (
              <li key={article.slug} className="py-4">
                <Link href={articlePath(article.slug)} className="font-semibold underline">{article.title}</Link>
                <p className="mt-1 text-base text-ink-muted">{article.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </SiteShell>
  );
}
