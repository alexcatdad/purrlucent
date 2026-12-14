import { expect, test, type Page } from "@playwright/test";
import { expectAccessible } from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";
import type { PlTree } from "./tree.ts";

const story = (name = "default") => `navigation-tree--${name}`;
const row = (page: Page, name: string) =>
  page.getByRole("treeitem", { name, exact: true });

test("the named tree exposes branch hierarchy and a single tab stop", async ({
  page,
}) => {
  const root = await gotoStory(page, story());
  const tree = page.getByRole("tree", { name: "Workspace" });
  const projects = row(page, "Projects");
  await expect(tree.getByRole("treeitem")).toHaveCount(3);
  await expect(projects).toHaveAttribute("aria-expanded", "false");
  await expect(row(page, "Help")).not.toHaveAttribute("aria-expanded", /.+/);
  await page.keyboard.press("Tab");
  await expect(projects).toBeFocused();
  await projects.press("ArrowRight");
  await expect(projects).toHaveAttribute("aria-expanded", "true");
  const children = tree.getByRole("group");
  await expect(children.getByRole("treeitem")).toHaveCount(2);
  await expect(projects).toHaveAttribute(
    "aria-owns",
    (await children.getAttribute("id"))!,
  );
  await expect(projects).toHaveAccessibleName("Projects");
  await expect(row(page, "Design")).toHaveAttribute("aria-level", "2");
  await projects.press("ArrowRight");
  await expect(row(page, "Design")).toBeFocused();
  await row(page, "Design").press("ArrowDown");
  await expect(row(page, "Roadmap")).toBeFocused();
  await row(page, "Roadmap").press("End");
  await expect(row(page, "Help")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Workspace settings" }),
  ).toBeFocused();
  await expect(tree.locator('[tabindex="0"]')).toHaveCount(1);
  await expectAccessible(root);
});

test("disclosure, selection and focus are independent", async ({ page }) => {
  await gotoStory(page, story());
  const tree = page.locator("#control");
  await tree.evaluate((el) => {
    const events: unknown[] = [];
    Object.assign(window, { treeEvents: events });
    for (const name of ["pl-toggle", "pl-change"])
      el.addEventListener(name, (event) =>
        events.push([name, (event as CustomEvent).detail]),
      );
  });
  const projects = row(page, "Projects");
  await projects.locator(':scope > [part="row"] [part="disclosure"]').click();
  await expect(projects).toHaveAttribute("aria-expanded", "true");
  await expect(projects).toHaveAttribute("aria-selected", "false");
  await projects.press("ArrowRight");
  const design = row(page, "Design");
  await expect(design).toBeFocused();
  await design.press("Space");
  await expect(design).toHaveAttribute("aria-selected", "true");
  await design.press("ArrowDown");
  await expect(row(page, "Roadmap")).toBeFocused();
  await expect(design).toHaveAttribute("aria-selected", "true");
  await row(page, "Roadmap").press("Enter");
  await expect(row(page, "Roadmap")).toHaveAttribute("aria-selected", "true");
  await expect(design).toHaveAttribute("aria-selected", "false");
  expect(
    await page.evaluate(
      () => (window as Window & { treeEvents?: unknown[] }).treeEvents,
    ),
  ).toEqual([
    ["pl-toggle", { value: "projects", expanded: true }],
    ["pl-change", { value: "design" }],
    ["pl-change", { value: "roadmap" }],
  ]);
});

test("a programmatic collapse restores focus to the visible ancestor", async ({
  page,
}) => {
  await gotoStory(page, story("preselected"));
  const logo = row(page, "Logo");
  await page.keyboard.press("Tab");
  await expect(logo).toBeFocused();
  await expect(logo).toHaveAttribute("aria-selected", "true");

  await page.locator("#control").evaluate((el: PlTree) => {
    el.expanded = ["design"];
  });
  const projects = row(page, "Projects");
  await expect(projects).toBeFocused();
  await expect(logo).toHaveCount(0);
  await projects.press("ArrowRight");
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute("aria-selected", "true");
});

test("under RTL the left arrow opens or enters and the right arrow ascends or closes", async ({
  page,
}) => {
  await gotoStory(page, story("rtl"));
  const projects = row(page, "Projects");
  await projects.press("ArrowLeft");
  await expect(projects).toHaveAttribute("aria-expanded", "true");
  await projects.press("ArrowLeft");
  const design = row(page, "Design");
  await expect(design).toBeFocused();
  await design.press("ArrowRight");
  await expect(projects).toBeFocused();
  await projects.press("ArrowRight");
  await expect(projects).toHaveAttribute("aria-expanded", "false");
});

test("typeahead searches visible items without selecting them", async ({
  page,
}) => {
  await gotoStory(page, story());
  const projects = row(page, "Projects");
  await projects.press("d");
  await expect(projects).toBeFocused();
  await projects.press("ArrowRight");
  await projects.press("d");
  const design = row(page, "Design");
  await expect(design).toBeFocused();
  await expect(design).toHaveAttribute("aria-selected", "false");
});

test("activation targeting the treeitem itself selects it", async ({
  page,
}) => {
  await gotoStory(page, story());
  const help = row(page, "Help");
  await help.dispatchEvent("click");
  await expect(help).toBeFocused();
  await expect(help).toHaveAttribute("aria-selected", "true");
});
