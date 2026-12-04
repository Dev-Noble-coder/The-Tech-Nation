import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// A curved divider between two sections. It's painted in the colour of the section it leads
// into (set with a text colour, e.g. `text-white`) and sits on the colour of the one it leaves.
// Two layers of the curve drift slowly between shapes, so the edge feels alive without
// drawing the eye.

const front = [
  "M0,64 C240,118 480,6 720,46 C960,86 1200,22 1440,58 L1440,120 L0,120 Z",
  "M0,46 C240,10 480,104 720,74 C960,44 1200,98 1440,42 L1440,120 L0,120 Z",
];
const back = [
  "M0,40 C300,90 540,0 840,36 C1100,66 1260,16 1440,30 L1440,120 L0,120 Z",
  "M0,70 C300,20 560,96 860,58 C1110,26 1280,84 1440,64 L1440,120 L0,120 Z",
];

export function Wave({
  className,
  flip = false,
}: {
  className?: string;
  /** For the top of a section: the curve hangs down instead of rising. */
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none relative h-14 w-full sm:h-20 lg:h-28",
        flip && "-scale-y-100",
        className,
      )}
    >
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <motion.path
          fill="currentColor"
          opacity={0.4}
          initial={{ d: back[0] }}
          animate={{ d: back }}
          transition={{ duration: 11, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        />
        <motion.path
          fill="currentColor"
          initial={{ d: front[0] }}
          animate={{ d: front }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
