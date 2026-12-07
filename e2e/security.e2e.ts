import { expect, test } from "./fixtures";

const site = "https://francisco-tuozzo.com";

test("every page names its own address for search engines and link previews", async ({ page }) => {
  for (const path of ["/", "/info", "/play", "/projects/orbital", "/play/run-francisco"]) {
    await page.goto(path);
    const expected = path === "/" ? new RegExp(`^${site}/?$`) : new RegExp(`^${site}${path}$`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", expected);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", expected);
  }
});

test("pages carry the security headers; the résumé PDFs skip the content policy", async ({ request }) => {
  const home = await request.get("/");
  const headers = home.headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["x-frame-options"]).toBe("DENY");

  const resume = await request.get("/CV_Francisco_Tuozzo_EN.pdf");
  expect(resume.status()).toBe(200);
  expect(resume.headers()["content-security-policy"]).toBeUndefined();
  expect(resume.headers()["x-content-type-options"]).toBe("nosniff");
});

test("security.txt says who to contact", async ({ request }) => {
  const file = await request.get("/.well-known/security.txt");
  expect(file.status()).toBe(200);
  expect(await file.text()).toContain("Contact: mailto:");
});

test("the content policy blocks nothing the site uses: intro, pages, a video, the game", async ({ page, context }) => {
  await context.addInitScript(() => {
    const seen: string[] = [];
    (window as unknown as { cspViolations: string[] }).cspViolations = seen;
    document.addEventListener("securitypolicyviolation", (e) => seen.push(`${e.violatedDirective} ${e.blockedURI}`));
  });
  const violations = () => page.evaluate(() => (window as unknown as { cspViolations: string[] }).cspViolations);

  // A first visit plays the intro, which runs from an inline script.
  await page.addInitScript(() => sessionStorage.removeItem("intro-seen"));
  await page.goto("/");
  await page.keyboard.press("Escape");
  expect(await violations()).toEqual([]);

  for (const path of ["/info", "/play"]) {
    await page.goto(path);
    expect(await violations()).toEqual([]);
  }

  await page.goto("/projects/vert");
  await page.getByRole("button", { name: /Play the walkthrough video/ }).click();
  await expect(page.locator('iframe[src*="youtube-nocookie.com"]')).toBeAttached();
  expect(await violations()).toEqual([]);

  await page.goto("/play/run-francisco");
  await page.getByRole("button", { name: "Let's go" }).click();
  await page.getByRole("button", { name: "New game" }).click();
  await expect(page.getByText("Level 1: Campus")).toBeVisible();
  expect(await violations()).toEqual([]);
});
