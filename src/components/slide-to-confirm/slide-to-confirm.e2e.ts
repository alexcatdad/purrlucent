import { expect, test, type Page } from "@playwright/test";
import {
  expectAccessible,
  expectNoOverflowAtTextZoom,
} from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";

const story = (name = "default") => `forms-slide-to-confirm--${name}`;
const component = (page: Page) => page.locator("pl-slide-to-confirm");
const thumb = (page: Page) => component(page).locator('[part="thumb"]');

async function drag(page: Page, fraction: number, rtl = false) {
  const track = (await component(page)
    .locator('[part="track"]')
    .boundingBox())!;
  const handle = (await thumb(page).boundingBox())!;
  const x = handle.x + handle.width / 2;
  const y = handle.y + handle.height / 2;
  const delta = (track.width - handle.width) * fraction * (rtl ? -1 : 1);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + delta, y, { steps: 8 });
}

for (const direction of ["ltr", "rtl"])
  test(`only a drag released past the threshold confirms (${direction})`, async ({
    page,
  }) => {
    await gotoStory(page, story(direction === "rtl" ? "rtl" : "default"));
    const rtl = direction === "rtl";
    const start = (await thumb(page).boundingBox())!.x;
    await drag(page, 0.6, rtl);
    await page.mouse.up();
    await expect(component(page)).not.toHaveAttribute("data-confirmations");
    await expect
      .poll(async () => (await thumb(page).boundingBox())!.x)
      .toBeCloseTo(start);

    await drag(page, 0.96, rtl);
    const travel = (await thumb(page).boundingBox())!.x - start;
    expect(travel * (rtl ? -1 : 1)).toBeGreaterThan(0);
    await expect(component(page)).not.toHaveAttribute("data-confirmations");
    await page.mouse.up();
    await expect(component(page)).toHaveAttribute("data-confirmations", "1");
    await expect(component(page)).toHaveAttribute("data-source", "drag");
  });

test("cancelling the pointer after crossing the threshold resets without confirming", async ({
  page,
}) => {
  await gotoStory(page, story());
  const handle = thumb(page);
  await handle.evaluate((el) => {
    el.addEventListener(
      "pointerdown",
      (event) => {
        el.setAttribute(
          "data-pointer",
          String((event as PointerEvent).pointerId),
        );
      },
      { once: true },
    );
  });
  const start = (await handle.boundingBox())!.x;
  await drag(page, 0.96);
  const pointerId = Number(await handle.getAttribute("data-pointer"));
  await handle.dispatchEvent("pointercancel", { pointerId });
  await page.mouse.up();
  await expect(component(page)).not.toHaveAttribute("data-confirmations");
  await expect
    .poll(async () => (await handle.boundingBox())!.x)
    .toBeCloseTo(start);
});

test("a destructive drag arms confirmation and focuses Cancel", async ({
  page,
}) => {
  await gotoStory(page, story("destructive"));
  await drag(page, 0.96);
  await page.mouse.up();
  await expect(component(page)).not.toHaveAttribute("data-confirmations");
  await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.getByRole("button", { name: "Delete workspace" }).click();
  await expect(component(page)).toHaveAttribute("data-confirmations", "1");
  await expect(component(page)).toHaveAttribute("data-source", "drag");
});

test("the non-drag route supports keyboard confirmation and Escape", async ({
  page,
}) => {
  const root = await gotoStory(page, story("destructive"));
  const alternative = page.getByRole("button", {
    name: "Confirm without dragging",
  });
  await page.keyboard.press("Tab");
  await expect(alternative).toBeFocused();
  await page.keyboard.press("Space");
  await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused();
  await expect(component(page)).not.toHaveAttribute("data-confirmations");
  await page.keyboard.press("Escape");
  await expect(alternative).toBeFocused();
  await expect(
    page.getByRole("button", { name: "Delete workspace" }),
  ).toHaveCount(0);

  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Delete workspace" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(component(page)).toHaveAttribute("data-confirmations", "1");
  await expect(component(page)).toHaveAttribute("data-source", "button");
  await expect(alternative).toBeFocused();
  await expectAccessible(root);
});

test("disabled prevents both routes", async ({ page }) => {
  await gotoStory(page, story("disabled"));
  await expect(
    page.getByRole("button", { name: "Confirm without dragging" }),
  ).toBeDisabled();
  await drag(page, 0.99);
  await page.mouse.up();
  await expect(component(page)).not.toHaveAttribute("data-confirmations");
});

test("clicking the same point twice never activates the final confirmation", async ({
  page,
}) => {
  await gotoStory(page, story("destructive"));
  const alternative = page.getByRole("button", {
    name: "Confirm without dragging",
  });
  const bounds = (await alternative.boundingBox())!;
  const x = bounds.x + bounds.width / 2;
  const y = bounds.y + bounds.height / 2;
  await page.mouse.click(x, y);
  await expect(
    page.getByRole("button", { name: "Delete workspace" }),
  ).toBeVisible();
  await page.mouse.click(x, y);
  await expect(component(page)).not.toHaveAttribute("data-confirmations");
});

test("fits at 200% zoom in a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await expectNoOverflowAtTextZoom(await gotoStory(page, story()));
});
