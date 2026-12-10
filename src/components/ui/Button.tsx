import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ember" | "sun" | "accent" | "outline" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

// A gentle hover-lift and a soft press. No bounce: this is a calm site.
// The focus ring is deliberately NOT set here — the global `:focus-visible`
// rule owns it, so it can flip to pure mint inside `.on-forest` bands.
const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-soft disabled:opacity-60 disabled:pointer-events-none cursor-pointer active:translate-y-0 active:scale-[0.985] active:shadow-soft";

const variants: Record<Variant, string> = {
  // Deep, grounding green — the workhorse dark CTA
  primary:
    "bg-forest text-paper shadow-soft hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-lift",
  // The light, on light surfaces: ember with paper text (5.8:1). The primary
  // call to action everywhere that isn't a deep-green band.
  ember:
    "bg-ember text-paper shadow-paper hover:-translate-y-0.5 hover:bg-ember-hover hover:shadow-lift",
  // The light, on dark surfaces: sunlight with forest text (6.8:1).
  sun: "bg-sunlight text-forest-deep shadow-glow hover:-translate-y-0.5 hover:brightness-[1.04]",
  // Kept for existing call sites — the old mint CTA now carries the light.
  accent:
    "bg-ember text-paper shadow-paper hover:-translate-y-0.5 hover:bg-ember-hover hover:shadow-lift",
  outline:
    "border border-field/70 text-forest hover:-translate-y-0.5 hover:border-forest hover:bg-linen",
  "outline-light":
    "border border-mint-pale/50 text-paper hover:-translate-y-0.5 hover:border-paper hover:bg-paper/10",
  ghost: "text-forest hover:bg-sage/60",
};

const sizes: Record<Size, string> = {
  // Every size clears the 44px tap target.
  sm: "min-h-11 text-[0.95rem] px-4 py-2",
  md: "min-h-11 text-base px-5 py-2.5",
  lg: "min-h-13 text-[1.05rem] px-6 py-3",
};

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  href?: string;
};

type ButtonProps = BaseProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement> & AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof BaseProps
  >;

const isExternal = (href: string) =>
  /^https?:\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");

export function Button({
  variant = "primary",
  size = "md",
  className,
  href,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    if (isExternal(href)) {
      return (
        <a
          href={href}
          className={classes}
          target={anchorProps.target ?? "_blank"}
          rel={anchorProps.rel ?? "noopener noreferrer"}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
