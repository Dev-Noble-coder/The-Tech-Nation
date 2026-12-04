import { CaretRightIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type RefObject, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { HoverArrow } from "@/components/hover-arrow";
import { Button } from "@/components/ui/button";
import { Logo } from "@/features/landing/components/logo";
import { firstEvent } from "@/features/landing/content/event";
import { ease } from "@/features/landing/lib/motion";

type Link = { label: string; href: string };

/**
 * A full-screen dark sheet that drops down like a curtain (clip-path, top to bottom), then
 * staggers its rows in. Escape or any link closes it, the page behind can't scroll while it's
 * open, and focus moves in on open and back to the toggle on close.
 */
export function MobileMenu({
  open,
  onClose,
  links,
  toggleRef,
}: {
  open: boolean;
  onClose: () => void;
  links: Link[];
  toggleRef: RefObject<HTMLButtonElement | null>;
}) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    // Grown past the phone layout: the full nav is back, so the sheet goes.
    const wide = window.matchMedia("(min-width: 48rem)");
    const onWide = () => wide.matches && onClose();

    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      wide.removeEventListener("change", onWide);
    };
  }, [open, onClose]);

  /** Rows rise in one after another once the curtain is mostly down. */
  const row = (index: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease, delay: 0.18 + index * 0.05 },
          },
          exit: { opacity: 0, y: 8, transition: { duration: 0.15 } },
        };

  return createPortal(
    // Focus goes back to the toggle once the sheet has fully left (the page is inert until then).
    <AnimatePresence onExitComplete={() => toggleRef.current?.focus({ preventScroll: true })}>
      {open && (
        <motion.dialog
          ref={(node) => {
            // A real modal: the page behind goes inert and focus stays inside.
            if (node && !node.open) node.showModal();
          }}
          id="mobile-nav"
          aria-label="Menu"
          onCancel={(event) => {
            // Let Escape run the closing animation instead of snapping shut.
            event.preventDefault();
            onClose();
          }}
          className="fixed inset-0 z-50 m-0 flex size-full max-h-none max-w-none flex-col overflow-y-auto border-0 bg-green-950 px-6 pt-5 pb-8 text-white backdrop:bg-transparent md:hidden"
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease }}
        >
          {/* A soft glow in the corner so the sheet isn't flat. */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 -right-32 size-80 rounded-full bg-emerald/20 blur-3xl"
          />

          <motion.div className="relative flex items-center justify-between" {...row(0)}>
            <a href="#top" onClick={onClose} className="rounded-md">
              <Logo />
            </a>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="grid size-11 place-items-center rounded-full bg-white/8 text-white transition-[transform,background-color] duration-300 hover:rotate-90 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
            >
              <XIcon className="size-5" />
            </button>
          </motion.div>

          <nav aria-label="Mobile" className="relative my-auto py-10">
            <ul className="flex flex-col">
              {links.map((link, index) => (
                <motion.li key={link.href} className="border-b border-white/10" {...row(index + 1)}>
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-center gap-4 py-4 text-white/85 transition-colors hover:text-white focus-visible:text-emerald focus-visible:outline-none"
                  >
                    <span className="w-6 type-mono text-white/35 transition-colors group-hover:text-emerald">
                      0{index + 1}
                    </span>
                    <span className="flex-1 type-title">{link.label}</span>
                    <CaretRightIcon className="size-5 text-white/40 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-emerald" />
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.div className="relative" {...row(links.length + 1)}>
            <a
              href="#join"
              onClick={onClose}
              className="group block rounded-xl bg-white/6 p-5 ring-1 ring-white/10 transition-colors hover:bg-white/10"
            >
              <span className="flex items-center justify-between">
                <span className="type-label text-emerald">{firstEvent.label}</span>
                <HoverArrow className="size-4 text-white/60" />
              </span>
              <span className="mt-2 block type-title-sm">{firstEvent.name}</span>
              <span className="mt-1 block type-body-sm text-white/55">
                {firstEvent.dates} · {firstEvent.venue}
              </span>
            </a>
            <Button asChild variant="accent" size="lg" className="mt-3 w-full">
              <a href="#join" onClick={onClose}>
                Join The Tech Nation
                <HoverArrow />
              </a>
            </Button>
            <p className="mt-6 text-center type-label text-white/35">Discover. Learn. Build.</p>
          </motion.div>
        </motion.dialog>
      )}
    </AnimatePresence>,
    document.body,
  );
}
