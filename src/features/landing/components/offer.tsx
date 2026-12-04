import {
  BrowserIcon,
  DatabaseIcon,
  type Icon,
  PenNibIcon,
  TerminalWindowIcon,
} from "@phosphor-icons/react";
import { Container } from "@/features/landing/components/container";
import { RevealGroup, RevealItem } from "@/features/landing/components/motion";
import { SectionHeader } from "@/features/landing/components/section-header";
import { Wave } from "@/features/landing/components/wave";
import { type OfferingIcon, offerings } from "@/features/landing/content/event";

const icons: Record<OfferingIcon, Icon> = {
  frontend: BrowserIcon,
  backend: DatabaseIcon,
  design: PenNibIcon,
  ai: TerminalWindowIcon,
};

export function Offer() {
  return (
    <section id="offer" className="relative">
      <Wave className="text-green-900" />
      <div className="relative overflow-hidden bg-green-900 pt-10 pb-16 lg:pt-14 lg:pb-24">
        {/* A large, soft ring in the corner, echoing the hero's shapes. */}
        <svg
          aria-hidden
          viewBox="0 0 200 200"
          className="pointer-events-none absolute -top-24 -right-24 w-96 text-green-800"
        >
          <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="28" />
        </svg>

        <Container className="relative">
          <SectionHeader
            tone="dark"
            eyebrow="What we offer"
            title="Learn the whole stack, by doing."
            intro="Practical sessions led by people who build software for a living, so you leave with a feel for how real products come together."
          />

          <RevealGroup
            as="ul"
            className="mt-14 grid gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
            stagger={0.08}
          >
            {offerings.map((offering) => {
              const OfferingIcon = icons[offering.icon];
              return (
                <RevealItem
                  as="li"
                  key={offering.name}
                  className="group flex flex-col rounded-xl bg-white/[0.06] p-7 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.1]"
                >
                  <span className="grid size-12 place-items-center rounded-lg bg-emerald text-green-950 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6">
                    <OfferingIcon className="size-6" />
                  </span>
                  <h3 className="mt-12 type-title text-white">{offering.name}</h3>
                  <p className="mt-3 type-body text-white/65">{offering.body}</p>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </Container>
      </div>
      <Wave flip className="text-green-900" />
    </section>
  );
}
