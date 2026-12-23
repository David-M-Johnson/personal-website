"use client";

import { usePathname } from "next/navigation";

export function HomeLink({ inProject = false }: { inProject?: boolean }) {
  const pathname = usePathname();
  if (!inProject && pathname === "/") return null;

  return (
    <a
      href="/"
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-semibold uppercase tracking-[0.12em] text-accent-ink transition hover:border-accent hover:text-text focus-visible:ring-2 focus-visible:ring-accent"
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12H4m7-7-7 7 7 7" />
      </svg>
      Home
    </a>
  );
}
