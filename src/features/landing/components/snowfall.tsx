import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

// Festive confetti and snowflakes drifting down behind the hero. Pure CSS (the `fall` keyframes
// in index.css), so it costs nothing on the main thread; hidden when reduced motion is on.

/** A small, repeatable pseudo-random sequence, so the layout is the same on every render. */
function random(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const kinds = ["flake", "dot", "bit", "flake", "bit"] as const;
const colors = ["bg-emerald", "bg-gold", "bg-berry", "bg-green-700"];

const particles = Array.from({ length: 26 }, (_, index) => {
  const r = (n: number) => random(index * 7 + n);
  return {
    kind: kinds[index % kinds.length]!,
    color: colors[index % colors.length]!,
    left: `${r(1) * 100}%`,
    size: 6 + r(2) * 8,
    duration: 10 + r(3) * 10,
    delay: -r(4) * 20,
    drift: `${(r(5) - 0.5) * 120}px`,
    spin: `${(r(6) > 0.5 ? 1 : -1) * (180 + r(7) * 360)}deg`,
    opacity: 0.35 + r(8) * 0.45,
  };
});

function Flake({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size * 1.6} height={size * 1.6} className="text-green-700">
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" />
        <path d="M9 4l3 3 3-3M9 20l3-3 3 3" />
      </g>
    </svg>
  );
}

export function Snowfall({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden",
        className,
      )}
    >
      {particles.map((particle, index) => (
        <span
          key={index}
          className="absolute -top-8 block"
          style={
            {
              left: particle.left,
              opacity: particle.opacity,
              animation: `fall ${particle.duration}s linear ${particle.delay}s infinite`,
              "--drift": particle.drift,
              "--spin": particle.spin,
            } as CSSProperties
          }
        >
          {particle.kind === "flake" ? (
            <Flake size={particle.size} />
          ) : (
            <span
              className={cn("block", particle.color, particle.kind === "dot" && "rounded-full")}
              style={{
                width: particle.size,
                height: particle.kind === "bit" ? particle.size * 0.45 : particle.size,
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
