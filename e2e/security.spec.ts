import { expect, test } from "@playwright/test";

test.describe("security headers", () => {
  test("home page sends the hardening headers", async ({ request }) => {
    const res = await request.get("/");
    const h = res.headers();
    expect(h["x-powered-by"]).toBeUndefined();
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["x-frame-options"]).toBe("DENY");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["permissions-policy"]).toContain("camera=()");

    const csp = h["content-security-policy"];
    for (const d of [
      "default-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ]) {
      expect(csp, d).toContain(d);
    }
    expect(csp).not.toContain("unsafe-eval");
  });

  test("the CSP does not break the page (no violations, form still submits)", async ({ page }) => {
    const violations: string[] = [];
    page.on(
      "console",
      (m) => /Content Security Policy|Refused to/i.test(m.text()) && violations.push(m.text()),
    );
    await page.route("**/__forms.html", (r) => r.fulfill({ status: 200, body: "ok" }));
    await page.goto("/");
    await page.getByLabel("Name").fill("A");
    await page.getByLabel("Email").fill("a@example.com");
    await page.getByLabel("Message").fill("b");
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByRole("status")).toBeVisible();
    expect(violations).toEqual([]);
  });

  test("loads no third-party origins", async ({ page }) => {
    const external = new Set<string>();
    page.on("request", (r) => {
      const u = new URL(r.url());
      if (u.hostname !== "localhost" && !r.url().startsWith("data:")) external.add(u.origin);
    });
    await page.goto("/");
    await page.waitForLoadState("load");
    expect([...external]).toEqual([]);
  });
});

test.describe("discovery files", () => {
  test("robots.txt, sitemap.xml and llms.txt are served", async ({ request }) => {
    expect(await (await request.get("/robots.txt")).text()).toContain(
      "Sitemap: https://corilucas.ca/sitemap.xml",
    );
    expect(await (await request.get("/sitemap.xml")).text()).toContain(
      "<loc>https://corilucas.ca</loc>",
    );
    expect((await request.get("/llms.txt")).ok()).toBe(true);
  });

  test("favicon and Apple touch icons exist (they 404'd before)", async ({ request }) => {
    for (const p of [
      "/favicon.ico",
      "/apple-touch-icon.png",
      "/apple-touch-icon-precomposed.png",
    ]) {
      expect((await request.get(p)).status(), p).toBe(200);
    }
  });
});
