import { BOOKING_DEMO, APPOINTMENT_HREF } from "@/lib/booking/entry";
import Link from "@/components/ui/navigation-link";
import { ADDRESS, LOCATION, MAP_URL, SITE, SITE_INDEXABLE, articlePath, siteUrl } from "@/lib/site";
import { DEFAULT_DESCRIPTION, PRACTICE_TITLE, pageMeta, practiceSchema, websiteSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, Portrait, ServiceList, TextileAccent } from "@/components/site/parts";
import { LinkButton } from "@/components/ui/button";
import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";

// Keep the Search Console ownership tag scoped to the verified public property.
const verifySinawe = SITE_INDEXABLE && siteUrl() === "https://practice-platform-gules.vercel.app";
export const metadata = pageMeta("/", `${PRACTICE_TITLE} | ${SITE.brand ?? SITE.practitioner}`, DEFAULT_DESCRIPTION, {
  ...(verifySinawe && { verification: { google: "J6uCvGV8pdV5fNpNQhKGuuYbADLKWnjRidqPLMhHLHw" } }),
});

export default function Home() {
  const featured = SITE.services.filter((service) => service.featured);
  const primaryServices = featured.length ? featured : SITE.services;
  const resources = SITE.articles.slice(0, 2);

  return (
    <SiteShell>
      <JsonLd data={[practiceSchema(), websiteSchema()]} />
      {SITE.brand ? <>
        <section className="sinawe-hero">
          <div className={cx(CONTAINER, "grid items-center gap-12 py-14 md:grid-cols-2 md:py-24 lg:py-28")}>
            <div className="hero-in">
              <p className="eyebrow">{SITE.brand}</p>
              <h1 className="mt-5">{SITE.role}{SITE.address && <> in <em>{SITE.address.city}</em></>}</h1>
              <p className="mt-6 max-w-md text-lg text-ink-muted">{SITE.introduction}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href={APPOINTMENT_HREF}>{BOOKING_DEMO ? "Request an appointment" : "Book an appointment"}</LinkButton>
                <LinkButton href="/practices" variant="secondary">Our services <Icon name="chevron" /></LinkButton>
              </div>
            </div>
            <div className="session-photo">
              <Image src="/images/therapy-session.webp" alt="Two people talking during a therapy session" priority width={900} height={600} sizes="(min-width: 768px) 520px, 95vw" />
            </div>
          </div>
        </section>
        <section className={cx(CONTAINER, "home-services py-16 text-center sm:py-20")} aria-labelledby="home-services">
          <h2 className="mb-9 text-4xl sm:text-5xl" id="home-services">Therapy for adults, teens and children</h2>
          <ServiceList services={primaryServices} />
          <Link href="/practices" className="mt-9 inline-flex min-h-11 items-center font-semibold underline">Explore all services →</Link>
        </section>
        <section className="bg-sage-100">
          <div className={cx(CONTAINER, "grid items-center gap-9 py-14 md:grid-cols-[2fr_3fr] md:gap-20 md:py-20")}>
            <div className="mx-auto max-w-xs overflow-hidden rounded-t-full rounded-b-2xl bg-sage-200"><Portrait /></div>
            <div>
              <p className="eyebrow">Meet your psychologist</p>
              <h2 className="my-5 text-4xl sm:text-5xl">{SITE.practitioner}</h2>
              <p>{SITE.biography[0]}</p>
              <p className="mt-4">{SITE.biography[1]}</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <LinkButton href="/about">About Zusiphe</LinkButton>
                <Link href="/languages" className="font-medium underline">{SITE.languageNames.join(" · ")}</Link>
              </div>
            </div>
          </div>
        </section>
      </> : <>
      <section className="overflow-hidden border-b border-line">

        <div className={cx(CONTAINER, "grid items-center gap-10 pt-12 pb-12 sm:pt-16 sm:pb-16", SITE.portrait && "md:grid-cols-[1.3fr_1fr]")}>
          <div className="hero-in">
            <TextileAccent className="mb-4" />
            <p className="mb-5 font-medium text-sage-700">{SITE.role}{LOCATION && <span> · {LOCATION}</span>}</p>
            <h1 className="max-w-[15ch] text-[clamp(2.65rem,6.8vw,5.2rem)] leading-[1.04] tracking-[-0.055em]">
              {SITE.headline}
            </h1>
            <p className="mt-5 max-w-xl text-xl text-ink-muted">{SITE.introduction}</p>
            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
              <LinkButton href={APPOINTMENT_HREF} className="rounded-full!"><Icon name="calendar" />Book an appointment<Icon name="chevron" /></LinkButton>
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

      </>}
      <section className="border-y border-line bg-surface" aria-labelledby="home-first">
        <div className={cx(CONTAINER, "grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr]")}>
          <div>
            <h2 id="home-first" className="text-3xl sm:text-4xl">What happens at your first therapy session?</h2>
            <ol className="mt-6 space-y-5">
              <li><h3>Arrange your appointment</h3><p className="mt-1 max-w-prose text-ink-muted">Check <Link className="underline" href="/fees">session fees</Link> and <Link className="underline" href="/contact">contact the practice</Link> about availability, your preferred language and online options.</p></li>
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
