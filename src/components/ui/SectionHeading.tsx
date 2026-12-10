import type { ElementType, ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  /** Heading text. `<em>` renders upright (see the emphasis budget in globals.css). */
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: ElementType;
  className?: string;
  /** Use on dark (forest) surfaces to flip the text colors. */
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
  className,
  tone = "dark",
}: SectionHeadingProps) {
  const onForest = tone === "light";
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow tone={onForest ? "light" : "dark"}>{eyebrow}</Eyebrow>
      )}
      <Tag
        className={cn(
          "font-display text-title",
          onForest ? "text-paper" : "text-forest",
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={cn(
            "mt-4 max-w-[62ch] text-lg leading-[1.75]",
            onForest ? "text-mint-pale" : "text-muted",
            align === "center" && "mx-auto",
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
