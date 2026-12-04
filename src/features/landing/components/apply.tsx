import { useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { HoverArrow } from "@/components/hover-arrow";
import { Button } from "@/components/ui/button";
import { Container } from "@/features/landing/components/container";
import { Reveal } from "@/features/landing/components/motion";
import { applicationUrl, firstEvent } from "@/features/landing/content/event";
import { burstFrom, celebrate } from "@/features/landing/lib/confetti";
import { festive } from "@/lib/season";

const bulbColors = ["var(--berry)", "var(--gold)", "var(--emerald)", "var(--polar)"];

/** A string of lights draped along the card's top edge, blinking out of step. */
function Lights() {
  const bulbs = Array.from({ length: 14 }, (_, index) => {
    const x = 40 + index * 70;
    // The bulbs hang from the dips and rises of the wire.
    const y = 22 + Math.sin((index / 13) * Math.PI * 3) * 10;
    return { x, y, color: bulbColors[index % bulbColors.length]! };
  });

  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 60"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-6 top-0 h-12 w-[calc(100%-3rem)] sm:inset-x-10 sm:w-[calc(100%-5rem)]"
    >
      <path
        d={`M0 8 ${bulbs.map((bulb) => `L${bulb.x} ${bulb.y - 8}`).join(" ")} L1000 8`}
        fill="none"
        stroke="rgb(255 255 255 / 0.25)"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      {bulbs.map((bulb, index) => (
        <ellipse
          key={index}
          cx={bulb.x}
          cy={bulb.y}
          rx="5"
          ry="8"
          fill={bulb.color}
          className="motion-safe:animate-[twinkle_1.8s_ease-in-out_infinite]"
          style={{ animationDelay: `${(index % 4) * 0.45}s` }}
        />
      ))}
    </svg>
  );
}

export function Apply() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  // The first time the card is properly in view during the season, a little celebration.
  useEffect(() => {
    if (festive && inView) celebrate();
  }, [inView]);

  return (
    <section id="join" className="pt-8">
      <Container>
        <div ref={ref}>
          <Reveal className="relative overflow-hidden rounded-xl bg-green-900 p-8 pt-14 text-white sm:rounded-2xl sm:p-12 sm:pt-16 lg:p-16 lg:pt-20">
            {festive && <Lights />}
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <h2 className="type-section text-white">
                  Ready to start?
                  <br />
                  <span className="text-emerald">Join our first cohort.</span>
                </h2>
                <p className="mt-6 max-w-lg type-lead text-white/70">
                  {firstEvent.places} places for students from any department. No experience needed,
                  just curiosity and the will to build something real.
                </p>
              </div>

              {applicationUrl ? (
                <Button asChild variant="accent" size="lg">
                  <a
                    href={applicationUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(event) => festive && burstFrom(event.currentTarget)}
                  >
                    Apply now
                    <HoverArrow />
                  </a>
                </Button>
              ) : (
                <p className="inline-flex h-12 w-fit items-center gap-2.5 rounded-full border border-white/20 px-5 type-button">
                  <span aria-hidden className="relative flex size-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-emerald opacity-60 motion-reduce:hidden" />
                    <span className="relative size-2 rounded-full bg-emerald" />
                  </span>
                  Applications open soon
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
