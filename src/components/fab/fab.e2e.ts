import { expect, test } from "@playwright/test";
import { expectAccessible } from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";

for (const story of ["default", "extended"]) {
  test(`the ${story} button has the name of its action`, async ({ page }) => {
    const root = await gotoStory(page, `actions-fab--${story}`);
    await expect(
      root.getByRole("button", { name: "Create note" }),
    ).toBeVisible();
    await expectAccessible(root);
  });
}

test("Space and Enter each activate the native button once", async ({
  page,
}) => {
  const root = await gotoStory(page, "actions-fab--default");
  await root.evaluate((el) => {
    el.dataset.presses = "0";
    el.addEventListener("pl-press", () => {
      el.dataset.presses = String(Number(el.dataset.presses) + 1);
    });
  });
  const button = root.getByRole("button", { name: "Create note" });
  await root.locator("pl-fab").evaluate((el) => el.focus());
  await expect(button).toBeFocused();
  await page.keyboard.press("Space");
  await expect(root).toHaveAttribute("data-presses", "1");
  await page.keyboard.press("Enter");
  await expect(root).toHaveAttribute("data-presses", "2");
});

test("the button has a touch-sized target and shows a press", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const root = await gotoStory(page, "actions-fab--default");
  const button = root.getByRole("button", { name: "Create note" });
  const box = (await button.boundingBox())!;
  expect(box.width).toBeGreaterThanOrEqual(44);
  expect(box.height).toBeGreaterThanOrEqual(44);
  const background = () =>
    button.evaluate((el) => getComputedStyle(el).backgroundColor);
  await button.hover();
  const hovered = await background();
  await page.mouse.down();
  expect(await background()).not.toBe(hovered);
  await page.mouse.up();
});

test("a disabled floating action does not fire pl-press", async ({ page }) => {
  const root = await gotoStory(page, "actions-fab--disabled");
  await root.evaluate((el) => {
    el.addEventListener("pl-press", () => el.setAttribute("data-pressed", ""));
  });
  const button = root.getByRole("button", { name: "Create note" });
  await expect(button).toBeDisabled();
  await button.evaluate((el: HTMLButtonElement) => el.click());
  await expect(root).not.toHaveAttribute("data-pressed");
});
