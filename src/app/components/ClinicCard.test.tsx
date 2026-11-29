import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ClinicCard, { type Clinic } from "./ClinicCard";

const clinic: Clinic = {
  name: "Example Clinic",
  street: "1 Main St",
  city: "Halifax",
  province: "NS",
  phone: "902-555-0123",
  details: "Tuesdays",
  href: "https://example.janeapp.com/",
};

describe("ClinicCard", () => {
  it("links Book Now to the clinic booking page, safely, in a new tab", () => {
    render(<ClinicCard clinic={clinic} />);
    const link = screen.getByRole("link", { name: /Book an appointment/ });
    expect(link.getAttribute("href")).toBe(clinic.href);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("builds a +1 tel: link from the displayed phone number", () => {
    render(<ClinicCard clinic={clinic} />);
    expect(screen.getByRole("link", { name: /Call Example Clinic/ }).getAttribute("href")).toBe(
      "tel:+19025550123",
    );
  });
});
