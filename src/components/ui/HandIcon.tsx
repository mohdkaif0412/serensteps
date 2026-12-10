import { cn } from "@/lib/utils";

/**
 * Hand-drawn icons — single pen strokes with a little wobble, so they sit with
 * the illustrations rather than looking like an icon font. Decorative: always
 * paired with a visible label.
 */
const ICONS = {
  // A path winding to a door: online & in person
  path: (
    <>
      <path d="M4 20.5c3.2-1.4 4.6-3.7 7.6-4.3 3.4-.7 4.8-3.3 3.9-6.1" />
      <path d="M14.2 3.4h5.6c.4 0 .7.3.7.7v6.7h-7V4.1c0-.4.3-.7.7-.7Z" />
      <path d="M18.1 7.6h.01" />
    </>
  ),
  lock: (
    <>
      <path d="M6.3 11.1c3.8-.4 7.8-.4 11.5.1.6 3.2.5 6.4-.2 9.5-3.7.5-7.5.4-11.1-.1-.6-3.1-.7-6.3-.2-9.5Z" />
      <path d="M8.6 10.8c-.4-3.3.9-6.6 3.5-6.8 2.9-.2 4 3.1 3.6 6.8" />
      <path d="M12 14.6v2.6" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19.4C4.3 12 8.6 5.6 19.4 4.6c.9 9.6-4.6 15.4-12.2 15" />
      <path d="M5.2 19.2c3.1-4.1 6.2-7.1 10-9.4" />
    </>
  ),
  cup: (
    <>
      <path d="M4.8 10.2c4.4-.3 8.7-.3 13 .1-.2 4.7-2.3 8.8-6.5 9-4.2.1-6.3-4.2-6.5-9.1Z" />
      <path d="M17.6 11.6c2.4-.4 3.3 2.6.4 3.8" />
      <path d="M9.4 7.4c-.8-1.1.6-2 0-3.3M13.2 7.4c-.8-1.1.6-2 0-3.3" />
    </>
  ),
  chat: (
    <>
      <path d="M4.6 6.6c4.8-1.8 10.2-1.8 14.9 0 .9 2.8.8 5.7-.2 8.4-2.6.8-5.3 1-8 .7L7 19.2l.4-3.8c-1-.2-2-.4-2.9-.8-.8-2.6-.7-5.3.1-8Z" />
    </>
  ),
  sun: (
    <>
      <path d="M12 8.1c2.3-.1 4 1.7 3.9 3.9-.1 2.2-1.8 3.8-3.9 3.8-2.2 0-3.9-1.7-3.9-3.9.1-2.1 1.8-3.8 3.9-3.8Z" />
      <path d="M12 3.2v1.9M12 18.9v1.9M3.3 12h1.9M18.8 12h1.9M5.8 5.8l1.3 1.3M16.9 16.9l1.3 1.3M5.8 18.2l1.3-1.3M16.9 7.1l1.3-1.3" />
    </>
  ),
  check: <path d="M5 12.8c1.6 1.2 2.9 2.6 4 4.3 2.4-4.6 5.6-8.4 10-11.2" />,
} as const;

export type HandIconName = keyof typeof ICONS;

export function HandIcon({
  name,
  className,
}: {
  name: HandIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-6 shrink-0", className)}
    >
      {ICONS[name]}
    </svg>
  );
}
