"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyEmail({ email }: { email: string }) {
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);
  const [hideTip, setHideTip] = useState(false);
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(""), 3200);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy() {
    setBusy(true);
    setHideTip(true);
    setResult("");
    try {
      await navigator.clipboard.writeText(email);
      setResult("Email address copied");
    } catch {
      setResult("Select the email address to copy it manually.");
      return;
    } finally {
      setBusy(false);
    }
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) navigator.vibrate?.(12);
  }

  return (
    <span className="relative inline-flex" onMouseEnter={() => setHideTip(false)}
          onFocus={() => setHideTip(false)} onKeyDown={(event) => { if (event.key === "Escape") setHideTip(true); }}>
      <Button variant="quiet" className="peer" aria-label="Copy email address" loading={busy} onClick={copy}>Copy</Button>
      {!hideTip && <span role="tooltip" className="invisible absolute right-0 bottom-full z-10 w-max rounded-lg bg-sage-950 px-3 py-2 text-sm text-white peer-hover:visible peer-focus-visible:visible hover:visible peer-hover:delay-500 peer-focus-visible:delay-500 transition-[visibility] duration-0">Copy email address</span>}
      <span role="status" className="copy-feedback pointer-events-none fixed inset-x-4 bottom-8 z-50 mx-auto w-fit max-w-[90vw] rounded-xl bg-sage-950 px-5 py-3 text-base text-white shadow-lift">{result}</span>
    </span>
  );
}
