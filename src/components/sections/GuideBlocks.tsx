import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { GuideSection, QA, Source } from "@/lib/content/guides/types";
import { cn } from "@/lib/utils";

/**
 * The answer-first blocks shared by the topic guides (/counselling/<slug>) and
 * the service pages. Every word is server-rendered and visible — nothing is
 * collapsed behind JavaScript — because these are the passages search and
 * answer engines quote, and FAQ markup must match text that's on the page.
 *
 * Shape of a section: a question-shaped H2, then the direct answer (the
 * 40–60-word passage that stands on its own), then detail.
 */

const h2Class =
  "font-display text-[clamp(1.6rem,3vw,2.1rem)] leading-[1.15] text-forest";

export function GuideSections({
  sections,
  className,
}: {
  sections: GuideSection[];
  className?: string;
}) {
  return (
    <div className={cn("space-y-14", className)}>
      {sections.map((section) => (
        <Reveal key={section.heading}>
          <GuideSectionBlock section={section} />
        </Reveal>
      ))}
    </div>
  );
}

export function GuideSectionBlock({
  section,
  headingClassName,
}: {
  section: GuideSection;
  headingClassName?: string;
}) {
  return (
    <section>
      <h2 className={cn(h2Class, headingClassName)}>{section.heading}</h2>
      <p className="mt-4 border-l-2 border-mint-deep/60 pl-4 text-lg leading-[1.75] text-forest">
        {section.answer}
      </p>
      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-5 space-y-2.5">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 leading-[1.7] text-muted">
              <span
                aria-hidden="true"
                className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-mint-deep"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}
      {section.table && <GuideTable table={section.table} />}
      {section.body?.map((paragraph) => (
        <p key={paragraph} className="mt-4 leading-[1.8] text-muted">
          {paragraph}
        </p>
      ))}
    </section>
  );
}

function GuideTable({ table }: { table: NonNullable<GuideSection["table"]> }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-sage-deep/25">
      <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
        <caption className="bg-sage-mist px-4 py-3 text-left font-semibold text-forest">
          {table.caption}
        </caption>
        <thead>
          <tr className="border-b border-sage-deep/25 bg-cream">
            {table.columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-semibold text-forest">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")} className="border-b border-sage-deep/15 last:border-0">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={cell} scope="row" className="px-4 py-3 align-top font-medium text-forest">
                    {cell}
                  </th>
                ) : (
                  <td key={`${i}-${cell}`} className="px-4 py-3 align-top leading-relaxed text-muted">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GuideFaqs({
  faqs,
  heading = "Frequently asked questions",
  id = "faq",
  className,
}: {
  faqs: QA[];
  heading?: string;
  id?: string;
  className?: string;
}) {
  if (!faqs.length) return null;
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("scroll-mt-24", className)}>
      <Reveal>
        <h2 id={`${id}-heading`} className={h2Class}>
          {heading}
        </h2>
      </Reveal>
      <dl className="mt-8 divide-y divide-sage-deep/20 border-y border-sage-deep/20">
        {faqs.map((faq) => (
          <Reveal key={faq.question} className="py-6">
            <dt className="font-display text-lg leading-snug text-forest sm:text-xl">
              {faq.question}
            </dt>
            <dd className="mt-2.5 leading-[1.8] text-muted">{faq.answer}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

export function GuideSources({
  sources,
  className,
}: {
  sources: Source[];
  className?: string;
}) {
  if (!sources.length) return null;
  return (
    <section aria-labelledby="sources-heading" className={className}>
      <h2 id="sources-heading" className="text-base font-semibold text-forest">
        Sources
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-hint">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest underline decoration-mint-deep/50 underline-offset-4 hover:decoration-forest"
            >
              {source.title}
              <ExternalLink className="ml-1 inline size-3.5 align-[-0.1em] text-mint-deep" aria-hidden="true" />
            </a>
            {" — "}
            {source.publisher}
          </li>
        ))}
      </ol>
    </section>
  );
}
