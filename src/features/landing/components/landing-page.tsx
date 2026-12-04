import { About } from "@/features/landing/components/about";
import { Apply } from "@/features/landing/components/apply";
import { Expect } from "@/features/landing/components/expect";
import { Faq } from "@/features/landing/components/faq";
import { Footer } from "@/features/landing/components/footer";
import { Hero } from "@/features/landing/components/hero";
import { PageMotion } from "@/features/landing/components/motion";
import { Navbar } from "@/features/landing/components/navbar";
import { Offer } from "@/features/landing/components/offer";
import { Team } from "@/features/landing/components/team";

export function LandingPage() {
  return (
    <PageMotion>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Offer />
        <Expect />
        <Team />
        <Faq />
        <Apply />
      </main>
      <Footer />
    </PageMotion>
  );
}
