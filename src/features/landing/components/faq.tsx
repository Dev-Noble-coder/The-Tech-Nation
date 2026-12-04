import { ChatsCircleIcon, PlusIcon } from "@phosphor-icons/react";
import { HoverArrow } from "@/components/hover-arrow";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/features/landing/components/container";
import { Reveal, RevealGroup, RevealItem } from "@/features/landing/components/motion";
import { Eyebrow } from "@/features/landing/components/section-header";
import { Wave } from "@/features/landing/components/wave";
import { faqs, firstEvent } from "@/features/landing/content/event";

/** A tall dark tile: speech bubbles trading a question for an answer. */
function BubblesArt() {
  return (
    <svg viewBox="0 0 240 260" className="h-auto w-full" aria-hidden>
      <rect x="18" y="26" width="150" height="62" rx="20" fill="var(--white, #fff)" opacity="0.1" />
      <path d="M40 88l-8 18 26-18z" fill="var(--white, #fff)" opacity="0.1" />
      <rect x="38" y="46" width="70" height="8" rx="4" fill="var(--white, #fff)" opacity="0.5" />
      <rect x="38" y="62" width="104" height="8" rx="4" fill="var(--white, #fff)" opacity="0.25" />

      <rect x="70" y="122" width="152" height="74" rx="20" fill="var(--emerald)" />
      <path d="M200 196l10 18-30-18z" fill="var(--emerald)" />
      <rect x="90" y="142" width="96" height="8" rx="4" fill="var(--green-950)" opacity="0.6" />
      <rect x="90" y="158" width="112" height="8" rx="4" fill="var(--green-950)" opacity="0.3" />
      <rect x="90" y="174" width="58" height="8" rx="4" fill="var(--green-950)" opacity="0.3" />

      <circle cx="200" cy="40" r="7" fill="var(--gold)" />
      <circle cx="28" cy="190" r="5" fill="var(--berry)" />
      <path
        d="M30 238c40-18 70 12 110-4s60-14 84 4"
        fill="none"
        stroke="var(--white, #fff)"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeDasharray="4 7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** The illustrated tiles beside the questions. */
function Tiles() {
  return (
    <RevealGroup className="grid grid-cols-2 gap-3 sm:gap-4">
      <div className="grid gap-3 sm:gap-4">
        <RevealItem className="flex flex-col justify-between rounded-xl bg-white p-5 ring-1 ring-line sm:p-6">
          <p className="type-label text-fg-caption">Places</p>
          <p className="mt-8 type-stat text-green-950">{firstEvent.places}</p>
          <p className="mt-1 type-body-sm text-fg-body">Selected students, four small teams.</p>
        </RevealItem>
        <RevealItem className="relative overflow-hidden rounded-xl bg-emerald p-5 text-green-950 sm:p-6">
          <ChatsCircleIcon aria-hidden weight="duotone" className="size-8" />
          <p className="mt-8 type-title-sm">Still curious?</p>
          <a
            href="#join"
            className="group mt-2 inline-flex items-center gap-1.5 type-body-sm underline-offset-4 hover:underline"
          >
            Join the programme
            <HoverArrow className="size-4" />
          </a>
        </RevealItem>
      </div>
      <RevealItem className="flex flex-col justify-between overflow-hidden rounded-xl bg-green-900 p-5 text-white sm:p-6">
        <p className="type-label text-white/50">No silly questions</p>
        <BubblesArt />
        <p className="type-body-sm text-white/70">Ask anything, before or during the event.</p>
      </RevealItem>
    </RevealGroup>
  );
}

export function Faq() {
  return (
    <section id="faq" className="relative">
      <Wave className="text-polar" />
      <div className="bg-polar py-14 lg:py-20">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-5 type-section">Questions, answered.</h2>
            <p className="mx-auto mt-5 max-w-md type-body text-fg-body">
              The things people ask us most. Anything else, bring it along.
            </p>
          </Reveal>

          <div className="mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
            <Reveal delay={0.1}>
              <Accordion
                type="single"
                collapsible
                defaultValue={faqs[0]?.question}
                className="gap-3"
              >
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.question}
                    value={faq.question}
                    className="rounded-lg border-0 bg-white/60 px-4 ring-1 ring-transparent transition-[background-color,box-shadow] not-last:border-b-0 hover:bg-white has-focus-visible:ring-2 has-focus-visible:ring-green-700 data-[state=open]:bg-white data-[state=open]:shadow-[0_16px_40px_-24px_rgb(6_35_29/0.45)] data-[state=open]:ring-line sm:px-6"
                  >
                    <AccordionTrigger className="items-center gap-3 rounded-none py-5 type-title-sm text-fg-heading hover:no-underline focus-visible:ring-0 focus-visible:outline-none **:data-[slot=accordion-trigger-icon]:hidden sm:gap-4">
                      <span className="w-6 shrink-0 type-mono text-fg-caption transition-colors group-aria-expanded/accordion-trigger:text-green-700">
                        0{index + 1}
                      </span>
                      <span className="flex-1">{faq.question}</span>
                      <span
                        aria-hidden
                        className="grid size-8 shrink-0 place-items-center rounded-full bg-polar text-green-900 transition-[transform,background-color,color] duration-300 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:bg-green-900 group-aria-expanded/accordion-trigger:text-white"
                      >
                        <PlusIcon className="size-4" weight="bold" />
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="max-w-xl pr-2 pb-6 pl-9 type-body text-fg-body sm:pl-10">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>

            <Tiles />
          </div>
        </Container>
      </div>
      <Wave flip className="text-polar" />
    </section>
  );
}
