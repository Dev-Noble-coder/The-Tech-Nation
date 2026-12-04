import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ease } from "@/features/landing/lib/motion";
import { cn } from "@/lib/utils";

// "We" then one word at a time: Discover, then Learn, then Build, round and round. Each word rolls
// up into place with a marker stroke in its own accent colour drawn behind it, and the steps
// underneath show where in the cycle you are (and let you pick one). The text stays dark, so the
// accent never costs contrast. Screen readers get the whole line once.

const steps = [
  { word: "Discover", marker: "bg-emerald", dot: "bg-emerald" },
  { word: "Learn", marker: "bg-gold", dot: "bg-gold" },
  { word: "Build", marker: "bg-berry/80", dot: "bg-berry" },
];

const longest = steps.reduce((a, b) => (b.word.length > a.word.length ? b : a)).word;

/** How long each word stays, in ms. */
const HOLD = 2600;

export function RotatingHeadline() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % steps.length), HOLD);
    return () => window.clearTimeout(timer);
  }, [active]);

  const step = steps[active]!;
  // The progress pill in the corner only shows while the headline it follows is on screen.
  const headline = useRef<HTMLHeadingElement>(null);
  const inView = useInView(headline);

  return (
    <>
      <h1
        ref={headline}
        className="mt-2 flex flex-wrap items-baseline gap-x-[0.24em] type-display text-green-950"
      >
        <span className="sr-only">We discover, learn and build.</span>
        <span aria-hidden className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease, delay: 0.15 }}
          >
            We
          </motion.span>
        </span>
        {/* Sized by the longest word, so "We" never shifts as the words change. */}
        <span aria-hidden className="relative inline-grid overflow-hidden px-[0.06em] pb-[0.08em]">
          <span className="invisible whitespace-nowrap">{longest}.</span>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={step.word}
              className="absolute top-0 left-[0.06em] inline-block whitespace-nowrap"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              exit={{ y: "-105%" }}
              transition={{ duration: 0.7, ease }}
            >
              <motion.span
                className={cn(
                  "absolute inset-x-[-0.04em] bottom-[0.06em] -z-10 h-[0.3em] origin-left -skew-x-6 rounded-[0.08em]",
                  step.marker,
                )}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease, delay: 0.35 }}
              />
              {step.word}.
            </motion.span>
          </AnimatePresence>
        </span>
      </h1>

      {createPortal(
        <AnimatePresence>
          {inView && (
            <motion.div
              className="fixed bottom-5 left-5 z-40 flex items-center gap-3 rounded-full bg-green-950/90 py-2 pr-4 pl-2 text-white shadow-[0_12px_32px_-12px_rgb(6_35_29/0.6)] ring-1 ring-white/10 backdrop-blur-md sm:bottom-6 sm:left-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5, ease }}
            >
              <div className="flex items-center">
                {steps.map((item, index) => {
                  const current = index === active;
                  return (
                    <button
                      key={item.word}
                      type="button"
                      aria-pressed={current}
                      aria-label={item.word}
                      onClick={() => setActive(index)}
                      className="group/step grid h-6 place-items-center px-1"
                    >
                      <span className="relative block h-1 w-6 overflow-hidden rounded-full bg-white/15 transition-colors group-hover/step:bg-white/30">
                        {current && (
                          <motion.span
                            key={active}
                            className={cn("absolute inset-0 origin-left rounded-full", item.dot)}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: HOLD / 1000, ease: "linear" }}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
              <span aria-hidden className="h-3 w-px bg-white/15" />
              <span aria-hidden className="relative h-4 w-16 overflow-hidden type-label">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={step.word}
                    className="absolute inset-0 flex items-center"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    {step.word}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
