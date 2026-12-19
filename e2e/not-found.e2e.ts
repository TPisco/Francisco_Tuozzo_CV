import { expect, test } from "./fixtures";

test("an address the site doesn't have says so, with a button back home", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("You seem to be lost.");
  await expect(page.getByRole("img", { name: /puppy/ })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();

  await page.getByRole("link", { name: "Take me home" }).click();
  await expect(page).toHaveURL(/localhost:\d+\/$/);
});

test("a project that doesn't exist gets the same page", async ({ page }) => {
  const response = await page.goto("/projects/not-a-project");
  expect(response?.status()).toBe(404);

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("You seem to be lost.");
  await expect(page.getByRole("link", { name: /play a game/ })).toHaveAttribute("href", "/play");
});
