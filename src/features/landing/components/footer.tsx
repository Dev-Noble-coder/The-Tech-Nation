import { HoverArrow } from "@/components/hover-arrow";
import { Container } from "@/features/landing/components/container";
import { Logo } from "@/features/landing/components/logo";
import { Reveal } from "@/features/landing/components/motion";
import { Newsletter } from "@/features/landing/components/newsletter";
import { Wave } from "@/features/landing/components/wave";
import { firstEvent } from "@/features/landing/content/event";

/** Read once when the page loads. */
const year = new Date().getFullYear();

const explore = [
  { label: "About us", href: "#about" },
  { label: "What we offer", href: "#offer" },
  { label: "What to expect", href: "#expect" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

/** The giant wordmark along the bottom, cut off by the footer's edge. */
function Wordmark() {
  return (
    <Reveal y={60} className="mt-16 select-none lg:mt-24">
      <svg viewBox="0 0 1000 172" className="block h-auto w-full" aria-hidden>
        <text
          x="0"
          y="214"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          className="fill-polar font-heading font-semibold"
          fontSize="250"
          letterSpacing="-10"
        >
          technation
        </text>
      </svg>
    </Reveal>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-24 lg:mt-36">
      {/* The newsletter card sits across the footer's curved top edge. */}
      <Container className="relative z-10">
        <Newsletter className="-mb-40 lg:-mb-36" />
      </Container>

      <Wave className="text-green-950" />
      <div className="overflow-hidden bg-green-950 text-white">
        <Container className="pt-40 lg:pt-44">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-6 max-w-sm type-body text-white/65">
                A student-led initiative helping students discover technology, learn by doing and
                build solutions to real problems.
              </p>
            </div>

            <nav aria-label="Footer">
              <p className="type-label text-white/45">Explore</p>
              <ul className="mt-5 flex flex-col gap-2.5">
                {explore.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="type-body-sm text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="type-label text-white/45">{firstEvent.label}</p>
              <p className="mt-5 type-body-sm text-white/75">
                {firstEvent.name}
                <br />
                {firstEvent.dates} · {firstEvent.venue}
              </p>
              <a
                href="#join"
                className="group mt-8 inline-flex items-center gap-3 type-title text-white"
              >
                Take part
                <span className="grid size-8 place-items-center rounded-full bg-emerald text-green-950">
                  <HoverArrow className="size-4" />
                </span>
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 type-body-sm text-white/45 sm:flex-row sm:justify-between">
            <p>© {year} The Tech Nation</p>
            <p>Discover. Learn. Build.</p>
          </div>
        </Container>
        <div className="px-2 sm:px-3">
          <Wordmark />
        </div>
      </div>
    </footer>
  );
}
