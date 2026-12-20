"use client";

import NextLink, { useLinkStatus } from "next/link";
import type { ComponentProps } from "react";

function PendingLink() {
  const { pending } = useLinkStatus();
  return pending ? <span hidden className="navigation-pending" /> : null;
}

// Keep Next's own prefetch, history, cancellation and modified-click behaviour.
export default function Link({ children, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink {...props}>{children}<PendingLink /></NextLink>;
}
