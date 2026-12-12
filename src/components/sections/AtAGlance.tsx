import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSessionTypesOrSeed } from "@/lib/queries";
import { glanceCopy, glanceFacts, type GlanceSubject } from "@/lib/content/at-a-glance";
import { cn } from "@/lib/utils";

/**
 * "At a glance" — the practical facts of a page as a plain definition list:
 * who it's for, where, format, session length, fees, how to book and who
 * you'll see. A quiet card, not a feature: cream on paper with a field-green
 * rule, small mint-deep labels, no motion, fully server-rendered.
 *
 * Every line comes from `glanceFacts` (src/lib/content/at-a-glance.ts), the
 * same function llms-full.txt reads, so the box and the plain-text version
 * always agree. Place it below the H1 and the direct answer, never above them:
 * it should never be the page's largest paint.
 */
export async function AtAGlance({
  subject,
  className,
}: {
  subject: GlanceSubject;
  className?: string;
}) {
  const facts = glanceFacts(subject, await getSessionTypesOrSeed());
  if (!facts.length) return null;

  return (
    <aside
      aria-labelledby="at-a-glance"
      className={cn("rounded-[0.5rem] border border-field/45 bg-cream px-6 py-6 sm:px-8 sm:py-7", className)}
    >
      <h2 id="at-a-glance" className="text-[0.95rem] font-semibold text-mint-deep">
        {glanceCopy.heading}
      </h2>
      <dl className="mt-3 border-t border-forest/10">
        {facts.map((fact) => (
          <div
            key={fact.term}
            className="grid gap-0.5 border-b border-forest/10 py-2.5 last:border-b-0 last:pb-0 sm:grid-cols-[9.5rem_1fr] sm:gap-5"
          >
            <dt className="text-[0.92rem] font-semibold text-forest">{fact.term}</dt>
            <dd className="text-[0.98rem] leading-relaxed text-muted">
              {fact.detail}
              {fact.link && (
                <>
                  {" "}
                  <Link
                    href={fact.link.href}
                    className="group inline-flex items-center gap-1 font-semibold text-ember"
                  >
                    <span className="link-underline">{fact.link.label}</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
