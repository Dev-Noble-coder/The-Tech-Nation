import { type FormEvent, useState } from "react";
import { HoverArrow } from "@/components/hover-arrow";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/features/landing/components/motion";
import { NewsletterArt } from "@/features/landing/components/newsletter-art";
import { Eyebrow } from "@/features/landing/components/section-header";
import { newsletterUrl } from "@/features/landing/content/event";
import { cn } from "@/lib/utils";

type Status = { tone: "info" | "success" | "error"; text: string } | null;

/** The sign-up card that sits across the top edge of the footer. */
export function Newsletter({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newsletterUrl) {
      // Nothing to send to yet: say so, and keep what they typed.
      setStatus({ tone: "info", text: "Sign-ups open soon. Check back in a few days." });
      return;
    }
    setSending(true);
    try {
      const response = await fetch(newsletterUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setEmail("");
      setStatus({ tone: "success", text: "You’re in. We’ll be in touch." });
    } catch {
      setStatus({ tone: "error", text: "That didn’t go through. Please try again." });
    } finally {
      setSending(false);
    }
  }

  return (
    <Reveal
      className={cn(
        "grid overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-40px_rgb(6_35_29/0.5)] ring-1 ring-line lg:grid-cols-[1.15fr_1fr]",
        className,
      )}
    >
      <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
        <Eyebrow>Newsletter</Eyebrow>
        <h2 className="mt-5 type-section">Stay in the loop.</h2>
        <p className="mt-4 max-w-md type-lead text-fg-body">
          News on programmes, speakers and ways to get involved. Straight to your inbox, no spam.
        </p>

        <form onSubmit={(event) => void handleSubmit(event)} className="mt-8 flex flex-col gap-2">
          <div className="flex flex-col gap-2 rounded-xl bg-surface p-1.5 ring-1 ring-line transition-shadow focus-within:ring-2 focus-within:ring-green-700 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11 min-w-0 flex-1 bg-transparent px-4 type-body text-fg-heading outline-none placeholder:text-fg-caption"
            />
            <Button type="submit" size="lg" disabled={sending} className="h-11 rounded-lg">
              Subscribe
              <HoverArrow />
            </Button>
          </div>
          <output
            htmlFor="newsletter-email"
            className={cn(
              "block min-h-5 px-4 type-body-sm",
              status?.tone === "error" ? "text-destructive" : "text-green-700",
            )}
          >
            {status?.text}
          </output>
        </form>
      </div>

      <div className="relative flex items-center justify-center bg-polar px-6 py-8 sm:px-10">
        <NewsletterArt className="h-auto w-full max-w-md" />
      </div>
    </Reveal>
  );
}
