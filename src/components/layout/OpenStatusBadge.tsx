"use client";

import { useSyncExternalStore } from "react";
import { HOURS_SUMMARY } from "@/config/site";
import { getOpenStatus, type OpenStatus } from "@/lib/hours";

/**
 * Client-side open/closed pill. useSyncExternalStore keeps SSR + first client
 * render on the neutral server snapshot (no hydration mismatch); the live
 * status (computed in Europe/Istanbul) is shown after hydration.
 */
const subscribe = () => () => {};
const getSnapshot = () => JSON.stringify(getOpenStatus());
const getServerSnapshot = () => "";

export default function OpenStatusBadge({ dark = false }: { dark?: boolean }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const status: OpenStatus | null = snapshot ? JSON.parse(snapshot) : null;

  const shell = dark
    ? "border-white/20 bg-white/10 text-white"
    : "border-line bg-white text-ink shadow-sm";

  if (!status) {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium ${shell}`}
      >
        <span className="size-2 rounded-full bg-white/40" aria-hidden="true" />
        Çalışma saatleri: {HOURS_SUMMARY}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium ${shell}`}
    >
      <span className="relative flex size-2.5" aria-hidden="true">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
            status.open ? "bg-whatsapp" : "bg-white/40"
          }`}
        />
        <span
          className={`relative inline-flex size-2.5 rounded-full ${
            status.open ? "bg-whatsapp" : "bg-zinc-400"
          }`}
        />
      </span>
      {status.headline}
      <span
        className={
          status.open
            ? dark
              ? "text-whatsapp"
              : "text-green-700"
            : dark
              ? "text-white/60"
              : "text-muted"
        }
      >
        · {status.detail}
      </span>
    </span>
  );
}
