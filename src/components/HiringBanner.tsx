"use client";

import { useSyncExternalStore } from "react";

// The vacancy closes at the end of 8 January 2027 (Freetown time = GMT).
const CLOSES = Date.UTC(2027, 0, 9);
const subscribe = () => () => {};

export default function HiringBanner() {
  const closed = useSyncExternalStore(subscribe, () => Date.now() >= CLOSES, () => false);
  if (closed) return null;
  return (
    <a
      href="https://greenvitalenv.com/careers/marketing-officer/"
      className="mb-4 inline-flex flex-wrap items-center gap-2.5 rounded-full bg-paper py-2 pl-4 pr-2 text-sm font-bold text-ink shadow-lg shadow-ink/30"
    >
      We are hiring: Marketing Officer
      <span className="rounded-full bg-accent px-3 py-1 text-xs">Apply by 8 Jan &rarr;</span>
    </a>
  );
}
