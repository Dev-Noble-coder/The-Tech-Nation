import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandingPage } from "@/features/landing/components/landing-page";

describe("Landing page", () => {
  it("leads with the tagline", () => {
    render(<LandingPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "We discover, learn and build.",
    );
  });

  it("introduces the first programme and its dates", () => {
    render(<LandingPage />);
    expect(screen.getAllByText("Our first programme").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/4–5 February 2027/).length).toBeGreaterThan(0);
  });

  it("says applications open soon while there's no form", () => {
    render(<LandingPage />);
    expect(screen.getByText("Applications open soon")).toBeInTheDocument();
  });
});
