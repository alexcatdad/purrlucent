import { expect, test } from "@playwright/test";
import { expectAccessible } from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";

test("the slotted text names a native link and Enter follows it", async ({
  page,
}) => {
  const root = await gotoStory(page, "text-link--default");
  const link = root.getByRole("link", { name: "read the guide" });
  await expectAccessible(root);
  await expect(link).toHaveAttribute("href", "#guide");
  await root.locator("pl-link").evaluate((el) => el.focus());
  await expect(link).toBeFocused();
  await page.keyboard.press("Space");
  await expect.poll(() => page.evaluate(() => location.hash)).toBe("");
  await page.keyboard.press("Enter");
  await expect.poll(() => page.evaluate(() => location.hash)).toBe("#guide");
});

test("target, rel and download reach the native anchors", async ({ page }) => {
  const root = await gotoStory(page, "text-link--destinations");
  const external = root.getByRole("link", {
    name: "Open Purrlucent in a new tab",
  });
  await expect(external).toHaveAttribute("target", "_blank");
  await expect(external).toHaveAttribute("rel", "noopener");
  await expect(
    root.getByRole("link", { name: "Download project notes" }),
  ).toHaveAttribute("download", "notes.txt");
  await expect(root.getByText("Release notes")).toBeVisible();
  await expect(root.getByRole("link")).toHaveCount(2);
  await expectAccessible(root);
});

test("adding and removing href changes the link semantics", async ({
  page,
}) => {
  const root = await gotoStory(page, "text-link--default");
  const host = root.locator("pl-link");
  const link = root.getByRole("link", { name: "read the guide" });
  await host.evaluate((el) => el.removeAttribute("href"));
  await expect(link).toHaveCount(0);
  await expect(host.getByText("read the guide")).toBeVisible();
  await host.evaluate((el) => el.setAttribute("href", ""));
  await expect(link).toHaveAttribute("href", "");
});

test("the focus ring and underline stay visible in forced colors", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active" });
  const root = await gotoStory(page, "text-link--default");
  const link = root.getByRole("link");
  await link.focus();
  await page.keyboard.press("Shift");
  await expect(link).toHaveCSS("outline-style", "solid");
  await expect(link).toHaveCSS("text-decoration-line", "underline");
});
