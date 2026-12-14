import { expect, test } from "@playwright/test";
import {
  expectAccessible,
  expectNoOverflowAtTextZoom,
} from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";

const story = (name: string) => `data-timeline--${name}`;

test("an ordered list exposes the supplied event order and native time values", async ({
  page,
}) => {
  const root = await gotoStory(page, story("default"));
  await expect(root).toMatchAriaSnapshot(`
    - list "Order history":
      - listitem
      - listitem:
        - link "Track the package"
      - listitem
  `);
  const events = root.getByRole("listitem");
  await expect(events).toHaveCount(3);
  await expect(events.locator('[part="heading"]')).toHaveText([
    "Order received",
    "Shipped",
    "Delivered",
  ]);
  await expect(events.nth(1).locator("time")).toHaveAttribute(
    "datetime",
    "2026-04-04T15:40:00Z",
  );
  await expect(events.nth(1).locator("time")).toHaveText("Apr 4, 3:40 PM UTC");
  await expect(root.locator('[part="marker"][aria-hidden="true"]')).toHaveCount(
    3,
  );
  await expectAccessible(root);
});

test("a link in an event keeps native keyboard focus and activation", async ({
  page,
}) => {
  const root = await gotoStory(page, story("default"));
  await page.keyboard.press("Tab");
  const link = root.getByRole("link", { name: "Track the package" });
  await expect(link).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#tracking$/);
});

test("the connector ends at the last visible event", async ({ page }) => {
  const root = await gotoStory(page, story("default"));
  const markers = root.locator('[part="marker"]');
  const connectors = () =>
    markers.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el, "::after").content),
    );
  await expect.poll(connectors).toEqual(['""', '""', "none"]);
  await root
    .locator("pl-timeline-event")
    .last()
    .evaluate((el) => el.setAttribute("hidden", ""));
  await expect.poll(connectors).toEqual(['""', "none", "none"]);
});

for (const direction of ["ltr", "rtl"])
  test(`markers are at inline start and content fits at 200% zoom (${direction})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    const root = await gotoStory(
      page,
      story(direction === "rtl" ? "rtl" : "default"),
    );
    const first = root.locator("pl-timeline-event").first();
    const [marker, body] = await Promise.all([
      first.locator('[part="marker"]').boundingBox(),
      first.locator('[part="body"]').boundingBox(),
    ]);
    if (direction === "rtl") expect(marker!.x).toBeGreaterThan(body!.x);
    else expect(marker!.x).toBeLessThan(body!.x);
    await expectNoOverflowAtTextZoom(root);
  });
