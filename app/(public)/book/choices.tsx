"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState, useTransition, type ReactNode } from "react";

const Selection = createContext<string | null>(null);

export function Choice({ name, value, className, children }: {
  name: string; value: string; className: string; children: ReactNode;
}) {
  const selected = useContext(Selection);
  return <button type="submit" name={name} value={value} className={"action-control " + className}
                 data-selected={selected === value || undefined}>{children}</button>;
}

export function BookingChoices({ children, className, path }: { path: string; children: ReactNode; className: string }) {
  const router = useRouter();
  const [pending, navigate] = useTransition();
  const [choice, setChoice] = useState("");

  return (
    <form className="booking-choices" method="get" action={path} aria-busy={pending} onSubmit={(event) => {
      event.preventDefault();
      if (pending) return;
      const button = (event.nativeEvent as SubmitEvent).submitter;
      const data = new FormData(event.currentTarget, button);
      const query = new URLSearchParams();
      data.forEach((value, key) => query.set(key, String(value)));
      setChoice(button instanceof HTMLButtonElement ? button.value : "");
      navigate(() => router.push(path + "?" + query));
    }}>
      <fieldset disabled={pending} className={"min-w-0 " + className}>
        <Selection.Provider value={pending ? choice : null}>{children}</Selection.Provider>
      </fieldset>
      {pending && <div role="status" className="mt-4">
        <span className="sr-only">Checking availability…</span>
        <div className="skeleton h-11 rounded-xl bg-sage-100" />
      </div>}
    </form>
  );
}

export function AvailableCount({ total }: { total: number }) {
  const [value, setValue] = useState(total);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let frame = requestAnimationFrame(tick);
    function tick(now: number) {
      const progress = Math.min(1, Math.max(0, (now - start) / 280));
      setValue(Math.round(total * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(frame);
  }, [total]);
  return <strong className="text-sage-700">
    <span className="sr-only">{total}</span>
    <span aria-hidden="true" className="inline-block" style={{ minWidth: String(total).length + "ch" }}>{value}</span>
    {total === 1 ? " time available. " : " times available. "}
  </strong>;
}
