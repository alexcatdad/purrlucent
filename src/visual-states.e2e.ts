import { expect, test } from "@playwright/test";
import { gotoStory } from "../e2e/helpers/story.ts";
import type { PlTree, PlTreeItem } from "./components/tree/tree.ts";

test("the empty tree has a visible keyboard focus target", async ({ page }) => {
  const root = await gotoStory(page, "navigation-tree--default");
  await root.locator("pl-tree").evaluate((tree: PlTree) => {
    tree.items = [];
  });
  await expect(root.getByRole("treeitem")).toHaveCount(0);
  await page.keyboard.press("Tab");
  const tree = root.getByRole("tree");
  await expect(tree).toBeFocused();
  await expect(tree).toBeVisible();
  await expect(tree).toHaveCSS("outline-style", "solid");
});

for (const dir of ["ltr", "rtl"]) {
  test(`deep branches leave room for labels in ${dir}`, async ({ page }) => {
    const root = await gotoStory(
      page,
      "navigation-tree--default",
      `dir:${dir}`,
    );
    const host = root.locator("pl-tree");
    await host.evaluate((tree: PlTree) => {
      tree.style.inlineSize = "180px";
      let items: PlTreeItem[] = [{ value: "leaf", label: "FinalDocument" }];
      const expanded = [];
      for (let i = 0; i < 12; i++) {
        const value = String(i);
        expanded.push(value);
        items = [{ value, label: value, children: items }];
      }
      tree.items = items;
      tree.expanded = expanded;
    });
    await expect(
      root.getByRole("treeitem", { name: "FinalDocument" }),
    ).toBeVisible();
    expect(await host.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
      true,
    );
  });

  test(`bottom navigation scrolls inside a narrow flex row in ${dir}`, async ({
    page,
  }) => {
    const root = await gotoStory(
      page,
      "navigation-bottom-navigation--default",
      `dir:${dir}`,
    );
    await root.locator("pl-bottom-navigation").evaluate((el) => {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;inline-size:112px";
      el.before(row);
      row.append(el);
    });
    const nav = root.getByRole("navigation");
    await expect(nav).toHaveCSS("width", "112px");
    const last = root.getByRole("link", { name: "Profile" });
    await root.getByRole("link", { name: "Inbox" }).press("Tab");
    await expect(last).toBeFocused();
    await expect(last).toBeInViewport({ ratio: 0.99 });
    expect(
      await last.evaluate((el) => {
        const style = getComputedStyle(el);
        return parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth);
      }),
    ).toBeLessThanOrEqual(0);
  });
}
