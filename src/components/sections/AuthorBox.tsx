import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { RCI_URL } from "@/lib/content/about";
import { practitionerName, registrationBadge, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * "About the author" at the foot of every article — the named, registered
 * practitioner, linked to her full profile on /about. Mirrors the BlogPosting
 * `author` node, so the page and the markup credit the same person.
 *
 * Set as a pinned note rather than a boxed card: a portrait in the pebble
 * frame (or her initial on a pebble until the photo arrives), credentials
 * anyone can verify, and the "general information" caveat.
 */
export function AuthorBox({
  className,
  kind = "page",
}: {
  className?: string;
  /**
   * `article` for journal posts, which she wrote and has clinically reviewed
   * (`editorial.practitionerReviewsArticles`). `page` for the practice's own
   * service and location pages, which don't claim a review. `guide` for the
   * counselling guides, which she has reviewed
   * (`editorial.practitionerReviewsGuides`).
   */
  kind?: "article" | "guide" | "page";
}) {
  const person = site.practitioner;
  if (!person) return null;
  const reviewed =
    (kind === "article" && site.editorial.practitionerReviewsArticles) ||
    (kind === "guide" && site.editorial.practitionerReviewsGuides);
  const name = practitionerName();

  return (
    <aside
      aria-labelledby="author-heading"
      className={cn(
        "paper-note mt-16 grid gap-6 rounded-[0.35rem] px-6 pb-8 pt-10 sm:grid-cols-[7rem_1fr] sm:gap-8 sm:px-9 sm:pb-9 sm:pt-11",
        className,
      )}
    >
      {person.photo ? (
        <Photo
          // A head-and-shoulders crop of the same portrait: at 112px the
          // full-length photo would leave her face a few pixels wide.
          image={{ src: "/images/isha-avatar.jpg", alt: `Portrait of ${name}` }}
          mask="pebble"
          sizes="112px"
          className="size-24 sm:size-28"
        />
      ) : (
        <span
          aria-hidden="true"
          className="grid size-24 place-items-center rounded-[46%_54%_48%_52%/55%_45%_55%_45%] bg-forest font-display text-[2.6rem] text-mint [font-variation-settings:'SOFT'_100] sm:size-28"
        >
          {person.name.charAt(0)}
        </span>
      )}

      <div className="min-w-0">
        <p className="text-[0.95rem] font-semibold text-mint-deep">
          {reviewed
            ? kind === "guide"
              ? "Reviewed by"
              : "Written and clinically reviewed by"
            : "About the author"}
        </p>
        {/* Not a heading: the same card sits on dozens of pages, and an h2
            reading only her name added nothing to any page's outline. */}
        <p id="author-heading" className="mt-1 font-display text-[1.9rem] leading-tight text-forest">
          <Link href="/about#practitioner" className="link-underline">
            {name}
          </Link>
        </p>
        <p className="mt-1.5 text-[1.05rem] text-forest">
          {person.jobTitle}, founder of {site.name}
        </p>

        {(person.credentials.length > 0 || person.registration) && (
          <ul className="mt-4 flex flex-wrap gap-2 text-[0.92rem]">
            {person.credentials.map((credential) => (
              <li
                key={credential}
                className="rounded-full border border-forest/15 bg-paper px-3 py-1 text-forest"
              >
                {credential}
              </li>
            ))}
            {person.registration && (
              <li>
                <a
                  href={RCI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-ember/35 bg-paper px-3 py-1 font-semibold text-ember transition-colors hover:border-ember"
                >
                  {registrationBadge()}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens the Rehabilitation Council of India site)</span>
                </a>
              </li>
            )}
          </ul>
        )}

        <p className="mt-5 max-w-[58ch] text-[1rem] leading-relaxed text-muted">
          This {kind === "article" ? "article" : kind === "guide" ? "guide" : "page"} is general information to help you understand what you
          might be going through. It isn&rsquo;t a diagnosis, and it isn&rsquo;t a
          substitute for care from a professional who knows your situation.
        </p>
        <Link
          href="/about#practitioner"
          className="group mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-ember"
        >
          <span className="link-underline">Read {name}&rsquo;s profile</span>
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </aside>
  );
}
