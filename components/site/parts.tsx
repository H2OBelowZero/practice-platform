import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { SITE, servicePath } from "@/lib/site";
import type { Service } from "@/lib/site/types";
import { LinkButton } from "@/components/ui/button";

export const CONTAINER = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function Arcs({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" focusable="false" className={cx("draw pointer-events-none", className)}>
      <path d="M410 30C340 90 300 170 220 220S70 290 -10 300" pathLength="1" fill="none" stroke="var(--color-gold-400)" strokeWidth="1.2" />
      <path d="M414 70C350 130 310 200 236 246S90 306 20 312" pathLength="1" fill="none" stroke="var(--color-gold-400)" strokeWidth="0.8" strokeOpacity="0.6" />
    </svg>
  );
}

export function Portrait({ priority }: { priority?: boolean }) {
  if (!SITE.portrait) return null;
  return (
    <figure className="practice-portrait mx-auto w-full max-w-[25rem]">
      <Image {...SITE.portrait} alt={SITE.practitioner} priority={priority}
        sizes="(min-width: 640px) 400px, 82vw"
        className="aspect-[4/4.5] w-full object-cover object-top" />
    </figure>
  );
}

export function TextileAccent({ className }: { className?: string }) {
  if (SITE.textileAccent !== "xhosa-inspired") return null;
  return (
    <span aria-hidden="true" className={cx("textile-accent", className)}>
      <span /><span /><span />
    </span>
  );
}

export function TextilePattern({ className }: { className?: string }) {
  if (SITE.textileAccent !== "xhosa-inspired") return null;
  return <span aria-hidden="true" className={cx("textile-pattern", className)} />;
}

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="relative isolate overflow-hidden border-b border-line bg-sage-100">
      <TextilePattern className="absolute inset-y-0 right-0 -z-10 w-36 sm:w-64 lg:w-96" />
      <div className={cx(CONTAINER, "py-12 sm:py-17")}>
        <TextileAccent className="mb-4" />
        <h1 className="max-w-3xl text-4xl leading-[1.12] sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-muted">{children}</p>
      </div>
    </header>
  );
}

export function ServiceList({ services }: { services: readonly Service[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {services.map((service) => (
        <li key={service.slug} id={service.legacyIds?.[0]} className="scroll-mt-24">
          {service.legacyIds?.slice(1).map((id) => <span key={id} id={id} className="block scroll-mt-24" />)}
          <Link href={servicePath(service.slug)} className="group grid items-baseline gap-2 py-5 no-underline sm:grid-cols-[minmax(11rem,0.9fr)_1.45fr_auto] sm:gap-6 sm:py-6">
            <span className="font-display text-lg font-semibold text-sage-700 group-hover:underline">{service.title}</span>
            <span className="text-base text-ink-muted">{service.summary}</span>
            <span aria-hidden="true" className="hidden text-xl text-sage-700 sm:block">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand() {
  return (
    <section className="bg-sage-100">
      <div className={cx(CONTAINER, "flex flex-col gap-6 py-10 sm:py-13 lg:flex-row lg:items-center lg:justify-between")}>
        <div>
          <TextileAccent className="mb-3" />
          <h2 className="text-2xl sm:text-3xl">Arrange an appointment</h2>
          <p className="mt-2 text-ink-muted">See available sessions or speak to the practice about what you need.</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <LinkButton href="/book">Book an appointment</LinkButton>
          <LinkButton href="/contact" variant="secondary">Contact the practice</LinkButton>
        </div>
      </div>
    </section>
  );
}
