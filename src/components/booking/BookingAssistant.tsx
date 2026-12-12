"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSitePathname } from "@/lib/use-site-pathname";
import { ChatLauncher } from "@/components/booking/ChatLauncher";
import type { PublicSessionType } from "@/lib/queries";

/**
 * The panel (the whole booking flow, its step components and Framer Motion)
 * is a separate chunk, so it isn't downloaded, parsed or hydrated with the
 * page. Nothing about it is server-rendered: it's closed on arrival.
 */
const BookingChat = dynamic(
  () => import("@/components/booking/BookingChat").then((mod) => mod.BookingChat),
  { ssr: false },
);

/** Any of these means a person is here and may reach for the assistant. */
const INTERACTIONS = ["pointerdown", "pointermove", "keydown", "touchstart", "scroll"] as const;

/**
 * The booking assistant's always-present shell: the launcher button and the
 * open state. The launcher is tiny and renders with the page; the panel
 * behind it loads on the reader's first interaction, or once the browser is
 * idle after the page has loaded, whichever comes first — so it's ready
 * before anyone reaches for it, without competing with the page's first
 * paint. A tap on the launcher before then simply opens the panel the moment
 * it arrives (the launcher stays put until it does).
 *
 * Hidden on /book (the page already is the flow), on the admin, and when no
 * session types are offered. What the assistant *asks* lives in
 * `useBookingFlow`, never here — see AGENTS.md › Booking.
 */
export function BookingAssistant({
  sessionTypes,
  timeZone,
}: {
  sessionTypes: PublicSessionType[];
  timeZone: string;
}) {
  const pathname = useSitePathname();
  const hidden =
    pathname === "/book" || pathname.startsWith("/admin") || sessionTypes.length === 0;

  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);

  // Load the panel's module on first interaction, or when the browser is idle
  // after `load`.
  useEffect(() => {
    if (wanted || hidden) return;
    const load = () => setWanted(true);
    const options = { once: true, passive: true } as const;
    for (const type of INTERACTIONS) window.addEventListener(type, load, options);

    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const whenIdle = () => {
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(load, { timeout: 4000 });
      } else {
        timer = setTimeout(load, 2500);
      }
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      for (const type of INTERACTIONS) window.removeEventListener(type, load);
      window.removeEventListener("load", whenIdle);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [wanted, hidden]);

  const openPanel = useCallback(() => {
    setWanted(true);
    setOpen(true);
  }, []);

  const closePanel = useCallback(() => {
    returnFocus.current = true;
    setOpen(false);
  }, []);

  // Focus goes back to the launcher it came from, once it's rendered again.
  useEffect(() => {
    if (!open && returnFocus.current) {
      returnFocus.current = false;
      launcherRef.current?.focus();
    }
  }, [open]);

  const onReady = useCallback(() => setReady(true), []);

  return (
    <>
      {/* Once loaded it stays mounted — closed on /book and the admin — so a
          half-finished conversation survives a detour. */}
      {wanted && (
        <BookingChat
          sessionTypes={sessionTypes}
          timeZone={timeZone}
          open={open && !hidden}
          onClose={closePanel}
          onReady={onReady}
        />
      )}

      {/* The launcher hides while the panel is open — on a phone the panel
          covers the screen, and a button underneath it is just a trap. */}
      {!hidden && (!open || !ready) && (
        <ChatLauncher sessionTypes={sessionTypes} onOpen={openPanel} buttonRef={launcherRef} />
      )}
    </>
  );
}
