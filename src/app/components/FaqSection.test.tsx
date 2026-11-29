import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { faqGroups } from "../faq";
import FaqSection from "./FaqSection";

describe("FaqSection", () => {
  it("renders every question and answer from the data", () => {
    const { container } = render(<FaqSection groups={faqGroups} />);
    for (const item of faqGroups.flatMap((g) => g.items)) {
      expect(screen.getByText(item.question)).toBeTruthy();
      expect(screen.getByText(item.answer)).toBeTruthy();
    }
    expect(container.querySelectorAll("details")).toHaveLength(
      faqGroups.flatMap((g) => g.items).length,
    );
  });

  it("puts all accordions in one exclusive group", () => {
    const { container } = render(<FaqSection groups={faqGroups} />);
    const names = new Set(
      [...container.querySelectorAll("details")].map((d) => d.getAttribute("name")),
    );
    expect(names).toEqual(new Set(["faq"]));
  });

  it("is a labelled landmark reachable at #faq", () => {
    const { container } = render(<FaqSection groups={faqGroups} />);
    const section = container.querySelector("section#faq");
    expect(section?.getAttribute("aria-labelledby")).toBe("faq-heading");
    expect(screen.getByRole("heading", { level: 2 }).id).toBe("faq-heading");
  });
});
