import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

/**
 * "About the author" at the foot of every article — the named, registered
 * practitioner, linked to her full profile on /about. Mirrors the BlogPosting
 * `author` node, so the page and the markup credit the same person.
 */
export function AuthorBox() {
  const person = site.practitioner;
  if (!person) return null;
  const reviewed = site.editorial.practitionerReviewsArticles;

  return (
    <aside
      aria-labelledby="author-heading"
      className="mt-16 flex flex-col gap-5 rounded-[2rem] border border-sage-deep/25 bg-cream p-6 sm:flex-row sm:items-start sm:p-8"
    >
      <span
        aria-hidden="true"
        className="grid size-16 shrink-0 place-items-center rounded-full bg-forest font-display text-3xl text-mint"
      >
        {person.name.charAt(0)}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold uppercase tracking-wide text-mint-deep">
          {reviewed ? "Written and clinically reviewed by" : "About the author"}
        </p>
        <h2 id="author-heading" className="mt-1 font-display text-2xl text-forest">
          <Link href="/about#practitioner" className="link-underline">
            {person.displayName}
          </Link>
        </h2>
        <p className="mt-1 text-muted">
          {person.jobTitle}, founder of {site.name}
          {person.registration &&
            ` · RCI-registered (CRR No. ${person.registration})`}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          This article is general information to help you understand what you
          might be going through. It isn&rsquo;t a diagnosis, and it isn&rsquo;t a
          substitute for care from a professional who knows your situation.
        </p>
        <Link
          href="/about#practitioner"
          className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-deep"
        >
          Read {person.displayName}&rsquo;s profile
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </aside>
  );
}
