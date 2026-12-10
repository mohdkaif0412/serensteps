import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Who stands behind a page, and how fresh it is: a small portrait, the
 * practitioner's name with her qualification and registration, and the
 * last-updated date. Used on every article, guide, service and location page,
 * so the visible credit and the JSON-LD author/reviewer always agree.
 *
 * "Reviewed by" is only claimed once it's true: `editorial.
 * practitionerReviewsArticles` in src/lib/site.ts. Until then the line credits
 * her as the author ("Written by") or the practice as publisher ("By"),
 * because a review claim that isn't real is worse than none on a health site.
 */
export function Byline({
  updated,
  role = "author",
  align = "start",
  className,
}: {
  /** ISO date of the last substantive edit. */
  updated: string;
  /** `author` for articles she wrote; `publisher` for practice pages. */
  role?: "author" | "publisher";
  align?: "start" | "center";
  className?: string;
}) {
  const person = site.practitioner;
  const reviewed = Boolean(person && site.editorial.practitionerReviewsArticles);
  const lead = reviewed
    ? role === "author"
      ? "Written and reviewed by"
      : "Reviewed by"
    : role === "author"
      ? "Written by"
      : `By ${site.name}, the practice of`;
  const qualification = person?.credentials[0];

  return (
    <div
      className={cn(
        "flex items-center gap-3.5 text-[0.98rem] leading-snug text-muted",
        align === "center" && "justify-center text-left",
        className,
      )}
    >
      {person?.photo && (
        <Image
          src="/images/isha-avatar.jpg"
          alt={`Portrait of ${person.displayName}`}
          width={48}
          height={48}
          className="size-12 shrink-0 rounded-full object-cover ring-2 ring-paper"
        />
      )}
      <p>
        {person ? (
          <>
            {lead}{" "}
            <Link
              href="/about#practitioner"
              className="font-semibold text-forest underline decoration-ember/45 decoration-[1.5px] underline-offset-[0.22em] hover:decoration-ember"
            >
              {person.displayName}
            </Link>
            {qualification ? `, ${qualification}` : `, ${person.jobTitle}`}
            {person.registration && (
              <span className="whitespace-nowrap"> · RCI CRR No. {person.registration}</span>
            )}
          </>
        ) : (
          site.name
        )}
        <br />
        Last updated <time dateTime={updated}>{dateFormat.format(new Date(updated))}</time>
      </p>
    </div>
  );
}
