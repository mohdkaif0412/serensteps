"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Botanical } from "@/components/ui/Botanical";
import { cn } from "@/lib/utils";

/**
 * A Google map that loads only when asked.
 *
 * `embedUrl` is blank until the practice's map pin is confirmed in site.ts
 * (coordinates or the Google Business Profile link). With no embed the map
 * isn't drawn at all; `linkFallback` then keeps the same box with just an
 * "Open in Google Maps" link, which requests nothing from Google either.
 *
 * Until the visitor presses "Show the map", nothing from Google is requested:
 * no third-party cookies, no 600 KB of map scripts in the page's performance
 * budget. The box is the same size before and after, so there's no layout
 * shift, and the "Open in Google Maps" link works without JavaScript.
 */
export function MapEmbed({
  embedUrl,
  linkUrl,
  title,
  className,
  linkFallback = false,
}: {
  embedUrl: string;
  linkUrl: string;
  /** With no embed, show a plain link to Google Maps in the same box. */
  linkFallback?: boolean;
  /** Accessible name for the iframe, e.g. "Map: Serene Steps, Dhakoli, Zirakpur". */
  title: string;
  className?: string;
}) {
  const [shown, setShown] = useState(false);
  if (!embedUrl && !(linkFallback && linkUrl)) return null;

  return (
    <div
      className={cn(
        "relative aspect-[4/3] overflow-hidden rounded-[0.75rem] bg-sage-mist shadow-soft sm:aspect-[16/10]",
        className,
      )}
    >
      {!embedUrl ? (
        <div className="absolute inset-0 grid place-items-center p-6 text-center">
          <Botanical
            name="sprig"
            className="pointer-events-none absolute -right-4 bottom-4 h-28 w-auto rotate-[18deg] text-sage-deep/35"
          />
          <div className="relative">
            <MapPin className="mx-auto size-8 text-ember" aria-hidden="true" />
            <a
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-paper shadow-soft transition-colors hover:bg-forest-deep"
            >
              Open the address in Google Maps
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      ) : shown ? (
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-6 text-center">
          <Botanical
            name="sprig"
            className="pointer-events-none absolute -right-4 bottom-4 h-28 w-auto rotate-[18deg] text-sage-deep/35"
          />
          <div className="relative">
            <MapPin className="mx-auto size-8 text-ember" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setShown(true)}
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-paper shadow-soft transition-colors hover:bg-forest-deep"
            >
              Show the map
            </button>
            <p className="mx-auto mt-3 max-w-[34ch] text-[0.92rem] leading-relaxed text-muted">
              Loads Google Maps, which may set cookies.{" "}
              <a
                href={linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-forest underline decoration-ember/45 underline-offset-[0.2em] hover:decoration-ember"
              >
                Open in Google Maps
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
