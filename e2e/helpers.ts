import type { Page } from "@playwright/test";

export type Node = Record<string, unknown> & { "@type": string | string[]; "@id"?: string };

export async function jsonLdGraph(page: Page): Promise<Node[]> {
  const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
  return (JSON.parse(raw ?? "{}") as { "@graph": Node[] })["@graph"];
}

export const hasType = (n: Node, t: string) => [n["@type"]].flat().includes(t);
