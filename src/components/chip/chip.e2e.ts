import { expect, test } from "@playwright/test";
import { expectAccessible } from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";

test("the chip exposes only its available actions and names each one", async ({
  page,
}) => {
  const root = await gotoStory(page, "actions-chip--default");
  await expect(root.getByRole("button")).toHaveCount(4);
  await expect(
    root.getByRole("button", { name: "Design", exact: true }),
  ).toHaveAttribute("aria-pressed", "false");
  await expect(
    root.getByRole("button", { name: "Engineering", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    root.getByRole("button", { name: "Operations", exact: true }),
  ).toBeDisabled();
  await expect(
    root.getByRole("button", { name: "Remove Operations", exact: true }),
  ).toBeDisabled();
  await expect(root.getByText("Draft")).toBeVisible();
  await expectAccessible(root);
});

test("Space and pointer activation toggle selection and the app can cancel it", async ({
  page,
}) => {
  const root = await gotoStory(page, "actions-chip--default");
  const button = root.getByRole("button", { name: "Design", exact: true });
  const chip = root.locator("pl-chip").filter({ hasText: "Design" });
  await chip.evaluate((el) => {
    el.addEventListener("pl-change", (event) => {
      el.dataset.next = String(
        (event as CustomEvent<{ selected: boolean }>).detail.selected,
      );
    });
  });
  await button.focus();
  await page.keyboard.press("Space");
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await expect(chip).toHaveAttribute("data-next", "true");
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "false");
  await chip.evaluate((el) => {
    el.addEventListener("pl-change", (event) => event.preventDefault(), {
      once: true,
    });
  });
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "false");
});

test("the remove action stays separate and the example puts focus on the next action", async ({
  page,
}) => {
  const root = await gotoStory(page, "actions-chip--removable");
  await expectAccessible(root);
  await root.evaluate((el) => {
    el.addEventListener("pl-change", () =>
      el.setAttribute("data-selection-changed", ""),
    );
  });
  const remove = root.getByRole("button", { name: "Remove Design" });
  await remove.focus();
  await page.keyboard.press("Enter");
  await expect(remove).toHaveCount(0);
  await expect(
    root.getByRole("button", { name: "Design", exact: true }),
  ).toHaveCount(0);
  await expect(root).not.toHaveAttribute("data-selection-changed");
  await expect(
    root.getByRole("button", { name: "Remove Engineering" }),
  ).toBeFocused();
});

test("the remove button name follows edits to the label", async ({ page }) => {
  const root = await gotoStory(page, "actions-chip--removable");
  await root
    .locator("pl-chip")
    .filter({ hasText: "Design" })
    .evaluate((el) => {
      el.firstChild!.nodeValue = "Creative";
    });
  await expect(
    root.getByRole("button", { name: "Remove Creative" }),
  ).toBeVisible();
  await expect(root.getByRole("button", { name: "Remove Design" })).toHaveCount(
    0,
  );
});

test.describe("coarse pointer", () => {
  test.use({ viewport: { width: 1440, height: 900 }, hasTouch: true });

  test("the selection and remove targets are at least 44 by 44 in RTL", async ({
    page,
  }) => {
    const root = await gotoStory(page, "actions-chip--removable", "dir:rtl");
    const selection = (await root
      .getByRole("button", { name: "Design", exact: true })
      .boundingBox())!;
    const remove = (await root
      .getByRole("button", { name: "Remove Design" })
      .boundingBox())!;
    for (const box of [selection, remove]) {
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
    expect(remove.x + remove.width).toBeLessThanOrEqual(selection.x);
  });
});
