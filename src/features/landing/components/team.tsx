import {
  CameraIcon,
  ClipboardTextIcon,
  CompassIcon,
  CpuIcon,
  HandshakeIcon,
  type Icon,
  MegaphoneIcon,
  PaintBrushIcon,
} from "@phosphor-icons/react";
import { Container } from "@/features/landing/components/container";
import { RevealGroup, RevealItem } from "@/features/landing/components/motion";
import { SectionHeader } from "@/features/landing/components/section-header";
import { type TeamIcon, team } from "@/features/landing/content/event";
import { CursorReveal } from "@/features/landing/components/cursor-reveal";
import { cn } from "@/lib/utils";

const icons: Record<TeamIcon, Icon> = {
  lead: CompassIcon,
  programme: HandshakeIcon,
  tech: CpuIcon,
  community: MegaphoneIcon,
  design: PaintBrushIcon,
  media: CameraIcon,
  ops: ClipboardTextIcon,
};

/** Portrait tiles cycle through the brand's tones until photos are in. */
const tones = [
  "bg-polar text-green-900",
  "bg-green-900 text-emerald",
  "bg-polar-200 text-green-900",
];

export function Team() {
  return (
    <section id="team" className="relative isolate pb-12 lg:pb-16">
      <CursorReveal />
      <Container>
        <SectionHeader
          eyebrow="Our team"
          title="Run by students, for students."
          intro="A small organising team, backed by speakers, facilitators and mentors from industry."
        />

        <RevealGroup
          as="ul"
          className="mt-14 grid grid-cols-2 gap-x-3 gap-y-8 lg:mt-20 lg:grid-cols-4"
          stagger={0.06}
        >
          {team.map((member, index) => {
            const RoleIcon = icons[member.icon];
            return (
              <RevealItem as="li" key={member.role}>
                <div
                  className={cn(
                    "grid aspect-square place-items-center rounded-xl",
                    tones[index % tones.length],
                  )}
                >
                  <RoleIcon weight="light" className="size-12 sm:size-16" aria-hidden />
                </div>
                <h3 className="mt-4 type-title-sm">{member.role}</h3>
                <p className="mt-1 type-body-sm text-fg-caption">{member.focus}</p>
              </RevealItem>
            );
          })}
          <RevealItem as="li">
            <a
              href="#join"
              className="flex aspect-square flex-col justify-between rounded-xl bg-emerald p-6 text-green-950 transition-colors hover:bg-emerald-hover"
            >
              <span className="type-label">And you</span>
              <span className="type-title">Join our first cohort of 20 students.</span>
            </a>
          </RevealItem>
        </RevealGroup>
      </Container>
    </section>
  );
}
