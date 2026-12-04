import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

/**
 * The ↗ at the end of a button or link. It swings to → when its button (`group/button`) or link
 * (`group`) is hovered or focused.
 */
export function HoverArrow({ className }: { className?: string }) {
  return (
    <ArrowUpRightIcon
      data-icon="inline-end"
      weight="bold"
      aria-hidden
      className={cn(
        "transition-transform duration-300 ease-out group-hover:rotate-45 group-hover/button:rotate-45 group-focus-visible:rotate-45 group-focus-visible/button:rotate-45",
        className,
      )}
    />
  );
}
