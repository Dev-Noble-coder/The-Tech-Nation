import { Container } from "@/features/landing/components/container";
import { RevealGroup, RevealItem } from "@/features/landing/components/motion";
import { SectionHeader } from "@/features/landing/components/section-header";
import { pillars } from "@/features/landing/content/event";
import { CursorReveal } from "@/features/landing/components/cursor-reveal";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <section id="about" className="relative isolate pt-12 pb-16 lg:pt-16 lg:pb-24">
      <CursorReveal />
      <Container>
        <SectionHeader
          eyebrow="About us"
          title="A practical starting point for students in tech."
          intro="The Tech Nation is a student-led initiative. We help students explore technology, build real skills and solve problems together, whatever they study."
        />

        <RevealGroup as="ol" className="mt-14 grid gap-3 md:grid-cols-3 lg:mt-20" stagger={0.1}>
          {pillars.map((pillar, index) => {
            const featured = index === 1;
            return (
              <RevealItem
                as="li"
                key={pillar.word}
                className={cn(
                  "flex min-h-72 flex-col justify-between rounded-xl p-7 transition-transform duration-300 hover:-translate-y-1.5 lg:min-h-80 lg:p-8",
                  featured ? "bg-green-900 text-white" : "bg-polar",
                )}
              >
                <span className={cn("type-label", featured ? "text-emerald" : "text-green-700")}>
                  0{index + 1}
                </span>
                <div>
                  <h3 className={cn("type-section", featured && "text-white")}>{pillar.word}.</h3>
                  <p
                    className={cn(
                      "mt-4 max-w-sm type-body",
                      featured ? "text-white/70" : "text-fg-body",
                    )}
                  >
                    {pillar.body}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
