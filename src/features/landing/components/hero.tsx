import { ArrowDownIcon } from "@phosphor-icons/react";
import type { MouseEvent } from "react";
import { HoverArrow } from "@/components/hover-arrow";
import { Button } from "@/components/ui/button";
import { Container } from "@/features/landing/components/container";
import { HeroArt } from "@/features/landing/components/hero-art";
import { Reveal } from "@/features/landing/components/motion";
import { RotatingHeadline } from "@/features/landing/components/rotating-headline";
import { Snowfall } from "@/features/landing/components/snowfall";
import { Wave } from "@/features/landing/components/wave";
import { firstEvent } from "@/features/landing/content/event";
import { burstFrom } from "@/features/landing/lib/confetti";
import { CursorReveal } from "@/features/landing/components/cursor-reveal";
import { festive } from "@/lib/season";

export function Hero() {
  function handleJoin(event: MouseEvent<HTMLAnchorElement>) {
    if (festive) burstFrom(event.currentTarget);
  }

  return (
    <section id="top" className="relative isolate overflow-hidden bg-polar">
      {/* On wide screens a white swell pours in from the top-right corner behind the art. */}
      <svg
        aria-hidden
        viewBox="0 0 800 900"
        preserveAspectRatio="none"
        className="absolute top-0 right-0 -z-10 hidden h-[94%] w-[57%] text-white lg:block"
      >
        <path
          fill="currentColor"
          d="M330 0C304 92 254 148 206 220 156 296 132 404 144 512c12 108 86 196 196 234 110 38 206 6 284-50 76-56 116-90 176-102V0Z"
        />
      </svg>
      {/* Above the white swell (-z-10), below the content. */}
      <CursorReveal className="-z-[5]" />
      {festive && <Snowfall className="-z-10" />}

      <Container className="grid items-center gap-12 pt-32 pb-6 sm:pt-40 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.2fr_1fr] lg:gap-8 lg:pt-36">
        <div>
          <RotatingHeadline />

          <Reveal delay={0.55} y={16}>
            <p className="mt-6 max-w-lg type-lead text-fg-body">
              A student-led community introducing students to technology through hands-on learning,
              collaboration across disciplines, and building solutions to real problems.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href="#join" onClick={handleJoin}>
                  Join our first programme
                  <HoverArrow />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-green-900/15 bg-white/60 sm:w-auto"
              >
                <a href="#about">
                  Learn more
                  <ArrowDownIcon data-icon="inline-end" />
                </a>
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <HeroArt className="h-auto w-full" />

          <Reveal
            delay={1.1}
            y={20}
            className="relative mt-4 sm:absolute sm:-bottom-8 sm:-left-6 sm:mt-0 sm:w-72"
          >
            <a
              href="#expect"
              className="group block rounded-lg bg-white p-4 shadow-[0_18px_40px_-16px_rgb(6_35_29/0.35)] transition-transform duration-300 hover:-translate-y-1 sm:p-5"
            >
              <span className="flex items-center justify-between">
                <span className="type-label text-green-700">{firstEvent.label}</span>
                <HoverArrow className="size-4 text-green-900" />
              </span>
              <span className="mt-3 block type-title-sm text-fg-heading">{firstEvent.name}</span>
              <span className="mt-1 block type-body-sm text-fg-caption">
                {firstEvent.dates} · {firstEvent.venue}
              </span>
            </a>
          </Reveal>
        </div>
      </Container>

      <Wave className="mt-10 text-white" />
    </section>
  );
}
