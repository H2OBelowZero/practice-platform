"use client";

import { APPOINTMENT_HREF } from "@/lib/booking/entry";
import Link from "@/components/ui/navigation-link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import { buttonClass } from "@/components/ui/button";
import { SinaweMark } from "@/components/shell/ornament";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

export function SiteHeader({ name, role, nav, services, branded }: {
  name: string;
  role: string;
  nav: readonly { href: string; label: string }[];
  services: { href: string; label: string; slug: string }[];
  branded: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const hoverOpened = useRef(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [dismissed, setDismissed] = useState(false);
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const close = () => menu.current?.close();
  useEffect(() => {
    try { setDismissed(sessionStorage.getItem("hide-login-bar") === "yes"); } catch {}
    const desktop = matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const link = (href: string, label: string, mobile?: boolean) => (
    <Link key={href} href={href} onClick={mobile ? close : undefined} aria-current={isActive(path, href) ? "page" : undefined}
          className={cx("group relative text-[0.95rem] font-medium no-underline transition-colors duration-[120ms]",
            isActive(path, href) ? "text-sage-900" : "text-ink-muted hover:text-sage-900",
            mobile ? "block rounded-xl px-3 py-3 text-lg hover:bg-sage-100 aria-[current=page]:bg-gold-100" : "inline-flex min-h-11 items-center px-1 py-2")}>
      {label}
      {!mobile && <span aria-hidden="true" className={cx("absolute inset-x-1 -bottom-0.5 h-0.5 origin-left rounded bg-gold-500 transition-transform duration-[120ms] ease-out",
        isActive(path, href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />}
    </Link>
  );

  const serviceLinks = (
    <div className="service-links">
      {services.map(({href, label, slug}) => (
        <Link key={href} href={href} onClick={() => { close(); setExpanded(false); }}
          aria-current={path === href ? "page" : undefined}>
          <Image src={"/images/" + slug + ".webp"} alt="" width={52} height={52} unoptimized />
          {label}
        </Link>
      ))}
      <Link href="/practices" onClick={close} className="col-span-full justify-center">Explore all services →</Link>
    </div>
  );
  const items = branded ? [{href: "/", label: "Home"}, ...nav, {href: "/faq", label: "FAQs"}] : nav;

  return (
    <>
    {branded && !dismissed && <aside className="login-strip" aria-label="Account access">
      <span>Are you a therapist or a client?</span>
      <Link href="/login?next=/app">Therapist login</Link>
      <Link href="/login?next=/portal">Client login</Link>
      <button aria-label="Dismiss login bar" onClick={() => {
        setDismissed(true);
        try { sessionStorage.setItem("hide-login-bar", "yes"); } catch {}
      }}>×</button>
    </aside>}
    <header className={cx("sticky top-0 z-40", branded ? "site-header" : "border-b border-line/70 bg-canvas/90 backdrop-blur-md")}>
      <div className={cx("mx-auto max-w-6xl", branded && "site-header-frame")}>

      <div className="relative flex min-h-18 items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
        <Link href="/" aria-label={branded ? "Sinawe Psychology home" : undefined} className="min-w-0 no-underline">
          {branded ? <SinaweMark /> : <>
          <span className="block font-display text-sm leading-tight font-semibold text-ink sm:text-lg">{name}</span>
          <span className="mt-1 block text-xs leading-tight text-sage-700">{role}</span>
          </>}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {items.map((n) => branded && n.href === "/practices" ? (
            <div key={n.href} className="relative"
              onMouseEnter={() => { if (!expanded && matchMedia("(hover: hover)").matches) { hoverOpened.current = true; setExpanded(true); } }}
              onMouseLeave={e => { if (!e.currentTarget.matches(":focus-within") || !e.currentTarget.querySelector(":focus-visible")) setExpanded(false); }}
              onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false); }}
              onKeyDown={e => { if (e.key === "Escape") { setExpanded(false); trigger.current?.focus(); } }}>
              <button ref={trigger} aria-expanded={expanded} aria-controls="services-panel"
                className="flex items-center gap-2 text-[0.95rem] font-medium text-ink-muted"
                onClick={e => {
                  setExpanded((e.detail > 0 && hoverOpened.current) || !expanded);
                  hoverOpened.current = false;
                }}>
                Services <span className="menu-caret" aria-hidden="true" />
              </button>
              <div id="services-panel" hidden={!expanded}>{serviceLinks}</div>
            </div>
          ) : link(n.href, n.label))}
        </nav>
        <div className="flex items-center gap-2">
          {branded ? <Link href="/login" aria-label="Log in" className="hidden min-h-11 min-w-11 items-center justify-center sm:flex">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="12" cy="7" r="4"/><path d="M4 22v-2a8 6 0 0 1 16 0v2"/>
            </svg>
          </Link> : <span className="hidden sm:block"><Link href="/login" className={buttonClass("secondary", "px-4")}>Client portal</Link></span>}
          <Link href={APPOINTMENT_HREF} className={buttonClass("primary", "px-3 sm:px-4")}>Book</Link>
          <span className="lg:hidden">
            <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-menu" aria-haspopup="dialog" onClick={() => { menu.current?.showModal(); setOpen(true); }} className={buttonClass("quiet", "px-2 sm:px-3")}>
              <svg viewBox="0 0 16 16" width="1.2em" height="1.2em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d={open ? "M4 4l8 8M12 4l-8 8" : "M2.5 5h11M2.5 11h11"} />
              </svg>
              Menu
            </button>
          </span>
        </div>
      </div>
        <dialog ref={menu} id="site-menu" aria-label="Site menu" className="site-menu-panel"
                onClose={() => setOpen(false)}
                onClick={(event) => { if (event.target === event.currentTarget && event.clientY < event.currentTarget.getBoundingClientRect().top) close(); }}
                onTouchStart={(event) => {
                  const touch = event.touches[0];
                  start.current = event.touches.length === 1 && event.currentTarget.scrollTop <= 0
                    ? { x: touch.clientX, y: touch.clientY } : null;
                }}
                onTouchEnd={(event) => {
                  const touch = event.changedTouches[0];
                  const origin = start.current;
                  start.current = null;
                  if (origin && touch.clientY - origin.y > 80 && Math.abs(touch.clientX - origin.x) < 60) close();
                }}>
          <div aria-hidden="true" className="mx-auto my-3 h-1 w-10 rounded-full bg-line-strong" />
          <div className="flex items-center justify-between border-b border-line pb-2">
            <strong className="font-display text-xl">Menu</strong>
            <button className={buttonClass("quiet")} onClick={close} aria-label="Close menu">Close ×</button>
          </div>
          <nav aria-label="Menu" className="stagger my-3">{items.map((n) => branded && n.href === "/practices" ?
            <details key={n.href}><summary className="cursor-pointer px-3 py-3 text-lg font-medium">Services</summary>{serviceLinks}</details>
            : link(n.href, n.label, true))}</nav>
          <Link href="/login" onClick={close} className={buttonClass("secondary", "w-full")}>Client portal</Link>
        </dialog>
      </div>
    </header>
    </>
  );
}
