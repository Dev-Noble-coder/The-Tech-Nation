import { CheckIcon } from "@phosphor-icons/react";
import { Container } from "@/features/landing/components/container";
import { RevealGroup, RevealItem } from "@/features/landing/components/motion";
import { SectionHeader } from "@/features/landing/components/section-header";
import { days, firstEvent } from "@/features/landing/content/event";
import { CursorReveal } from "@/features/landing/components/cursor-reveal";
import { cn } from "@/lib/utils";

export function Expect() {
  return (
    <section id="expect" className="relative isolate py-16 lg:py-24">
      <CursorReveal />
      <Container>
        <SectionHeader
          eyebrow="What to expect"
          title="Two days. One build."
          intro={`Our first programme, a ${firstEvent.name}, runs ${firstEvent.dates} at ${firstEvent.venue}. Day one is for learning; day two is for building.`}
        />

        <RevealGroup as="ol" className="mt-14 grid gap-3 md:grid-cols-2 lg:mt-20" stagger={0.12}>
          {days.map((day, index) => {
            const dark = index === 1;
            return (
              <RevealItem
                as="li"
                key={day.label}
                className={cn(
                  "rounded-xl p-7 lg:p-10",
                  dark ? "bg-green-950 text-white" : "border border-line",
                )}
              >
                <span className={cn("type-label", dark ? "text-emerald" : "text-green-700")}>
                  {day.label}
                </span>
                <h3 className={cn("mt-4 type-section", dark && "text-white")}>{day.title}</h3>
                <ul className="mt-10 flex flex-col">
                  {day.points.map((point) => (
                    <li
                      key={point}
                      className={cn(
                        "flex items-start gap-3 py-4 type-body not-last:border-b",
                        dark ? "border-white/10 text-white/80" : "border-line text-fg-body",
                      )}
                    >
                      <CheckIcon
                        weight="bold"
                        aria-hidden
                        className={cn(
                          "mt-1 size-4 shrink-0",
                          dark ? "text-emerald" : "text-green-700",
                        )}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
