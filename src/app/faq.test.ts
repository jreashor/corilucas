import { describe, expect, it } from "vitest";
import { faqGroups } from "./faq";

const items = faqGroups.flatMap((g) => g.items);

describe("faqGroups", () => {
  it("has no empty questions or answers", () => {
    for (const { question, answer } of items) {
      expect(question.trim()).not.toBe("");
      expect(answer.trim()).not.toBe("");
    }
  });

  it("has unique questions and group ids (they are React keys and anchors)", () => {
    expect(new Set(items.map((i) => i.question)).size).toBe(items.length);
    expect(new Set(faqGroups.map((g) => g.id)).size).toBe(faqGroups.length);
  });

  it("uses the full association name, never a variant", () => {
    const text = JSON.stringify(faqGroups);
    expect(text).not.toMatch(/Acupuncture (and|&amp;) TCM/i);
    expect(text).toContain("Acupuncture & Traditional Chinese Medicine Association of Nova Scotia");
  });

  it("does not claim acupuncture is regulated or promise outcomes", () => {
    const text = JSON.stringify(faqGroups).toLowerCase();
    expect(text).not.toMatch(/\bcures?\b|guarantee/);
    expect(text).not.toContain("professional license");
  });
});
