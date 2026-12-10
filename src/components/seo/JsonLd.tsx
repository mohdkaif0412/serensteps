/**
 * Renders a JSON-LD structured-data script, or nothing for `null`.
 *
 * `<` is escaped as `<` (still valid JSON, identical once parsed) so text
 * from the database — a post title or FAQ answer containing "</script>" —
 * can never close the tag early and inject markup.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | null }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
