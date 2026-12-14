import { expect, test } from "@playwright/test";
import { gotoStory } from "../../../e2e/helpers/story.ts";
const story = "containers-masonry--default";
test("the layout fits a narrow container without clipping images", async ({
  page,
}) => {
  const root = await gotoStory(page, story);
  const host = root.locator("pl-masonry");
  await host.evaluate((el) => (el.style.inlineSize = "120px"));
  const images = host.getByRole("img");
  await expect(images).toHaveCount(6);
  await images.evaluateAll((nodes) =>
    Promise.all(nodes.map((el) => (el as HTMLImageElement).decode())),
  );
  const boxes = await images.evaluateAll((nodes) =>
    nodes.map((el) => el.getBoundingClientRect().toJSON() as DOMRect),
  );
  for (const [i, box] of boxes.entries()) {
    expect(box.width).toBeCloseTo(120, 0);
    if (i) expect(box.top).toBeGreaterThan(boxes[i - 1]!.bottom);
  }
  expect(boxes[0]!.height).toBeLessThan(boxes[1]!.height);
});
