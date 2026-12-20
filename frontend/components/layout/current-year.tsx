"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Current year. Rendered on the client so server pages stay cacheable; the server snapshot is a fixed build-time year. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => String(new Date().getFullYear()),
    () => process.env.NEXT_PUBLIC_BUILD_YEAR ?? "",
  );
  return <span suppressHydrationWarning>{year}</span>;
}
