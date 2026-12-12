import Link from "next/link";
import Image from "next/image";
import { practitionerName, site } from "@/lib/site";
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
 * A review is only claimed where it's true, per `editorial` in src/lib/site.ts:
 * "Written and clinically reviewed by" on articles (`role="author"`) and
 * "Reviewed by" on the counselling guides (`role="reviewer"`), each matching
 * the page's `reviewedBy` / `lastReviewed` schema. Otherwise the line credits
 * her as the author ("Written by") or the practice as publisher ("By"),
 * because a review claim that isn't real is worse than none on a health site.
 * Service and location pages are `publisher`: they never claim a review.
 */
export function Byline({
  updated,
  role = "author",
  align = "start",
  className,
}: {
  /** ISO date of the last substantive edit. */
  updated: string;
  /**
   * `author` for articles she wrote; `reviewer` for the counselling guides she
   * reviewed; `publisher` for the practice's own pages.
   */
  role?: "author" | "reviewer" | "publisher";
  align?: "start" | "center";
  className?: string;
}) {
  const person = site.practitioner;
  const authorReviewed = Boolean(
    person && role === "author" && site.editorial.practitionerReviewsArticles,
  );
  const guideReviewed = Boolean(
    person && role === "reviewer" && site.editorial.practitionerReviewsGuides,
  );
  const lead = authorReviewed
    ? "Written and clinically reviewed by"
    : guideReviewed
      ? "Reviewed by"
      : role === "author"
        ? "Written by"
        : `By ${site.name}, the practice of`;
  const name = practitionerName();
  // Her title and first qualification, where she's credited as the expert.
  const credit =
    person && role !== "publisher"
      ? [person.jobTitle, person.credentials[0]].filter(Boolean).join(", ")
      : (person?.credentials[0] ?? person?.jobTitle);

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
          alt={`Portrait of ${name}`}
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
              {name}
            </Link>
            {credit && `, ${credit}`}
            {person.registration && (
              <>
                {" · "}registered with the {site.registrationBody.shortName}{" "}
                <span className="whitespace-nowrap">(CRR No. {person.registration})</span>
              </>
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
