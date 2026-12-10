"use client";

import Link from "next/link";
import { useSitePathname } from "@/lib/use-site-pathname";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { site, bookingCta } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = useSitePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

  // On the homepage the hero is forest-night and slides up under the header,
  // so until the reader scrolls (or opens the menu) the header is light-on-dark.
  const overDark = pathname === "/" && !scrolled && !open;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-b border-sage-deep/15 bg-paper/85 shadow-soft backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
        overDark && "on-forest",
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-20">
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
              tone={overDark ? "dark" : "light"}
              className="h-10 transition-transform duration-500 ease-soft group-hover:scale-[1.03] sm:h-12"
            />
          </Link>

          {/* Seven items + logo + CTA is too much for 768px, so the inline nav
              starts at lg and the hamburger covers md. */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-2 text-[1rem] font-semibold transition-colors",
                  overDark
                    ? isActive(item.href)
                      ? "text-paper"
                      : "text-mint-pale hover:text-paper"
                    : isActive(item.href)
                      ? "text-forest"
                      : "text-muted hover:text-forest",
                )}
              >
                {item.label}
                {isActive(item.href) && (
                  // Shared layoutId → the mint underline glides between links
                  // as the route changes.
                  <motion.span
                    layoutId="nav-indicator"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 34 }
                    }
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full",
                      overDark ? "bg-sunlight" : "bg-ember",
                    )}
                    aria-hidden="true"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href={bookingCta.href} variant={overDark ? "sun" : "ember"} size="sm">
              {bookingCta.label}
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full transition-colors lg:hidden",
              overDark ? "text-paper hover:bg-paper/10" : "text-forest hover:bg-sage/60",
            )}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu — `inert` when closed keeps its links out of the tab order
          and the accessibility tree even while it's in the DOM for the animation. */}
      <div
        id="mobile-menu"
        ref={menuRef}
        inert={!open}
        className={cn(
          "overflow-hidden border-sage-deep/15 bg-paper/95 backdrop-blur-md transition-[max-height,opacity] duration-300 ease-soft lg:hidden",
          open ? "max-h-[560px] border-b opacity-100 shadow-soft" : "max-h-0 opacity-0",
        )}
      >
        <Container>
          <nav className="flex flex-col py-4" aria-label="Mobile">
            {site.nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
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
              <Button href={bookingCta.href} variant="ember" size="md" className="w-full">
                {bookingCta.label}
              </Button>
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}
