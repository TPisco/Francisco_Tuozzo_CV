import { expect, test } from "./fixtures";

const site = "https://francisco-tuozzo.com";

test("every page has a link preview picture, and the picture is a 1200×630 PNG", async ({ page, request }) => {
  for (const path of ["/", "/info", "/play", "/projects/orbital", "/play/run-francisco"]) {
    await page.goto(path);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", new RegExp(`^${site}/opengraph-image`));
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute("content", "1200");
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", new RegExp(`^${site}/opengraph-image`));
  }

  const picture = await request.get("/opengraph-image");
  expect(picture.status()).toBe(200);
  expect(picture.headers()["content-type"]).toBe("image/png");
});

test("the home page tells search engines the site's name and who it is about", async ({ request }) => {
  const html = await (await request.get("/")).text();
  const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1];
  const graph: { "@type": string; name?: string; sameAs?: string[] }[] = JSON.parse(json ?? "{}")["@graph"];

  expect(graph.find((node) => node["@type"] === "WebSite")?.name).toBe("Francisco Tuozzo");
  const person = graph.find((node) => node["@type"] === "Person");
  expect(person?.name).toBe("Francisco Tuozzo");
  expect(person?.sameAs).toContain("https://www.linkedin.com/in/francisco-tuozzo/");
});

test("a game's page names the game in its HTML, before the game's code arrives", async ({ request }) => {
  const html = await (await request.get("/play/run-francisco")).text();
  expect(html).toMatch(/<h1>Run, Francisco!<\/h1>/);
  expect(html).toContain("A five-level chase through places from my CV.");
});

test("www redirects to the bare domain for good, keeping the path and query", async ({ request }) => {
  const response = await request.get("/info?from=card", {
    headers: { host: "www.francisco-tuozzo.com" },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(308);
  expect(response.headers()["location"]).toBe(`${site}/info?from=card`);
});
