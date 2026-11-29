import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { clinics, focusAreas } from "./clinics";
import robots from "./robots";
import { services } from "./services";
import sitemap from "./sitemap";

const llms = readFileSync("public/llms.txt", "utf8");

describe("crawler files", () => {
  it("robots allows the site, hides the form stub and points at the sitemap", () => {
    const r = robots();
    expect(r.rules).toMatchObject({ allow: "/", disallow: "/__forms.html" });
    expect(r.sitemap).toBe("https://corilucas.ca/sitemap.xml");
  });

  it("sitemap lists the canonical home URL with a lastModified date", () => {
    const [entry] = sitemap();
    expect(entry.url).toBe("https://corilucas.ca");
    expect(entry.lastModified).toBeDefined();
  });
});

describe("llms.txt", () => {
  it("follows the llms.txt shape: an H1, then a blockquote summary", () => {
    const [h1, , summary] = llms.split("\n");
    expect(h1).toMatch(/^# \S/);
    expect(summary).toMatch(/^> \S/);
  });

  it("lists every service from services.ts", () => {
    for (const { name } of services) {
      expect(llms.toLowerCase(), `llms.txt is missing "${name}"`).toContain(name.toLowerCase());
    }
  });

  it("lists every focus area from clinics.ts", () => {
    const text = llms.toLowerCase().replace(/&/g, "and");
    for (const area of focusAreas) {
      const want = area.toLowerCase().replace(/&/g, "and");
      expect(text, `llms.txt is missing focus area "${area}"`).toContain(want);
    }
  });

  it("lists every clinic with its name, street, city, phone and booking link", () => {
    for (const c of clinics) {
      for (const value of [c.name, c.street, c.city, c.phone, c.href]) {
        expect(llms, `llms.txt is missing "${value}" for ${c.name}`).toContain(value);
      }
    }
  });

  it("states Cori's credentials as the page does", () => {
    expect(llms).toContain("2200-hour");
    expect(llms).toContain("College of Acupuncture and Traditional Chinese Medicine");
    expect(llms).toContain("Registered Acupuncturist");
  });

  it("links to the FAQ anchor that the page renders", () => {
    expect(llms).toContain("https://corilucas.ca/#faq");
  });

  it("uses the full association name and only https links on the canonical host", () => {
    expect(llms).toContain("Acupuncture & Traditional Chinese Medicine Association of Nova Scotia");
    const urls = [...llms.matchAll(/\]\((\S+?)\)/g)].map((m) => m[1]);
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) expect(url).toMatch(/^https:\/\//);
    for (const url of urls.filter((u) => u.includes("corilucas"))) {
      expect(url).toMatch(/^https:\/\/corilucas\.ca\//);
    }
  });
});
