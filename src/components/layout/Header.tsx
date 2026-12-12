"use client";

import Link from "next/link";
import { useSitePathname } from "@/lib/use-site-pathname";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { site, bookingCta } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = useSitePathname();
  const reduceMotion = useReducedMotionSafe();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Scroll down to read and the header slides away; scroll up a little and it
  // comes straight back. Near the top of the page it always shows. Small
  // deltas are ignored so trackpad jitter doesn't make it flicker.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      setScrolled(y > 8);
      if (y < 120) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      if (Math.abs(delta) > 6 || y < 120) lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // While the mobile menu is open, keep keyboard focus inside it, close on
  // Escape, and return focus to the toggle. (When closed the menu is `inert`,
  // so its links stay out of the tab order entirely.)
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    if (!menu) return;

    const focusables = () =>
      Array.from(
        menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );

    focusables()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Once the reader scrolls (or opens the menu) the bar becomes a floating,
  // frosted pill. Before that it sits flat on the page — and on the homepage,
  // where the forest-night hero slides up under it, it's light-on-dark.
  const floating = scrolled || open;
  const overDark = pathname === "/" && !floating;
  // Never hide while the menu is open or a keyboard user is inside the
  // header; with reduced motion it simply stays put.
  const concealed = hidden && !open && !focusWithin && !reduceMotion;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      onFocus={() => setFocusWithin(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocusWithin(false);
        }
      }}
      className={cn(
        // A fixed h-16/h-20 box: the hero's -mt-16/-mt-20 tucks under it, and
        // the page never shifts as the pill inside changes size.
        "sticky top-0 z-50 h-16 transition-transform duration-500 ease-soft will-change-transform sm:h-20",
        concealed && "-translate-y-[calc(100%+0.5rem)]",
        overDark && "on-forest",
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-6xl items-center px-2.5 sm:px-5">
        <div
          className={cn(
            "flex w-full items-center justify-between gap-4 rounded-full border transition-[height,padding,background-color,border-color,box-shadow] duration-500 ease-soft",
            floating
              ? "h-14 border-sage-deep/15 bg-paper/80 pl-4 pr-2 shadow-float backdrop-blur-xl backdrop-saturate-150 sm:h-16 sm:pl-6 sm:pr-2.5"
              : "h-16 border-transparent bg-transparent px-2.5 sm:h-20 sm:px-3",
          )}
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center"
            aria-label={`${site.name} — home`}
          >
            {/* The logo is the LCP element in the header, so it loads eagerly.
                aria-label above names the link; the image's own alt would be
                redundant here, but keeping it lets the logo stand alone if
                styles fail to load. */}
            <Logo
              priority
              // h-10 / sm:h-12 at the 795×305 ratio: 104px and 125px wide.
              sizes="(max-width: 640px) 105px, 126px"
              tone={overDark ? "dark" : "light"}
              className={cn(
                "transition-[height,transform] duration-500 ease-soft group-hover:scale-[1.03]",
                floating ? "h-9 sm:h-10" : "h-10 sm:h-12",
              )}
            />
          </Link>

          {/* Seven items + logo + CTA is too much for 768px, so the inline nav
              starts at lg and the hamburger covers md. */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {site.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative isolate rounded-full px-3.5 py-2 text-[0.98rem] font-semibold transition-colors duration-300",
                    overDark
                      ? active
                        ? "text-paper"
                        : "text-mint-pale hover:bg-paper/10 hover:text-paper"
                      : active
                        ? "text-forest"
                        : "text-muted hover:bg-sage/50 hover:text-forest",
                  )}
                >
                  {active && (
                    // The soft pill settles in under the current link (CSS,
                    // `.nav-pill` in globals.css). It used to glide between
                    // links with a Framer Motion layoutId, which put the whole
                    // animation library in every page's shared bundle.
                    <span
                      className={cn(
                        "nav-pill absolute inset-0 -z-10 rounded-full",
                        overDark ? "bg-paper/12 ring-1 ring-paper/15" : "bg-sage/70 ring-1 ring-sage-deep/10",
                      )}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href={bookingCta.href} variant="cta" size="sm">
              {bookingCta.label}
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full transition-colors lg:hidden",
              overDark
                ? "text-paper hover:bg-paper/10"
                : floating
                  ? "bg-sage/60 text-forest hover:bg-sage"
                  : "text-forest hover:bg-sage/60",
            )}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu — `inert` when closed keeps its links out of the tab order
          and the accessibility tree even while it's in the DOM for the animation. */}
      <div
        id="mobile-menu"
        ref={menuRef}
        inert={!open}
        className={cn(
          // A floating card under the pill: it overlays the page rather than
          // pushing it down.
          "absolute inset-x-2.5 top-full origin-top overflow-hidden rounded-[1.75rem] border border-sage-deep/15 bg-paper/95 shadow-float backdrop-blur-xl transition-[opacity,transform] duration-300 ease-soft sm:inset-x-5 lg:hidden",
          open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0",
        )}
      >
        <div className="px-3">
          <nav className="flex flex-col py-3" aria-label="Mobile">
            {site.nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                // Closed, this menu is transparent but still on screen as far
                // as Next's viewport prefetch can tell, so every phone would
                // fetch all seven routes (payloads and page bundles) on every
                // page load. Prefetch only once it's open.
                prefetch={open ? undefined : false}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "flex items-baseline gap-4 border-b border-sage-deep/10 px-2 py-3.5 transition-colors last:border-b-0",
                  isActive(item.href) ? "text-forest" : "text-muted hover:text-forest",
                )}
              >
                <span
                  className="w-6 text-[0.8rem] font-semibold text-mint-deep"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-display text-2xl leading-none",
                    isActive(item.href) && "text-ember",
                  )}
                >
                  {item.label}
                </span>
              </Link>
            ))}
            <div className="px-2 pb-3 pt-4">
              <Button
                href={bookingCta.href}
                prefetch={open ? undefined : false}
                variant="cta"
                size="md"
                className="w-full"
              >
                {bookingCta.label}
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
