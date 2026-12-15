import { expect, test } from "./fixtures";

const projectCards = (page: import("@playwright/test").Page) =>
  page.getByRole("list", { name: "Selected work" }).getByRole("listitem");

test("every project has a card, and a card opens its case study", async ({ page }) => {
  await page.goto("/");

  await expect(projectCards(page)).toHaveCount(12);

  await projectCards(page).first().getByRole("link", { name: "Momentum" }).click();

  await expect(page).toHaveURL(/\/projects\/momentum$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Momentum");
});

test("clicking a card's preview opens its case study, not only its title", async ({ page }) => {
  await page.goto("/");
  const poster = page.locator("#project-phaseshift img").first();
  // The page scrolls smoothly; jump instead, so the click lands where the preview ends up.
  await poster.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForTimeout(300);

  const box = await poster.boundingBox();
  if (!box) throw new Error("the preview has no size");
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);

  await expect(page).toHaveURL(/\/projects\/phaseshift$/);
});

test("the list says up front how many projects there are, and links to each", async ({ page }) => {
  await page.goto("/");
  const index = page.getByRole("navigation", { name: "All projects" });
  await expect(index).toBeInViewport();
  await expect(page.getByText("12 projects")).toBeVisible();
  await expect(index.getByRole("link")).toHaveCount(12);

  await index.getByRole("link", { name: "Orbital" }).click();
  await expect(page.locator("#project-orbital")).toBeInViewport();
});

test("a Next project button walks through the list and is gone on the last card", async ({ page }) => {
  await page.goto("/");
  await page.locator("#project-momentum").scrollIntoViewIfNeeded();
  const next = page.getByRole("button", { name: /Next project: Scentory Desk/ });
  await expect(next).toBeVisible();
  await next.click();
  await expect(page.locator("#project-scentory")).toBeInViewport({ ratio: 0.5 });

  await page.locator("#project-knightrpg").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await expect(page.getByRole("button", { name: /Next project/ })).toBeHidden();
});

test("each card says where it sits in the list", async ({ page }) => {
  await page.goto("/");
  await expect(projectCards(page).first().getByText("01 / 12")).toBeVisible();
});

test("the hackathon badge on Phase Shift leads to the event on the Info page", async ({ page }) => {
  await page.goto("/");

  await projectCards(page).getByRole("link", { name: /2nd · Qollab × IonQ/ }).click();

  await expect(page).toHaveURL(/\/info#event-qollabIonq$/);
  await expect(page.locator("#event-qollabIonq")).toBeInViewport();
});

test("the Space Apps badge on LANDERPRINT leads to the event on the Info page", async ({ page }) => {
  await page.goto("/");

  await projectCards(page).getByRole("link", { name: /Winner · Space Apps Montreal/ }).click();

  await expect(page).toHaveURL(/\/info#event-spaceApps2026$/);
  await expect(page.locator("#event-spaceApps2026")).toBeInViewport();
  await expect(page.locator("#event-spaceApps2026").getByRole("link", { name: /See the project/ })).toHaveAttribute(
    "href",
    /\/projects\/landerprint$/,
  );
  await expect(page.locator("#event-spaceApps2026").getByRole("link", { name: /Public project page/ })).toHaveAttribute(
    "href",
    "https://landerprint.vercel.app/",
  );
});

test("Momentum's case study never claims payment works", async ({ page }) => {
  await page.goto("/projects/momentum");

  await expect(page.getByText(/payment isn't built yet/)).toBeVisible();
});

test.describe("scroll scaling", () => {
  // The second card starts below the fold: scroll until only its top edge shows.
  async function peekSecondCard(page: import("@playwright/test").Page) {
    await page.goto("/");
    const card = projectCards(page).nth(1).locator("[data-scroll-scale]");
    const top = await card.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await page.evaluate((y) => window.scrollTo(0, y - window.innerHeight + 120), top);
    await page.waitForTimeout(400);
    return card;
  }

  test("a card grows into place as it scrolls into view", async ({ page }) => {
    const card = await peekSecondCard(page);
    const scale = await card.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
    expect(scale).toBeLessThan(0.99);
  });

  test.describe("with reduced motion", () => {
    test.use({ contextOptions: { reducedMotion: "reduce" } });

    test("cards do not scale", async ({ page }) => {
      const card = await peekSecondCard(page);
      await expect(card).toHaveCSS("transform", "none");
    });
  });
});

test("a website's case study links to the live site", async ({ page }) => {
  await page.goto("/projects/lunayla");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Lunayla");

  const live = page.getByRole("link", { name: /See it live/ });
  await expect(live).toHaveAttribute("href", "https://lunayla-officiel.vercel.app/");
  await expect(live).toHaveAttribute("target", "_blank");
});

test("Larp Life's case study links to the game on Roblox", async ({ page }) => {
  await page.goto("/projects/larplife");

  const live = page.getByRole("link", { name: /See it live/ });
  await expect(live).toHaveAttribute("href", "https://www.roblox.com/games/139770391597721/Larp-Life");
  await expect(page.getByText("It's published on Roblox, and anyone can play it now.")).toBeVisible();
});
