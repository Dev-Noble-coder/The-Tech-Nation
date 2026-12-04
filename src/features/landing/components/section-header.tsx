import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/features/landing/components/motion";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

/** A small mono caps label with an emerald dot, above a section's heading. */
export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 type-label",
        tone === "light" ? "text-green-700" : "text-emerald",
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-emerald" />
      {children}
    </span>
  );
}

/** Eyebrow and heading on the left, intro on the right (stacked on small screens). */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  tone = "light",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
}) {
  return (
    <RevealGroup className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
      <div>
        <RevealItem>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </RevealItem>
        <RevealItem
          as="h2"
          className={cn("mt-5 max-w-xl type-section", tone === "dark" && "text-white")}
        >
          {title}
        </RevealItem>
      </div>
      {intro && (
        <RevealItem
          as="p"
          className={cn(
            "max-w-lg type-lead lg:justify-self-end",
            tone === "light" ? "text-fg-body" : "text-white/65",
          )}
        >
          {intro}
        </RevealItem>
      )}
    </RevealGroup>
  );
}
