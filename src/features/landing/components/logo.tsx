import { festive } from "@/lib/season";
import { cn } from "@/lib/utils";

/** A little Santa hat perched on the mark's corner; it shakes when the logo is hovered. */
function Hat() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="absolute -top-2.5 -right-2 size-5 origin-bottom-left group-hover/logo:animate-[wiggle_0.6s_ease-in-out]"
    >
      <path d="M3 17c2-7 6-12 13-12 2 0 4 2 4 5-2-1-4-1-5 0-2 2-1 5-1 7z" className="fill-berry" />
      <rect x="1.5" y="15.5" width="14" height="4" rx="2" className="fill-white" />
      <circle cx="20" cy="11" r="2.5" className="fill-white" />
    </svg>
  );
}

/** The square mark: a "T" with an emerald cursor. Placeholder until there's a real logo. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("relative block size-8 shrink-0", className)}>
      <svg viewBox="0 0 32 32" aria-hidden className="size-full">
        <rect width="32" height="32" rx="8" className="fill-green-900" />
        <path d="M8 10h10v3.2h-3.4V23h-3.2v-9.8H8z" className="fill-polar" />
        <rect x="19.5" y="19.8" width="4.5" height="3.2" rx="0.6" className="fill-emerald" />
      </svg>
      {festive && <Hat />}
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("group/logo flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="type-button whitespace-nowrap">The Tech Nation</span>
    </span>
  );
}
