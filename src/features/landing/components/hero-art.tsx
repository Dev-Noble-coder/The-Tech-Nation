import { motion } from "motion/react";
import { useId } from "react";
import { ease } from "@/features/landing/lib/motion";

// The hero's illustration: one "build" scene (a code editor, a phone wireframe, a node graph)
// seen through four diagonal capsule windows that grow open on load, with outlined echoes of the
// capsules, floating dots and twinkling sparkles around them. All drawn here, no images.

/**
 * The windows, in the leaning frame (turned 35° about the middle): centre and length. They are
 * 92 wide and 120 apart, so neighbours keep a clear gap.
 */
const capsules = [
  { cx: 120, cy: 466, h: 300 },
  { cx: 240, cy: 342, h: 480 },
  { cx: 360, cy: 258, h: 460 },
  { cx: 480, cy: 160, h: 300 },
];
const WIDTH = 92;
const LEAN = 35;

const dots = [
  { cx: 58, cy: 150, r: 10, fill: "var(--emerald)", dur: 5 },
  { cx: 566, cy: 440, r: 8, fill: "var(--gold)", dur: 6 },
  { cx: 96, cy: 515, r: 6, fill: "var(--berry)", dur: 4.5 },
  { cx: 556, cy: 92, r: 12, fill: "var(--green-900)", dur: 7 },
  { cx: 330, cy: 78, r: 5, fill: "var(--emerald)", dur: 5.5 },
  { cx: 250, cy: 530, r: 7, fill: "var(--green-700)", dur: 6.5 },
];

const sparkles = [
  { x: 84, y: 255, size: 22, delay: 0 },
  { x: 548, y: 530, size: 26, delay: 1.2 },
  { x: 455, y: 76, size: 16, delay: 0.6 },
];

/** Code lines in the editor: indent, width, colour. */
const code = [
  [0, 150, "var(--emerald)"],
  [24, 210, "var(--polar)"],
  [48, 120, "var(--gold)"],
  [48, 170, "var(--polar-200)"],
  [24, 90, "var(--polar)"],
  [0, 60, "var(--emerald)"],
  [0, 180, "var(--polar-200)"],
] as const;

function Sparkle({ x, y, size, delay }: (typeof sparkles)[number]) {
  const s = size / 2;
  return (
    <motion.path
      d={`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`}
      fill="var(--gold)"
      style={{ originX: 0.5, originY: 0.5 }}
      animate={{ scale: [1, 0.55, 1], opacity: [1, 0.5, 1], rotate: [0, 45, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

function Scene() {
  return (
    <>
      {/* Larger than the canvas, so the windows never run off the scene. */}
      <rect x="-300" y="-300" width="1200" height="1200" fill="var(--green-900)" />
      <circle cx="440" cy="170" r="180" fill="var(--green-800)" />
      <circle cx="120" cy="520" r="140" fill="var(--green-800)" />

      {/* Code editor */}
      <rect x="40" y="140" width="370" height="270" rx="22" fill="var(--green-950)" />
      <circle cx="68" cy="168" r="6" fill="var(--berry)" />
      <circle cx="88" cy="168" r="6" fill="var(--gold)" />
      <circle cx="108" cy="168" r="6" fill="var(--emerald)" />
      {code.map(([indent, width, color], index) => (
        <rect
          key={index}
          x={70 + indent}
          y={205 + index * 27}
          width={width}
          height="11"
          rx="5.5"
          fill={color}
          opacity={color === "var(--polar-200)" ? 0.45 : 0.9}
        />
      ))}

      {/* Phone wireframe */}
      <rect x="330" y="250" width="200" height="330" rx="30" fill="var(--polar)" />
      <rect x="400" y="264" width="60" height="10" rx="5" fill="var(--green-900)" opacity="0.15" />
      <rect x="350" y="292" width="160" height="84" rx="16" fill="var(--emerald)" />
      <circle cx="378" cy="318" r="12" fill="var(--polar)" />
      <rect x="350" y="394" width="130" height="10" rx="5" fill="var(--green-900)" opacity="0.35" />
      <rect x="350" y="414" width="160" height="10" rx="5" fill="var(--green-900)" opacity="0.15" />
      <rect x="350" y="434" width="100" height="10" rx="5" fill="var(--green-900)" opacity="0.15" />
      <rect x="350" y="462" width="74" height="54" rx="12" fill="var(--polar-200)" />
      <rect x="436" y="462" width="74" height="54" rx="12" fill="var(--polar-200)" />
      <rect x="350" y="530" width="160" height="34" rx="17" fill="var(--green-900)" />

      {/* Node graph */}
      <g stroke="var(--polar)" strokeOpacity="0.5" strokeWidth="3">
        <line x1="460" y1="70" x2="545" y2="130" />
        <line x1="545" y1="130" x2="470" y2="200" />
        <line x1="460" y1="70" x2="470" y2="200" />
      </g>
      <circle cx="460" cy="70" r="15" fill="var(--emerald)" />
      <circle cx="545" cy="130" r="12" fill="var(--polar)" />
      <circle cx="470" cy="200" r="17" fill="var(--gold)" />

      {/* A tag and a cursor */}
      <text
        x="62"
        y="530"
        fill="var(--emerald)"
        fontSize="84"
        fontWeight="600"
        fontFamily="var(--font-mono)"
      >
        {"</>"}
      </text>
      <path
        d="M292 432l0 64 16-16 12 26 12-6-12-25 22-1z"
        fill="var(--white, #fff)"
        stroke="var(--green-950)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </>
  );
}

export function HeroArt({ className }: { className?: string }) {
  const clipId = useId();

  return (
    // The windows sit in the middle band of the 600×600 frame, so the view trims the empty top and
    // bottom to keep the illustration balanced in its column.
    <svg viewBox="0 50 600 500" className={className} aria-hidden>
      <defs>
        <clipPath id={clipId}>
          {capsules.map((capsule, index) => (
            // Only the length animates, opening each window out from its middle.
            <motion.rect
              key={index}
              x={capsule.cx - WIDTH / 2}
              width={WIDTH}
              rx={WIDTH / 2}
              initial={{ y: capsule.cy - WIDTH / 2, height: WIDTH }}
              animate={{ y: capsule.cy - capsule.h / 2, height: capsule.h }}
              transition={{ duration: 1.1, ease, delay: 0.25 + index * 0.1 }}
            />
          ))}
        </clipPath>
      </defs>

      {/*
        The windows are upright in their own frame, and this plain group leans the frame. (Motion
        owns `transform` on its own elements, so the lean can't sit on the rects themselves.)
        The scene is turned back the other way inside, so it stays upright behind the windows.
      */}
      {/* Leaning, the windows span ~680 units across; scaled to fit the canvas with room for the dots. */}
      <g transform="translate(300 300) scale(0.78) translate(-292 -300)">
        <g transform={`rotate(${LEAN} 300 300)`}>
          {[1, 3].map((index) => {
            const capsule = capsules[index]!;
            return (
              // Outlined echoes beside the windows.
              <motion.rect
                key={index}
                x={capsule.cx - WIDTH / 2 + 24}
                y={capsule.cy - capsule.h / 2 - 34}
                width={WIDTH}
                height={capsule.h}
                rx={WIDTH / 2}
                fill="none"
                stroke="var(--green-900)"
                strokeOpacity="0.2"
                strokeWidth="2"
                strokeDasharray="6 8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.9 }}
              />
            );
          })}

          <g clipPath={`url(#${clipId})`}>
            <g transform={`rotate(${-LEAN} 300 300)`}>
              <Scene />
            </g>
          </g>
        </g>
      </g>

      {dots.map((dot, index) => (
        <motion.circle
          key={index}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill={dot.fill}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
          transition={{
            opacity: { duration: 0.5, delay: 0.8 + index * 0.08 },
            scale: { duration: 0.5, delay: 0.8 + index * 0.08 },
            y: { duration: dot.dur, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      ))}

      {sparkles.map((sparkle) => (
        <Sparkle key={`${sparkle.x}-${sparkle.y}`} {...sparkle} />
      ))}
    </svg>
  );
}
