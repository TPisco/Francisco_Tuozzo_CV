import { expect, test } from "./fixtures";

test("the contact button opens my email on any page, and copies it", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/projects/momentum");

  const button = page.getByRole("button", { name: "Contact me" });
  await expect(button).toBeVisible();
  await button.click();

  const card = page.getByRole("dialog", { name: "Let's talk." });
  await expect(card.getByRole("link", { name: "Write an email" })).toHaveAttribute("href", /^mailto:.+@/);
  await expect(card.getByRole("link", { name: "Or send a message" })).toHaveAttribute("href", "/info#contact");

  await card.getByRole("button", { name: "Copy my email address" }).click();
  await expect(card.getByText("Address copied")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/^[^@\s]+@[^@\s]+$/);

  await page.keyboard.press("Escape");
  await expect(card).toBeHidden();
  await expect(button).toBeFocused();
});

test("a click anywhere outside the card closes it, even just under it", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Contact me" }).click();
  const card = page.getByRole("dialog", { name: "Let's talk." });
  await expect(card).toBeVisible();

  // The empty space under the card, beside the button.
  const box = (await card.boundingBox())!;
  await page.mouse.click(box.x + 24, box.y + box.height + 6);
  await expect(card).toBeHidden();
});

test("it sits level with the next-project pill; on a phone the pill gives way", async ({ page }) => {
  await page.goto("/");
  const pill = page.getByRole("button", { name: /^Next project/ });
  const dock = page.getByRole("button", { name: "Contact me" });
  const showPill = async () => {
    await page.locator("#project-scentory").evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
    await expect(pill).toBeVisible();
  };

  await showPill();
  await expect(async () => {
    const [p, d] = [(await pill.boundingBox())!, (await dock.boundingBox())!];
    expect(Math.abs(p.y + p.height - (d.y + d.height))).toBeLessThan(1.5);
  }).toPass();

  // On a phone the pill would reach the button, so it doesn't show; the button keeps its corner.
  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator("#project-scentory").evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect(dock).toBeVisible();
  await expect(pill).toBeHidden();
  const d = (await dock.boundingBox())!;
  expect(812 - (d.y + d.height)).toBeLessThan(24);
});

test("it steps aside where the footer already shows the same links", async ({ page }) => {
  await page.goto("/info");
  const button = page.getByRole("button", { name: "Contact me" });
  await expect(button).toBeVisible();

  await page.locator("footer").evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
  await expect(button).toBeHidden();
});
