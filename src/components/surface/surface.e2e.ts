import { expect, test } from "@playwright/test";
import { gotoStory } from "../../../e2e/helpers/story.ts";
const story = "containers-surface--default";

test("raising a surface preserves slotted content and dimensions", async ({
  page,
}) => {
  const root = await gotoStory(page, story);
  const surface = root.locator("pl-surface");
  const box = await surface.boundingBox();
  await surface.evaluate((el) => el.setAttribute("raised", ""));
  await expect(surface).not.toHaveCSS("box-shadow", "none");
  expect(await surface.boundingBox()).toEqual(box);
  await expect(surface).toContainText("Review the draft");
});
