import { expect, test } from "@playwright/test";
import { gotoStory } from "../e2e/helpers/story.ts";

test("switch thumbs grow around their centers without clipping the shadow", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const root = await gotoStory(page, "forms-switch--sizes");
  for (const size of ["md", "lg", "xl"]) {
    const control = root.getByRole("switch", { name: `Size ${size}` });
    const track = control.locator('[part="track"]');
    const thumb = control.locator('[part="thumb"]');
    await track.hover();
    const resting = (await thumb.boundingBox())!;
    await page.mouse.down();
    // The pressed thumb extends above and below its track. Its bounding
    // box alone would still look right if an ancestor hid the overflow.
    await expect
      .poll(async () => (await thumb.boundingBox())!.height)
      .toBeGreaterThan((await track.boundingBox())!.height);
    for (const ancestor of [control, track]) {
      await expect(ancestor).toHaveCSS("overflow-x", "visible");
      await expect(ancestor).toHaveCSS("overflow-y", "visible");
    }
    await expect(thumb).not.toHaveCSS("box-shadow", "none");
    const pressed = (await thumb.boundingBox())!;
    expect(pressed.width).toBeGreaterThan(resting.width);
    expect(pressed.x + pressed.width / 2).toBeCloseTo(
      resting.x + resting.width / 2,
      1,
    );
    expect(pressed.y + pressed.height / 2).toBeCloseTo(
      resting.y + resting.height / 2,
      1,
    );
    await page.mouse.up();
  }
});
