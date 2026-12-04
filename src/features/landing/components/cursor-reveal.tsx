import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

// A hidden layer of small tech glyphs (brackets, plus signs, nodes, bits) laid out in a regular
// pattern, shown only inside a soft circle that follows the pointer while it's over the section.
// The pointer position goes straight into CSS variables, so moving costs no React renders.
// Only on devices that can hover; reduced motion keeps it hidden.

const RADIUS = 180;

export function CursorReveal({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const patternId = useId();

  useEffect(() => {
    const layer = ref.current;
    const area = layer?.parentElement;
    if (!layer || !area) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches)
      return;

    function handleMove(event: PointerEvent) {
      const rect = layer!.getBoundingClientRect();
      layer!.style.setProperty("--x", `${event.clientX - rect.left}px`);
      layer!.style.setProperty("--y", `${event.clientY - rect.top}px`);
      layer!.style.opacity = "1";
    }
    function handleLeave() {
      layer!.style.opacity = "0";
    }

    area.addEventListener("pointermove", handleMove);
    area.addEventListener("pointerleave", handleLeave);
    return () => {
      area.removeEventListener("pointermove", handleMove);
      area.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  const mask = `radial-gradient(${RADIUS}px circle at var(--x, -999px) var(--y, -999px), black 0%, rgb(0 0 0 / 0.55) 45%, transparent 100%)`;

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 text-green-700 opacity-0 transition-opacity duration-500",
        className,
      )}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <svg className="size-full">
        <defs>
          <pattern id={patternId} width="120" height="120" patternUnits="userSpaceOnUse">
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Row one: a plus, a pair of brackets */}
              <path d="M20 14v12M14 20h12" />
              <path d="M74 12l-6 8 6 8M86 12l6 8-6 8" />
              {/* Row two: a tiny node graph, a box */}
              <circle cx="16" cy="76" r="3" />
              <circle cx="34" cy="70" r="3" />
              <circle cx="30" cy="88" r="3" />
              <path d="M19 75l12-4M18 78l10 8M33 73l-2 12" />
              <rect x="72" y="70" width="16" height="16" rx="4" />
            </g>
            <g fill="currentColor" fontFamily="var(--font-mono)" fontSize="11" fontWeight="500">
              <text x="46" y="52">
                01
              </text>
              <text x="102" y="56">
                {"{}"}
              </text>
              <text x="54" y="112">
                {"/>"}
              </text>
            </g>
            <circle cx="108" cy="104" r="2" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
