import { expect, test } from "@playwright/test";
import { gotoStory } from "../../e2e/helpers/story.ts";

const story = "foundations-interaction--default";

// Review Focus 5: a tablet in landscape is wide but still touch.
test.describe("coarse pointer on a wide screen", () => {
  test.use({ viewport: { width: 1440, height: 900 }, hasTouch: true });

  test("a coarse pointer on a wide screen keeps the hit area at 44 by 44", async ({
    page,
  }) => {
    await gotoStory(page, story);
    expect(
      await page.evaluate(() => matchMedia("(pointer: coarse)").matches),
    ).toBe(true);
    const box = await page.locator("#host").boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  });
});

// Review Focus 3: Windows High Contrast must not strip the focus ring.
test("the focus ring stays visible under forced colors", async ({ page }) => {
  await gotoStory(page, story);
  await page.emulateMedia({ forcedColors: "active" });
  expect(
    await page.evaluate(() => matchMedia("(forced-colors: active)").matches),
  ).toBe(true);
  await page.keyboard.press("Tab");
  const host = page.locator("#host");
  await expect(host).toBeFocused();
  const ring = await host.evaluate((el) => {
    const style = getComputedStyle(el);
    return { style: style.outlineStyle, width: parseFloat(style.outlineWidth) };
  });
  expect(ring.style).not.toBe("none");
  expect(ring.width).toBeGreaterThan(0);
});

test("the pressed state is visible while the pointer is down", async ({
  page,
}) => {
  // Zero durations, so each face tone is read without waiting for a transition.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await gotoStory(page, story);
  const host = page.locator("#host");
  const face = () =>
    host.evaluate((el) => getComputedStyle(el, "::before").backgroundColor);
  await host.hover();
  const resting = await face();
  await page.mouse.down();
  expect(await face()).not.toBe(resting);
  await page.mouse.up();
  expect(await face()).toBe(resting);
});

test.describe("touch sizing", () => {
  test.use({ hasTouch: true });

  test("small controls preserve their faces inside larger touch targets", async ({
    page,
  }) => {
    for (const [id, selector] of [
      ["actions-button--sizes", "pl-button[size=sm][icon]"],
      ["forms-input--sizes", "pl-input[size=sm] [part=field]"],
      ["forms-select--sizes", "pl-select[size=sm] [part=trigger]"],
    ] as const) {
      const root = await gotoStory(page, id);
      const target = root.locator(selector);
      for (const [density, expected] of [
        ["compact", 24],
        ["comfortable", 32],
      ] as const) {
        await root.evaluate(
          (el, value) => el.setAttribute("data-pl-density", value),
          density,
        );
        const metrics = await target.evaluate((el) => {
          const rect = el.getBoundingClientRect();
          const face = getComputedStyle(el, "::before");
          return [
            rect.height,
            rect.height - parseFloat(face.top) - parseFloat(face.bottom),
          ];
        });
        expect(metrics, selector).toEqual([44, expected]);
      }
    }
  });

  test("calendar targets keep 44 pixels and separation in narrow containers", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 680 });
    for (const name of ["default", "rtl"]) {
      const root = await gotoStory(page, "forms-calendar--" + name);
      const cells = root.locator("[part=day], [part=nav]");
      await expect(cells).toHaveCount(32);
      const boxes = await cells.evaluateAll((els) =>
        els.map((el) => el.getBoundingClientRect().toJSON()),
      );
      for (const [i, a] of boxes.entries()) {
        expect(Math.min(a.width, a.height)).toBeGreaterThanOrEqual(44);
        for (const b of boxes.slice(i + 1)) {
          expect(
            Math.max(
              a.left - b.right,
              b.left - a.right,
              a.top - b.bottom,
              b.top - a.bottom,
            ),
          ).toBeGreaterThan(0);
        }
      }
      const day = root.locator('[data-date="2026-11-18"]');
      await day.focus();
      for (const key of ["End", "Home"]) {
        await page.keyboard.press(key);
        await expect(root.locator("[part=day]:focus")).toBeInViewport({
          ratio: 0.99,
        });
      }
    }
  });
});
