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
  await expect(root).toMatchAriaSnapshot(`
    - list "Files":
      - listitem:
        - heading "Recent" [level=2]
        - list "Recent":
          - listitem:
            - link "Budget"
          - listitem:
            - link "Roadmap"
      - listitem:
        - heading "Shared" [level=2]
        - list "Shared":
          - listitem:
            - link "Meeting notes"
  `);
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
  await expect(shared).toMatchAriaSnapshot(`
    - list "Shared":
      - listitem:
        - link "Meeting notes"
      - listitem:
        - link "Budget"
  `);

  const rows = root.locator("pl-list-group").nth(1).getByRole("listitem");
  await expect(rows).toHaveCount(2);
  const moved = rows.filter({ hasText: "Budget" });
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
