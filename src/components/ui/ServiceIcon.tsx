import { cn } from "@/lib/utils";

/**
 * One drawn mark per service, in the same pen as `HandIcon` (round caps, a
 * little wobble, no fills except a single warm accent). Decorative: always
 * sits beside the service's name.
 *
 *   children-teens    a large and a small stone, side by side
 *   individuals       one stone on the path, under the sun
 *   couples-families  two loops, overlapping
 *   assessments       a notebook with a tick
 */
const MARKS = {
  "children-teens": (
    <>
      <path d="M6.5 30.5c-.6-5.4 4-9.4 10.4-9.4s11 3.6 10.6 8.8c-.4 4.6-5 6.9-10.8 6.9-5.6 0-9.8-2.1-10.2-6.3Z" />
      <path d="M30 32.6c-.2-3 2.4-5.1 5.8-5.1 3.4 0 5.9 2 5.7 4.8-.2 2.5-2.7 3.8-5.9 3.8-3.1 0-5.4-1.2-5.6-3.5Z" className="fill-current/20" />
      <path d="M12 14.5c2.2-2.6 5.6-3.4 8.6-2.2M33.4 22c1.3-1.4 3.1-1.8 4.8-1.2" />
    </>
  ),
  individuals: (
    <>
      <path d="M34.6 13.4c0 3-2.4 5.5-5.5 5.5s-5.5-2.5-5.5-5.5 2.5-5.4 5.5-5.4 5.5 2.4 5.5 5.4Z" className="fill-current/20" />
      <path d="M4.5 40.5c6.3-1.7 11.8-4.3 16.5-8.4s8.6-8.3 14.6-10.4" strokeDasharray="0.1 4.6" />
      <path d="M11.2 37.4c-.3-2.4 1.8-4.2 4.8-4.2s5.1 1.6 4.9 3.9c-.2 2.1-2.3 3.1-5 3.1-2.6 0-4.5-1-4.7-2.8Z" />
    </>
  ),
  "couples-families": (
    <>
      <path d="M19.4 35.6c-6.6.4-12-4.3-12.3-10.8-.4-6.5 4.6-12 11.2-12.4 6.5-.4 12 4.5 12.3 10.9.4 6.4-4.6 11.9-11.2 12.3Z" />
      <path d="M29.6 35.4c-6.5.6-12.2-4.1-12.7-10.5-.6-6.5 4.2-12.1 10.8-12.7 6.5-.6 12.1 4.2 12.6 10.6.6 6.4-4.2 12-10.7 12.6Z" className="fill-current/15" />
    </>
  ),
  assessments: (
    <>
      <path d="M10.4 6.8c9.2-.7 18.3-.7 27.4.2.6 11.4.5 22.8-.3 34.2-9 .7-18.1.6-27.1-.2-.7-11.4-.7-22.8 0-34.2Z" />
      <path d="M16.3 15.4h15.2M16.4 21.6h10.2" strokeOpacity="0.5" />
      <path d="M17 31.2c1.7 1.3 3.1 2.8 4.3 4.6 2.6-5 6.1-9.1 10.9-12.2" />
    </>
  ),
} as const;

export type ServiceIconName = keyof typeof MARKS;

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const mark = MARKS[name as ServiceIconName];
  if (!mark) return null;
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-10 shrink-0", className)}
    >
      {mark}
    </svg>
  );
}
