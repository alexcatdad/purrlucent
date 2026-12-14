import { expect, test } from "@playwright/test";
import {
  expectAccessible,
  expectNoOverflowAtTextZoom,
} from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";

for (const story of ["default", "glass"]) {
  test(`the ${story} bar exposes a landmark and current destination`, async ({
    page,
  }) => {
    const root = await gotoStory(
      page,
      `navigation-bottom-navigation--${story}`,
    );
    await expect(
      root.getByRole("navigation", { name: "Workspace" }),
    ).toBeVisible();
    await expect(root.getByRole("link")).toHaveCount(3);
    await expect(root.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(root.getByRole("link", { name: "Inbox" })).not.toHaveAttribute(
      "aria-current",
    );
    await expectAccessible(root);
  });
}

test("the destination remains a native link and follows Enter", async ({
  page,
}) => {
  const root = await gotoStory(page, "navigation-bottom-navigation--default");
  const inbox = root.getByRole("link", { name: "Inbox" });
  await inbox.focus();
  await expect(inbox).toBeFocused();
  await page.keyboard.press("Enter");
  await expect.poll(() => page.evaluate(() => location.hash)).toBe("#inbox");
});

test("the bar mirrors destination order and preserves touch targets in RTL", async ({
  page,
}) => {
  const root = await gotoStory(
    page,
    "navigation-bottom-navigation--default",
    "dir:rtl",
  );
  const home = (await root.getByRole("link", { name: "Home" }).boundingBox())!;
  const profile = (await root
    .getByRole("link", { name: "Profile" })
    .boundingBox())!;
  expect(home.x).toBeGreaterThan(profile.x);
  for (const link of await root.getByRole("link").all()) {
    const target = (await link.boundingBox())!;
    expect(target.width).toBeGreaterThanOrEqual(44);
    expect(target.height).toBeGreaterThanOrEqual(44);
  }
  await expectNoOverflowAtTextZoom(root);
});
