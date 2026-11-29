import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { services } from "../services";
import ServicesSection from "./ServicesSection";

describe("ServicesSection", () => {
  it("renders every service with its description under a labelled heading", () => {
    const { container } = render(<ServicesSection services={services} />);
    expect(container.querySelector("section#services")?.getAttribute("aria-labelledby")).toBe(
      "services-heading",
    );
    for (const s of services) {
      expect(screen.getByRole("heading", { name: s.name })).toBeTruthy();
      expect(screen.getByText(s.description)).toBeTruthy();
    }
  });

  it("has unique, non-empty entries", () => {
    expect(new Set(services.map((s) => s.name)).size).toBe(services.length);
    for (const s of services) expect(s.description.trim()).not.toBe("");
  });
});
