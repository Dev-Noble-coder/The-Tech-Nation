import confetti from "canvas-confetti";

/** Brand greens with the festive red and gold. */
const colors = ["#08d6a0", "#0c4137", "#e6fbf6", "#e5484d", "#f5b83d"];

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** A short burst from a point on screen, e.g. the button that was clicked. */
export function burstFrom(element: Element) {
  if (reducedMotion()) return;
  const rect = element.getBoundingClientRect();
  void confetti({
    particleCount: 70,
    spread: 70,
    startVelocity: 32,
    ticks: 160,
    scalar: 0.9,
    colors,
    origin: {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    },
    disableForReducedMotion: true,
  });
}

/** Two cannons from the bottom corners, for a bigger moment. */
export function celebrate() {
  if (reducedMotion()) return;
  for (const side of [0, 1]) {
    void confetti({
      particleCount: 60,
      angle: side === 0 ? 60 : 120,
      spread: 60,
      startVelocity: 55,
      ticks: 200,
      colors,
      origin: { x: side, y: 0.9 },
      disableForReducedMotion: true,
    });
  }
}
