import { ExternalLink } from "lucide-react";
import { RCI_URL } from "@/lib/content/about";
import { practitionerSummary } from "@/lib/content/trust";
import { cn } from "@/lib/utils";

/**
 * Her RCI registration and the link to check it, set under her portrait on the
 * homepage ("Meet your counsellor") and the About page, so both pages show the
 * credential in the same place and the same words. Renders nothing until the
 * registration number is set in src/lib/site.ts.
 */
export function PractitionerRegistration({ className }: { className?: string }) {
  if (!practitionerSummary.registration) return null;

  return (
    <div className={cn("mt-6 max-w-[48ch] border-t border-forest/10 pt-5", className)}>
      <p className="text-[0.9rem] font-semibold text-mint-deep">
        {practitionerSummary.registrationLabel}
      </p>
      <p className="mt-1 text-[1.02rem] leading-relaxed text-forest">
        {practitionerSummary.registration}
      </p>
      <a
        href={RCI_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-1 flex w-fit items-center gap-1.5 text-[0.95rem] text-muted"
      >
        <span className="link-underline">{practitionerSummary.verify}</span>
        <ExternalLink className="size-3.5" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}
