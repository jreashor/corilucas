import { describe, expect, it, vi } from "vitest";

// next/font only works inside the Next.js build; stub it so layout.tsx can be imported.
vi.mock("next/font/google", () => ({ Geist: () => ({ variable: "--font-geist-sans" }) }));

const { metadata } = await import("./layout");

describe("layout metadata", () => {
  it("keeps the Google Search Console verification tag (removing it unverifies the property)", () => {
    expect(metadata.verification?.google).toBe("HVOv-1DYAJ4koULPc2D30b0vhLb0ZEKY7TNqkmnPg3g");
  });

  it("is anchored to the canonical host and home URL", () => {
    expect(String(metadata.metadataBase)).toBe("https://corilucas.ca/");
    expect(metadata.alternates?.canonical).toBe("/");
  });

  it("has a title and description of search-friendly length", () => {
    expect(String(metadata.title).length).toBeLessThanOrEqual(65);
    const description = String(metadata.description);
    expect(description.length).toBeGreaterThan(70);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it("has Open Graph and Twitter share data with an image", () => {
    expect(metadata.openGraph).toMatchObject({ type: "website", url: "/" });
    expect(metadata.openGraph?.images).toBeTruthy();
    expect(metadata.twitter?.images).toBeTruthy();
  });
});
