import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("navigation reaches the matching section", async ({ page, isMobile }) => {
  const menu = page.getByRole("button", { name: "Toggle menu" });
  if (isMobile) {
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
  } else {
    await expect(menu).toBeHidden();
  }

  const work = page.getByRole("link", { name: "Featured Work" });
  await expect(work).toHaveAttribute("href", "#projects");
  await work.click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects h2")).toBeInViewport();
  if (isMobile) {
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(work).toBeHidden();
  }
});

test("contact dialog restores focus after close and Escape", async ({
  page,
}) => {
  const open = page
    .locator("#about")
    .getByRole("button", { name: "Open contact modal" });
  const dialog = page.getByRole("dialog");
  const close = dialog.getByRole("button", { name: "Close modal" });

  await open.click();
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link").last()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await close.click();
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test("projects expand with pointer and keyboard", async ({ page }) => {
  const toggle = page.locator("#projects").getByRole("button").first();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toHaveAttribute("aria-controls", /.+/);
  const details = page.locator(
    `#${await toggle.getAttribute("aria-controls")}`,
  );
  await expect(details).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(details).toBeVisible();
  await toggle.press("Space");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(details).toBeHidden();
  await toggle.press("Enter");
  await expect(details).toBeVisible();
});

test("home page passes automated WCAG A and AA checks", async ({ page }) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations).toEqual([]);
});

test("local images, icons and social previews exist in the export", async ({
  page,
}) => {
  const assets = await page
    .locator(
      'img[src], link[rel~="icon"], link[rel="apple-touch-icon"], meta[property="og:image"], meta[name="twitter:image"]',
    )
    .evaluateAll((elements) =>
      elements.map((element) => {
        const url =
          element.getAttribute("src") ??
          element.getAttribute("href") ??
          element.getAttribute("content");
        return new URL(url!, location.href).pathname;
      }),
    );
  expect(assets).toContain("/apple-touch-icon.png");
  expect(assets).toContain("/og-image.png");
  for (const path of new Set(assets)) {
    const response = await page.request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()["content-type"], path).toMatch(/^image\//);
  }
});

test("missing paths return the custom 404 page with a way home", async ({
  page,
}) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "404" })).toBeVisible();
  await page.getByRole("link", { name: "Go Home" }).click();
  await expect(page).toHaveURL("/");
});

test("CV download is a generated PDF and the print page has three sheets", async ({
  page,
}) => {
  const trigger = page.getByRole("button", { name: "View CV (PDF)" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Curriculum Vitae" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByTitle("CV PDF preview")).toHaveAttribute(
    "src",
    "/ragib-smajic-cv.pdf",
  );
  const link = dialog.getByRole("link", { name: "Download CV (PDF)" });
  await expect(link).toHaveAttribute("href", "/ragib-smajic-cv.pdf");
  const response = await page.request.get("/ragib-smajic-cv.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("application/pdf");
  const pdf = await response.body();
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  expect(pdf.length).toBeLessThan(3_000_000);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.goto("/cv.html");
  await expect(page.locator("main > section")).toHaveCount(3);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Ragib Smajic",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(violations).toEqual([]);
});

test("mobile menu closes on an outside tap without blocking the page", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile);
  const menu = page.getByRole("button", { name: "Toggle menu" });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.mouse.click(8, 500);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("CV dialog fits a short mobile viewport without dialog scrolling", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile);
  await page.setViewportSize({ width: 320, height: 568 });
  await page.getByRole("button", { name: "View CV (PDF)" }).click();
  const dialog = page.getByRole("dialog", { name: "Curriculum Vitae" });
  const size = await dialog.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top,
      bottom: rect.bottom,
      scroll: element.scrollHeight,
      client: element.clientHeight,
      viewport: window.innerHeight,
    };
  });
  expect(size.top).toBeGreaterThanOrEqual(0);
  expect(size.bottom).toBeLessThanOrEqual(size.viewport);
  expect(size.scroll).toBeLessThanOrEqual(size.client + 1);
  await expect(
    dialog.getByRole("link", { name: "Download CV (PDF)" }),
  ).toBeInViewport();
});
