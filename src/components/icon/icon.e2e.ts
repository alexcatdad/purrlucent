import { expect, test } from "@playwright/test";
import { gotoStory } from "../../../e2e/helpers/story.ts";
const story = "text-icon--default";

test("decorative, labeled and custom icons respond to label changes", async ({
  page,
}) => {
  const root = await gotoStory(page, story);
  await expect(root.getByRole("img")).toHaveCount(2);
  await expect(root.getByRole("img", { name: "Add" })).toBeVisible();
  await root
    .locator("pl-icon[name=success]")
    .evaluate((el) => el.removeAttribute("label"));
  await expect(root.getByRole("img")).toHaveCount(1);
});
test("only the back glyph mirrors", async ({ page }) => {
  const root = await gotoStory(page, story, "dir:rtl");
  await expect(root.locator("pl-icon[name=back] svg")).not.toHaveCSS(
    "transform",
    "none",
  );
  await expect(root.locator("pl-icon[name=success] svg")).toHaveCSS(
    "transform",
    "none",
  );
});
