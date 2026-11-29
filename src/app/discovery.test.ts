import { describe, expect, it } from "vitest";
import robots from "./robots";
import sitemap from "./sitemap";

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
