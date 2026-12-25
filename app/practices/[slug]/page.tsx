import { APPOINTMENT_HREF, BOOKING_DEMO } from "@/lib/booking/entry";
import Link from "@/components/ui/navigation-link";
import { notFound } from "next/navigation";
import { LOCATION, SITE, servicePath } from "@/lib/site";
import { breadcrumbSchema, pageMeta, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { SiteShell } from "@/components/site/site-shell";
import { CONTAINER, PageIntro } from "@/components/site/parts";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/lib/cx";

const serviceTitle = (title: string) => SITE.address ? `${title} in ${SITE.address.city}` : title;

type Props = { params: Promise<{ slug: string }> };
const findService = (slug: string) => SITE.services.find((service) => service.slug === slug);

export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const description = LOCATION ? `${service.summary} Enquire in ${LOCATION}.` : service.summary;
  return pageMeta(servicePath(service.slug), serviceTitle(service.title), description);
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const path = servicePath(service.slug);

  return (
    <SiteShell>
      <JsonLd data={[breadcrumbSchema([{ name: "Services", path: "/practices" }, { name: service.title, path }]), serviceSchema(service, path)]} />
      <PageIntro illustration={service.slug} title={serviceTitle(service.title)}>{service.summary}</PageIntro>
      <div className={cx(CONTAINER, "max-w-4xl! py-10 sm:py-14")}>
        <Link href="/practices" className="font-medium underline">All services</Link>
        <div className="mt-7 grid max-w-3xl gap-7">
          <section><h2 className="text-2xl">{service.focusTitle ?? "How it works"}</h2><p className="mt-2 text-ink-muted">{service.focus}</p></section>
          <section><h2 className="text-2xl">What happens at the first appointment?</h2><p className="mt-2 text-ink-muted">{service.firstVisit}</p></section>
          <section><h2 className="text-2xl">How can I arrange a session?</h2><p className="mt-2 text-ink-muted">{service.format}</p></section>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href={service.enquiry ? "/contact" : APPOINTMENT_HREF}>
            {service.enquiry || BOOKING_DEMO ? "Enquire about an appointment" : "See available sessions"}
          </LinkButton>
          <LinkButton href="/fees" variant="secondary">Fees and medical aid</LinkButton>
          {LOCATION && <Link href="/contact" className="self-center font-medium underline">Directions to {LOCATION}</Link>}
        </div>
      </div>
    </SiteShell>
  );
}
