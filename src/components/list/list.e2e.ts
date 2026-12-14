import { expect, test } from "@playwright/test";
import {
  expectAccessible,
  expectNoOverflowAtTextZoom,
} from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";

const story = (name: string) => `cards-lists-list--${name}`;

test("lists expose named groups, headings and rows in reading order", async ({
  page,
}) => {
  const root = await gotoStory(page, story("grouped"));
  const list = root.getByRole("list", { name: "Files" });
  await expect(list.getByRole("heading", { level: 2 })).toHaveText([
    "Recent",
    "Shared",
  ]);
  await expect(
    list.getByRole("list", { name: "Recent" }).getByRole("link"),
  ).toHaveText(["Budget", "Roadmap"]);
  await expect(
    list.getByRole("list", { name: "Shared" }).getByRole("listitem"),
  ).toHaveCount(1);
  await expectAccessible(root);
});

test("Tab reaches each row link and its separate action in source order", async ({
  page,
}) => {
  const root = await gotoStory(page, story("default"));
  const budget = root.getByRole("link", { name: "Budget" });
  const share = root.getByRole("button", { name: "Share budget" });
  const roadmap = root.getByRole("link", { name: "Roadmap" });
  await page.keyboard.press("Tab");
  await expect(budget).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(share).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).not.toHaveURL(/#budget$/);
  await page.keyboard.press("Tab");
  await expect(roadmap).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#roadmap$/);
});

test("a row can move between groups and keeps an author-provided role", async ({
  page,
}) => {
  const root = await gotoStory(page, story("grouped"));
  const row = root.locator("pl-item").first();
  await expect(row).toHaveAttribute("role", "listitem");
  await row.evaluate((el) => {
    el.closest("pl-list")!.querySelectorAll("pl-list-group")[1]!.append(el);
  });
  const shared = root.getByRole("list", { name: "Shared" });
  await expect(shared.getByRole("listitem")).toHaveCount(2);

  const moved = shared.getByRole("listitem").filter({ hasText: "Budget" });
  await moved.evaluate((el) => document.body.append(el));
  const detached = page.locator("body > pl-item");
  await expect(detached).not.toHaveAttribute("role");

  await root
    .locator("pl-list-group")
    .first()
    .evaluate((el) => {
      const row = document.querySelector("body > pl-item")!;
      row.setAttribute("role", "presentation");
      el.append(row);
    });
  await expect(root.locator('pl-item[role="presentation"]')).toHaveCount(1);
});

test("row actions remain at inline end in RTL and fit at 200% zoom", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  const root = await gotoStory(page, story("rtl"));
  const [title, action] = await Promise.all([
    root.getByRole("link").boundingBox(),
    root.getByRole("button").boundingBox(),
  ]);
  expect(action!.x).toBeLessThan(title!.x);
  await expectNoOverflowAtTextZoom(root);
});
