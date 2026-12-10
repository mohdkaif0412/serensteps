import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HandIcon, type HandIconName } from "@/components/ui/HandIcon";
import { RCI_URL } from "@/lib/content/about";
import { credentialsStrip } from "@/lib/content/trust";

/**
 * The credentials strip directly under the homepage hero: qualification ·
 * registration · years · languages · formats, set as one ruled line of small
 * facts. Each fact only appears once it's confirmed in src/lib/site.ts, so the
 * strip grows as the owner fills the placeholders in and never shows a blank.
 *
 * The registration is the one fact anyone can verify, so it links to the
 * Rehabilitation Council of India.
 */
export function CredentialsStrip() {
  type Item = { icon: HandIconName; text: string; href?: string };
  const all: Item[] = [
    { icon: "leaf", text: credentialsStrip.qualification },
    { icon: "check", text: credentialsStrip.registration, href: RCI_URL },
    { icon: "path", text: credentialsStrip.years },
    { icon: "chat", text: credentialsStrip.languages },
    { icon: "sun", text: credentialsStrip.formats },
  ];
  const items = all.filter((item) => item.text);

  if (items.length < 2) return null;

  return (
    <section aria-label={credentialsStrip.label} className="relative bg-paper pt-10 sm:pt-12">
      <Container size="wide">
        <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-3 border-y border-forest/12 py-5 text-[1rem] text-forest lg:gap-x-16">
          {items.map((item) => (
            <li key={item.text} className="flex items-center gap-2.5">
              <HandIcon name={item.icon} className="size-5 text-ember" />
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-1.5 font-semibold"
                >
                  <span className="link-underline">{item.text}</span>
                  <ExternalLink className="size-3.5 text-mint-deep" aria-hidden="true" />
                  <span className="sr-only">(opens the Rehabilitation Council of India site)</span>
                </a>
              ) : (
                <span className="font-semibold">{item.text}</span>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
