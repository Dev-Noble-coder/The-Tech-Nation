import { ListIcon } from "@phosphor-icons/react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useRef, useState } from "react";
import { HoverArrow } from "@/components/hover-arrow";
import { Button } from "@/components/ui/button";
import { Logo } from "@/features/landing/components/logo";
import { MobileMenu } from "@/features/landing/components/mobile-menu";
import { cn } from "@/lib/utils";

const links = [
  { label: "About", href: "#about" },
  { label: "What we offer", href: "#offer" },
  { label: "What to expect", href: "#expect" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

/** How far the page scrolls (px) while the bar shrinks from full width to compact. */
const SHRINK_DISTANCE = 240;

/**
 * A floating white pill. As the page scrolls it narrows, gets a little shorter, moves up and
 * gains a shadow, tied to the scroll position through a spring so it eases both ways.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const progress = useSpring(useTransform(scrollY, [0, SHRINK_DISTANCE], [0, 1], { clamp: true }), {
    stiffness: 260,
    damping: 34,
    mass: 0.6,
  });
  const maxWidth = useTransform(progress, [0, 1], [1120, 880]);
  const height = useTransform(progress, [0, 1], [68, 56]);
  const top = useTransform(progress, [0, 1], [20, 10]);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  return (
    <motion.header
      style={reduce ? undefined : { paddingTop: top }}
      className="fixed inset-x-0 top-0 z-40 px-3 pt-4 sm:px-6"
    >
      <motion.div
        style={reduce ? undefined : { maxWidth }}
        className={cn(
          "mx-auto max-w-280 overflow-hidden rounded-2xl border bg-white/90 backdrop-blur-xl transition-[box-shadow,border-color] duration-300",
          scrolled
            ? "border-line shadow-[0_10px_30px_-10px_rgb(6_35_29/0.25)]"
            : "border-white/60 shadow-[0_2px_12px_-6px_rgb(6_35_29/0.12)]",
        )}
      >
        <motion.div
          style={reduce ? undefined : { height }}
          className="flex h-16 items-center justify-between gap-6 pr-2 pl-5"
        >
          <a href="#top" className="rounded-md text-fg-heading" onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 type-button text-fg-body transition-colors hover:bg-surface hover:text-fg-heading"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Button asChild className="hidden sm:inline-flex">
              <a href="#join">
                Join
                <HoverArrow />
              </a>
            </Button>
            <Button
              ref={toggle}
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(true)}
            >
              <ListIcon className="size-5" />
            </Button>
          </div>
        </motion.div>
      </motion.div>

      <MobileMenu open={open} onClose={close} links={links} toggleRef={toggle} />
    </motion.header>
  );
}
