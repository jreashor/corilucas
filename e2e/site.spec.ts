import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { hasType, jsonLdGraph } from "./helpers";

test.describe("page", () => {
  test("renders with one H1, the main sections and no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");

    await expect(page).toHaveTitle(/Cori Lucas R\.Ac \| Acupuncture in Halifax/);
    await expect(page.locator("h1")).toHaveCount(1);
    for (const id of ["about", "services", "booking", "faq", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    expect(errors).toEqual([]);
  });

  test("every internal anchor and image resolves", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page
      .locator('a[href^="#"]')
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")!).filter((h) => h.length > 1));
    for (const h of new Set(hrefs)) await expect(page.locator(h)).toBeAttached();

    const imgs = await page
      .locator("img")
      .evaluateAll((is) =>
        is.map((i) => (i as HTMLImageElement).currentSrc || i.getAttribute("src")!),
      );
    for (const src of new Set(imgs)) expect((await request.get(src)).ok(), src).toBe(true);
  });

  test("both clinics have a booking link and a phone link", async ({ page }) => {
    await page.goto("/");
    const links = page.locator("#booking").getByRole("link", { name: /Book an appointment/ });
    await expect(links).toHaveCount(2);
    for (const l of await links.all()) await expect(l).toHaveAttribute("href", /^https:\/\//);
    await expect(page.locator('#booking a[href^="tel:+1"]')).toHaveCount(2);
  });

  test("external links open safely", async ({ page }) => {
    await page.goto("/");
    const bad = await page
      .locator('a[target="_blank"]')
      .evaluateAll((as) =>
        as
          .filter((a) => !/noopener/.test(a.getAttribute("rel") ?? ""))
          .map((a) => a.getAttribute("href")),
      );
    expect(bad).toEqual([]);
  });

  test("has no automatically detectable accessibility violations", async ({ page }) => {
    await page.goto("/");
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([]);
  });
});

test.describe("navigation", () => {
  test("highlights the section in view and follows clicks", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    await expect(nav.locator("[aria-current]")).toHaveCount(0); // hero: nothing active

    for (const [label, id] of [
      ["About", "about"],
      ["Services", "services"],
      ["Book", "booking"],
      ["FAQ", "faq"],
      ["Contact", "contact"],
    ]) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(nav.locator("[aria-current]")).toHaveText(label);
      await expect(nav.locator("[aria-current]")).toHaveCount(1);
    }
  });

  test("updates as the page is scrolled", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    await page.locator("#services").scrollIntoViewIfNeeded();
    await page.evaluate(() =>
      window.scrollTo(0, document.getElementById("services")!.offsetTop - 60),
    );
    await expect(nav.locator("[aria-current]")).toHaveText("Services");
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(nav.locator("[aria-current]")).toHaveCount(0);
  });
});

test.describe("FAQ", () => {
  test("opening one answer closes the others", async ({ page }) => {
    await page.goto("/#faq");
    const details = page.locator("#faq details");
    await details.nth(0).locator("summary").click();
    await expect(details.nth(0)).toHaveAttribute("open", "");
    await details.nth(1).locator("summary").click();
    await expect(details.nth(1)).toHaveAttribute("open", "");
    await expect(details.nth(0)).not.toHaveAttribute("open", "");
    await expect(page.locator("#faq details[open]")).toHaveCount(1);
  });

  test("visible FAQ text equals the FAQPage schema word for word", async ({ page }) => {
    await page.goto("/");
    const faq = (await jsonLdGraph(page)).find((n) => hasType(n, "FAQPage"))!;
    const schema = (faq.mainEntity as { name: string; acceptedAnswer: { text: string } }[]).map(
      (q) => [q.name, q.acceptedAnswer.text],
    );
    const visible = await page
      .locator("#faq details")
      .evaluateAll((ds) =>
        ds.map((d) => [
          d.querySelector("summary span")!.textContent!,
          d.querySelector("p")!.textContent!,
        ]),
      );
    expect(visible).toEqual(schema);
  });
});

test.describe("structured data", () => {
  test("is valid JSON with unique absolute @ids and resolvable references", async ({ page }) => {
    await page.goto("/");
    const graph = await jsonLdGraph(page);
    const ids = graph.map((n) => n["@id"]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^https:\/\/corilucas\.ca\/#/);

    const refs = [...JSON.stringify(graph).matchAll(/\{"@id":"([^"]+)"\}/g)].map((m) => m[1]);
    for (const r of refs) expect(ids, `dangling reference ${r}`).toContain(r);

    for (const t of ["WebSite", "WebPage", "Person", "FAQPage"]) {
      expect(
        graph.some((n) => hasType(n, t)),
        t,
      ).toBe(true);
    }
  });

  test("booking links on the page appear in llms.txt", async ({ page }) => {
    await page.goto("/");
    const llms = readFileSync("public/llms.txt", "utf8");
    const hrefs = await page
      .locator("#booking")
      .getByRole("link", { name: /Book an appointment/ })
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    expect(hrefs).toHaveLength(2);
    for (const href of hrefs) expect(llms, `llms.txt is missing ${href}`).toContain(href);
  });

  test("clinic phone numbers match the visible page and llms.txt", async ({ page }) => {
    await page.goto("/");
    const llms = readFileSync("public/llms.txt", "utf8");
    const phones = (await jsonLdGraph(page)).map((n) => n.telephone).filter(Boolean) as string[];
    expect(phones.length).toBeGreaterThanOrEqual(2);
    for (const p of new Set(phones)) {
      const digits = p.replace(/\D/g, "").slice(-10);
      const formatted = `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
      await expect(page.locator("#booking")).toContainText(formatted);
      expect(llms, `llms.txt is missing ${formatted}`).toContain(formatted);
    }
  });
});

test.describe("contact form", () => {
  test("posts the expected Netlify fields and shows a thank-you", async ({ page }) => {
    let body = "";
    await page.route("**/__forms.html", async (route) => {
      body = route.request().postData() ?? "";
      await route.fulfill({ status: 200, body: "ok" });
    });
    await page.goto("/#contact");
    await page.getByLabel("Name").fill("Test Person");
    await page.getByLabel("Email").fill("test@example.com");
    await page.getByLabel("Message").fill("Hello");
    await page.getByRole("button", { name: "Send Message" }).click();

    await expect(page.getByRole("status")).toContainText("Thank you");
    const params = new URLSearchParams(body);
    expect(params.get("form-name")).toBe("contact");
    expect(params.get("name")).toBe("Test Person");
    expect(params.get("email")).toBe("test@example.com");
    expect(params.get("bot-field")).toBe("");
  });

  test("shows an error and keeps the message when the request fails", async ({ page }) => {
    await page.route("**/__forms.html", (route) => route.fulfill({ status: 500 }));
    await page.goto("/#contact");
    await page.getByLabel("Name").fill("Test Person");
    await page.getByLabel("Email").fill("test@example.com");
    await page.getByLabel("Message").fill("Keep me");
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.locator("#contact").getByRole("alert")).toContainText("something went wrong");
    await expect(page.getByLabel("Message")).toHaveValue("Keep me");
  });

  test("testimonials require explicit publish consent", async ({ page }) => {
    await page.goto("/#contact");
    await page.getByLabel("What is this about?").selectOption("testimonial");
    await expect(page.getByLabel(/I understand this testimonial may be published/)).toBeVisible();
    await expect(page.getByLabel(/I understand this testimonial may be published/)).toHaveAttribute(
      "required",
      "",
    );
  });

  test("form field names match the static Netlify declaration", async ({ page }) => {
    await page.goto("/#contact");
    await page.getByLabel("What is this about?").selectOption("testimonial");
    const live = await page
      .locator("#contact form [name]")
      .evaluateAll((els) => els.map((e) => e.getAttribute("name")!));
    const declared = [
      ...readFileSync("public/__forms.html", "utf8").matchAll(
        /<(?:input|textarea)[^>]*name="([^"]+)"/g,
      ),
    ].map((m) => m[1]);
    expect([...new Set(live)].sort()).toEqual([...new Set(declared)].sort());
  });
});
