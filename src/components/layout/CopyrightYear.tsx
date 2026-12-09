"use client";

import { useSyncExternalStore } from "react";

/**
 * Renders the current year client-side only. Server snapshot is empty so the
 * footer year is filled in after hydration (keeps PPR prerendering stable and
 * stays fresh on long-lived caches).
 */
const subscribe = () => () => {};
const getSnapshot = () => String(new Date().getFullYear());
const getServerSnapshot = () => "";

export default function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <>{year}</>;
}
