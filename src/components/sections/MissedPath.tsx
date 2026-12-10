"use client";

import { usePathname } from "next/navigation";

/** A malformed escape like `%E0` would make decodeURIComponent throw. */
function safeDecode(path: string) {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

/**
 * Echoes the URL the visitor actually asked for, so a mistyped link is easy to
 * spot. The only client-side piece of the 404 page — `usePathname` is the one
 * thing a server-rendered not-found boundary can't read on its own.
 */
export function MissedPath({ label }: { label: string }) {
  const pathname = usePathname();
  if (!pathname || pathname === "/") return null;

  return (
    <p className="inline-flex max-w-full items-center gap-2.5 border-l-2 border-ember/50 py-1 pl-3 text-[0.95rem] text-muted">
      <span className="shrink-0">{label}</span>
      <code className="truncate rounded bg-linen px-2 py-0.5 font-mono text-[0.88rem] text-forest">
        {safeDecode(pathname)}
      </code>
    </p>
  );
}
