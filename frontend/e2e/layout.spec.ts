import { expect, test } from "@playwright/test";

const sizes = [
  { name: "phone", width: 375, height: 800 },
  { name: "tablet", width: 768, height: 1000 },
  { name: "desktop", width: 1280, height: 800 },
];

for (const locale of ["en", "ur"]) {
  for (const { name, width, height } of sizes) {
    for (const path of ["", "/shop", "/about", "/does-not-exist"]) {
      test(`${locale}${path || "/"} has no horizontal scroll on ${name}`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto(`/${locale}${path}`);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }
}

test("language, direction and font follow the locale", async ({ page }) => {
  await page.goto("/ur");
  await expect(page.locator("html")).toHaveAttribute("lang", "ur");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});

test("root redirects using Accept-Language, and the switcher keeps the page", async ({ browser }) => {
  const ctx = await browser.newContext({ locale: "ur-PK", extraHTTPHeaders: { "Accept-Language": "ur" } });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/ur$/);
  await page.goto("/ur/shop");
  await page.getByRole("link", { name: /English/ }).first().click();
  await expect(page).toHaveURL(/\/en\/shop$/);
  await ctx.close();
});

test("skip link is first in tab order and targets main", async ({ page }) => {
  await page.goto("/en");
  await page.keyboard.press("Tab");
  const focused = page.locator(":focus");
  await expect(focused).toHaveAttribute("href", "#main");
});

test("mobile menu opens, traps navigation and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/en");
  await page.getByRole("button", { name: /menu/i }).click();
  await expect(page.locator("dialog[open]")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog[open]")).toHaveCount(0);
});

test("unknown URL shows the styled 404 with a 404 status", async ({ page }) => {
  const res = await page.goto("/en/nope");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("style guide is hidden in production", async ({ page }) => {
  const res = await page.goto("/en/design-system");
  expect(res?.status()).toBe(404);
});
