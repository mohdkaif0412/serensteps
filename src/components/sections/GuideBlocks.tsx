import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { HandIcon } from "@/components/ui/HandIcon";
import type { GuideSection, InlineLink, QA, Source } from "@/lib/content/guides/types";
import { cn, slugify } from "@/lib/utils";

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
  "font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.12] tracking-[-0.015em] text-forest";

/** Stable anchor for a section, from its heading — used by the guide contents. */
export const guideSectionId = (heading: string) => slugify(heading);

export function GuideSections({
  sections,
  className,
}: {
  sections: GuideSection[];
  className?: string;
}) {
  return (
    <div className={cn("space-y-14", className)}>
      {sections.map((section, i) => (
        <Reveal key={section.heading} motion={i % 2 ? "fade" : "settle"}>
          <GuideSectionBlock section={section} id={guideSectionId(section.heading)} />
        </Reveal>
      ))}
    </div>
  );
}

export function GuideSectionBlock({
  section,
  headingClassName,
  id,
}: {
  section: GuideSection;
  headingClassName?: string;
  /** Anchor for an "on this page" contents. */
  id?: string;
}) {
  return (
    <section id={id} className={cn(id && "scroll-mt-28")}>
      <h2 className={cn(h2Class, headingClassName)}>{section.heading}</h2>
      {/* The direct answer: set a step larger, in forest, so it reads as the
          passage that stands on its own. */}
      <p className="mt-5 text-[1.2rem] leading-[1.7] text-forest sm:text-[1.28rem]">
        {section.answer}
      </p>
      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-6 space-y-3 border-l border-forest/15 pl-5 sm:pl-6">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3.5 text-[1.075rem] leading-[1.7] text-forest/90">
              <HandIcon name="check" className="mt-[0.15em] size-5 text-ember" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}
      {section.table && <GuideTable table={section.table} />}
      {section.body?.map((paragraph) => (
        <p key={paragraph} className="mt-5 text-[1.075rem] leading-[1.8] text-muted">
          {paragraph}
        </p>
      ))}
      {section.link && (
        <p className="mt-5 text-[1.075rem] leading-[1.8] text-muted">
          <InlineLinkText link={section.link} />
        </p>
      )}
    </section>
  );
}

/** "before <label> after", with the label as a descriptive internal link. */
export function InlineLinkText({ link }: { link: InlineLink }) {
  return (
    <>
      {link.before}
      <Link
        href={link.href}
        className="font-semibold text-forest underline decoration-ember/45 decoration-[1.5px] underline-offset-[0.22em] transition-colors hover:decoration-ember"
      >
        {link.label}
      </Link>
      {link.after}
    </>
  );
}

function GuideTable({ table }: { table: NonNullable<GuideSection["table"]> }) {
  return (
    // Focusable so keyboard users can scroll it sideways on a narrow screen.
    <div
      tabIndex={0}
      role="region"
      aria-label={table.caption}
      className="mt-8 overflow-x-auto border-y border-forest/20"
    >
      <table className="w-full min-w-[32rem] border-collapse text-left text-[0.98rem]">
        <caption className="pb-3 pt-4 text-left font-display text-[1.15rem] text-forest">
          {table.caption}
        </caption>
        <thead>
          <tr className="border-b border-forest/20">
            {table.columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-semibold text-mint-deep first:pl-0">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")} className="border-b border-forest/10 last:border-0">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={cell} scope="row" className="py-3.5 pl-0 pr-4 align-top font-semibold text-forest">
                    {cell}
                  </th>
                ) : (
                  <td key={`${i}-${cell}`} className="px-4 py-3.5 align-top leading-relaxed text-muted">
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
      <dl className="mt-8 border-t border-forest/20">
        {faqs.map((faq, i) => (
          <Reveal
            key={faq.question}
            motion="fade"
            className="relative border-b border-forest/10 py-7 pl-11 sm:pl-14"
          >
            <dt className="font-display text-[1.25rem] leading-snug text-forest sm:text-[1.4rem]">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[2.05rem] font-display text-[1.05rem] text-ember [font-variation-settings:'SOFT'_100]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {faq.question}
            </dt>
            <dd className="mt-3 text-[1.05rem] leading-[1.8] text-muted">{faq.answer}</dd>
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
      <h2 id="sources-heading" className="font-display text-[1.25rem] text-forest">
        Sources
      </h2>
      <ol className="mt-3 list-decimal space-y-2 border-t border-forest/10 pl-5 pt-4 text-[0.95rem] leading-relaxed text-muted marker:font-display marker:text-ember">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest underline decoration-ember/40 underline-offset-4 hover:decoration-ember"
            >
              {source.title}
              <ExternalLink className="ml-1 inline size-3.5 align-[-0.1em] text-ember" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {" — "}
            {source.publisher}
          </li>
        ))}
      </ol>
    </section>
  );
}
