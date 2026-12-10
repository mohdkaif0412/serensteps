"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { Placeholder } from "@/components/ui/Placeholder";
import { introVideoCopy } from "@/lib/content/home";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * "Meet Ms. Isha": a short self-hosted video, behind its poster.
 *
 * Nothing but the poster loads until someone presses play: then the <video>
 * mounts with `preload="none"`, starts, and shows its captions by default (the
 * WebVTT track is required alongside the file). The box keeps its 16:9 shape
 * throughout, so there's no layout shift.
 *
 * Until `introVideo.src` is set in src/lib/site.ts the slot shows the shot
 * brief in development and nothing at all in production.
 */
export function IntroVideo({ className }: { className?: string }) {
  const { src, captions, poster } = site.introVideo;
  const [playing, setPlaying] = useState(false);

  if (!src) {
    if (process.env.NODE_ENV === "production") return null;
    return (
      <Placeholder
        label="Meet Ms. Isha video"
        brief={introVideoCopy.brief}
        className={cn("aspect-video w-full rounded-[0.75rem]", className)}
      />
    );
  }

  return (
    <figure className={cn("relative aspect-video w-full overflow-hidden rounded-[0.75rem] bg-forest-deep shadow-lift", className)}>
      {playing ? (
        <video
          controls
          autoPlay
          playsInline
          preload="none"
          poster={poster}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={src} type="video/mp4" />
          {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full"
        >
          <Image src={poster} alt="" fill sizes="(max-width: 1024px) 92vw, 36vw" className="object-cover" />
          <span className="absolute inset-0 bg-forest-deep/25 transition-colors group-hover:bg-forest-deep/15" />
          <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-forest shadow-lift transition-transform duration-300 group-hover:scale-105">
            <Play className="ml-1 size-6" aria-hidden="true" />
          </span>
          <span className="sr-only">
            {introVideoCopy.play}: {introVideoCopy.label}
          </span>
        </button>
      )}
      <figcaption className="sr-only">
        {introVideoCopy.label}. {introVideoCopy.captionsNote}
      </figcaption>
    </figure>
  );
}
