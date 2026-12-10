import { Botanical } from "@/components/ui/Botanical";
import { cn } from "@/lib/utils";

/**
 * A slot waiting for a real photograph.
 *
 * In development it is loudly marked — a dashed ember frame with the exact
 * shot brief — so nobody mistakes it for finished. In a production build it
 * renders a quiet botanical panel instead, so an unfilled slot never ships
 * looking broken. Search the repo for `<Placeholder` to list every slot; the
 * same briefs are collected in design-audit/PLACEHOLDERS.md.
 */
export function Placeholder({
  label,
  brief,
  className,
}: {
  /** What belongs here, e.g. "Portrait of Ms. Isha". */
  label: string;
  /** The shot description and size the photographer needs. */
  brief: string;
  className?: string;
}) {
  const dev = process.env.NODE_ENV !== "production";

  return (
    <div
      role="img"
      aria-label={label}
      data-placeholder={label}
      className={cn(
        "relative grid overflow-hidden bg-linen",
        dev && "outline-2 -outline-offset-8 outline-dashed outline-ember/70",
        className,
      )}
    >
      <Botanical
        name="fern"
        className="absolute -bottom-6 left-1/2 h-[85%] -translate-x-1/2 text-sage-deep/60"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(90%_60%_at_80%_0%,rgb(242_194_123/0.35),transparent_65%)]" />
      {dev && (
        <div className="relative self-end p-6 sm:p-8">
          <p className="text-[0.8rem] font-bold uppercase tracking-[0.14em] text-ember">
            Photo needed
          </p>
          <p className="mt-1 font-display text-xl text-forest">{label}</p>
          <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-muted">{brief}</p>
        </div>
      )}
    </div>
  );
}
