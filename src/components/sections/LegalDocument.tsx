import { Container } from "@/components/ui/Container";
import { slugify } from "@/lib/utils";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Long-form reading layout for the privacy notice and the terms: one prose
 * column at a comfortable measure (`.prose-serene`, max 68ch, 1.85 leading)
 * with a short contents list beside it on wide screens.
 *
 * The contents are derived from the document's own `<h2>`s, which get stable
 * ids here — so the list can never fall out of step with the text, and every
 * section can be linked to directly (e.g. /privacy#your-rights).
 *
 * Server-rendered and static: no motion on a page people come to read
 * carefully.
 */
export function LegalDocument({
  html,
  updated,
}: {
  /** Trusted, hand-written HTML from the page module. */
  html: string;
  /** `YYYY-MM-DD` from src/lib/content/legal.ts — set as a meta line above the text. */
  updated: string;
}) {
  const headings: { id: string; text: string }[] = [];
  const withIds = html.replace(/<h2>(.*?)<\/h2>/g, (_, text: string) => {
    const id = slugify(text.replace(/<[^>]+>/g, ""));
    headings.push({ id, text });
    return `<h2 id="${id}" style="scroll-margin-top:7rem">${text}</h2>`;
  });

  return (
    <section className="pb-24 pt-4 sm:pb-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="mb-8 text-[0.95rem] font-semibold text-mint-deep">
              Last updated <time dateTime={updated}>{dateFormat.format(new Date(updated))}</time>
            </p>
            <div className="prose-serene" dangerouslySetInnerHTML={{ __html: withIds }} />
          </div>

          {headings.length > 2 && (
            <nav
              aria-label="On this page"
              className="hidden lg:col-span-3 lg:col-start-10 lg:block"
            >
              <div className="lg:sticky lg:top-28">
                <p className="text-[0.95rem] font-semibold text-mint-deep">On this page</p>
                <ol className="mt-3 border-l border-forest/15">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        className="flex min-h-11 items-center py-1.5 pl-5 text-[1rem] leading-snug text-muted transition-colors hover:text-forest"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          )}
        </div>
      </Container>
    </section>
  );
}
