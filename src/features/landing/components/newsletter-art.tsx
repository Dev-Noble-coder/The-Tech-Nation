import { motion } from "motion/react";
import { ease } from "@/features/landing/lib/motion";

// The newsletter's illustration: an open envelope whose letter (a little page of code) slides up
// out of it when it scrolls into view, a paper plane looping in on a dashed trail, and the hero's
// dots and sparkles around them. Drawn here, no images.

const viewport = { once: true, amount: 0.4 } as const;

export function NewsletterArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 300" className={className} aria-hidden>
      {/* A soft swell behind it all. */}
      <path
        d="M80 70c40-46 132-58 196-34 64 25 118 82 112 144-6 61-74 106-146 112-73 6-150-26-180-80C34 158 40 116 80 70z"
        fill="var(--polar-200)"
      />

      {/* The letter, sliding up out of the envelope. */}
      <motion.g
        initial={{ y: 70 }}
        whileInView={{ y: 0 }}
        viewport={viewport}
        transition={{ duration: 1, ease, delay: 0.2 }}
      >
        <rect x="140" y="72" width="140" height="150" rx="12" fill="var(--white, #fff)" />
        <rect x="158" y="92" width="56" height="10" rx="5" fill="var(--emerald)" />
        <rect
          x="158"
          y="114"
          width="100"
          height="8"
          rx="4"
          fill="var(--green-900)"
          opacity="0.25"
        />
        <rect x="170" y="130" width="78" height="8" rx="4" fill="var(--gold)" />
        <rect x="170" y="146" width="88" height="8" rx="4" fill="var(--green-900)" opacity="0.15" />
        <rect x="158" y="162" width="46" height="8" rx="4" fill="var(--green-900)" opacity="0.25" />
      </motion.g>

      {/* The envelope: back flap, then the front pocket over the letter. */}
      <path
        d="M120 160l90 58 90-58v96a12 12 0 0 1-12 12H132a12 12 0 0 1-12-12z"
        fill="var(--green-800)"
      />
      <path
        d="M120 168l90 62 90-62v88a12 12 0 0 1-12 12H132a12 12 0 0 1-12-12z"
        fill="var(--green-900)"
      />
      <path
        d="M120 268l78-58M300 268l-78-58"
        stroke="var(--green-950)"
        strokeWidth="3"
        opacity="0.5"
      />

      {/* A paper plane on a looping dashed trail. */}
      <motion.path
        d="M40 230 C 30 160, 110 150, 96 110 C 86 80, 40 90, 60 60 C 76 36, 120 40, 150 34"
        fill="none"
        stroke="var(--green-700)"
        strokeWidth="2"
        strokeDasharray="5 7"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={viewport}
        transition={{ duration: 1.4, ease, delay: 0.3 }}
      />
      <motion.g
        initial={{ opacity: 0, x: -20, y: 10 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.8, ease, delay: 1.2 }}
      >
        <motion.g
          animate={{ y: [0, -6, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M150 20l58 12-44 30-4-18z" fill="var(--emerald)" />
          <path d="M160 44l48-12-40 22z" fill="var(--green-900)" opacity="0.35" />
          <path
            d="M150 20l10 24 4 18"
            fill="none"
            stroke="var(--green-950)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </motion.g>
      </motion.g>

      {/* Dots and sparkles. */}
      <circle cx="350" cy="70" r="9" fill="var(--emerald)" />
      <circle cx="372" cy="210" r="6" fill="var(--berry)" />
      <circle cx="318" cy="40" r="4" fill="var(--green-900)" />
      <circle cx="58" cy="270" r="5" fill="var(--gold)" />
      {[
        { x: 340, y: 140, s: 12, d: 0 },
        { x: 100, y: 200, s: 9, d: 1 },
      ].map((sparkle) => (
        <motion.path
          key={sparkle.x}
          d={`M${sparkle.x} ${sparkle.y - sparkle.s} Q${sparkle.x} ${sparkle.y} ${sparkle.x + sparkle.s} ${sparkle.y} Q${sparkle.x} ${sparkle.y} ${sparkle.x} ${sparkle.y + sparkle.s} Q${sparkle.x} ${sparkle.y} ${sparkle.x - sparkle.s} ${sparkle.y} Q${sparkle.x} ${sparkle.y} ${sparkle.x} ${sparkle.y - sparkle.s}Z`}
          fill="var(--gold)"
          style={{ originX: 0.5, originY: 0.5 }}
          animate={{ scale: [1, 0.55, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: sparkle.d }}
        />
      ))}
    </svg>
  );
}
