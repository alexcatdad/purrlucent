import { expect, test, type Page } from "@playwright/test";
import {
  expectAccessible,
  expectNoOverflowAtTextZoom,
} from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";

const story = (name = "default") => `forms-transfer-list--${name}`;
const available = (page: Page) =>
  page.getByRole("listbox", { name: "Available people" });
const selected = (page: Page) =>
  page.getByRole("listbox", { name: "Team members" });
const add = (page: Page) => page.getByRole("button", { name: "Add to team" });
const remove = (page: Page) =>
  page.getByRole("button", { name: "Remove from team" });

test("the group, lists, and disabled options have accessible names and roles", async ({
  page,
}) => {
  const root = await gotoStory(page, story());
  await expect(root.getByRole("group", { name: "Project team" })).toHaveCount(
    1,
  );
  await expect(
    available(page).getByRole("option", { name: "Annie Easley" }),
  ).toBeDisabled();
  await expect(
    selected(page).getByRole("option", { name: "Katherine Johnson" }),
  ).toBeDisabled();
  await expect(add(page)).toBeDisabled();
  await expect(remove(page)).toBeDisabled();
  await expectAccessible(root);
});

test("moves a batch in source order and emits one change for each transfer", async ({
  page,
}) => {
  const root = await gotoStory(page, story());
  const control = root.locator("pl-transfer-list");
  await control.evaluate((el) => {
    for (const type of ["pl-change", "input", "change"])
      el.addEventListener(type, (event) => {
        const previous = el.getAttribute("data-events") ?? "";
        el.setAttribute("data-events", `${previous}${event.type} `);
        if (event instanceof CustomEvent)
          el.setAttribute("data-detail", JSON.stringify(event.detail));
      });
  });
  await available(page).selectOption(["mary", "ada"]);
  await expect(control).not.toHaveAttribute("data-events");
  await add(page).click();
  await expect(selected(page).getByRole("option")).toHaveText([
    "Ada Lovelace",
    "Grace Hopper",
    "Katherine Johnson",
    "Mary Jackson",
  ]);
  await expect(selected(page)).toHaveValues(["ada", "mary"]);
  await expect(selected(page)).toBeFocused();
  await expect(control).toHaveAttribute(
    "data-events",
    "pl-change input change ",
  );
  await expect(control).toHaveAttribute(
    "data-detail",
    JSON.stringify({
      value: ["ada", "grace", "katherine", "mary"],
      moved: ["ada", "mary"],
      from: "available",
    }),
  );

  await remove(page).click();
  await expect(available(page).getByRole("option")).toHaveText([
    "Ada Lovelace",
    "Annie Easley",
    "Mary Jackson",
  ]);
  await expect(selected(page).getByRole("option")).toHaveText([
    "Grace Hopper",
    "Katherine Johnson",
  ]);
  await expect(available(page)).toBeFocused();
  await expect(control).toHaveAttribute(
    "data-events",
    "pl-change input change pl-change input change ",
  );
});

test("keyboard users can move a row in either direction and keep focus", async ({
  page,
}) => {
  await gotoStory(page, story());
  await page.keyboard.press("Tab");
  await expect(available(page)).toBeFocused();
  await page.keyboard.press("Home");
  await expect(available(page)).toHaveValues(["ada"]);
  await page.keyboard.press("Tab");
  await expect(add(page)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(selected(page)).toBeFocused();
  await expect(selected(page)).toHaveCSS("outline-style", "solid");
  await expect(selected(page)).toHaveValues(["ada"]);

  await page.keyboard.press("Shift+Tab");
  await expect(remove(page)).toBeFocused();
  await page.keyboard.press("Space");
  await expect(available(page)).toBeFocused();
  await expect(available(page)).toHaveValues(["ada"]);
});

test("disabled rows cannot move even if a script marks them", async ({
  page,
}) => {
  await gotoStory(page, story());
  for (const [list, id, action] of [
    [available(page), "annie", add(page)],
    [selected(page), "katherine", remove(page)],
  ] as const) {
    await list.evaluate((el, optionId) => {
      const option = (el as HTMLSelectElement).querySelector<HTMLOptionElement>(
        `[value="${optionId}"]`,
      )!;
      option.selected = true;
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }, id);
    await expect(action).toBeDisabled();
    await expect(list.locator(`[value="${id}"]`)).toBeDisabled();
  }
});

test("a disabled transfer list disables both columns and actions", async ({
  page,
}) => {
  await gotoStory(page, story("disabled"));
  for (const control of [
    available(page),
    selected(page),
    add(page),
    remove(page),
  ])
    await expect(control).toBeDisabled();
});

test("RTL mirrors the available column and the layout fits at 200% zoom", async ({
  page,
}) => {
  const root = await gotoStory(page, story("rtl"));
  const [availableBox, selectedBox] = await Promise.all([
    root.getByRole("listbox", { name: "الأشخاص المتاحون" }).boundingBox(),
    root.getByRole("listbox", { name: "أعضاء الفريق" }).boundingBox(),
  ]);
  expect(availableBox!.x).toBeGreaterThan(selectedBox!.x);
  await page.setViewportSize({ width: 390, height: 900 });
  await expectNoOverflowAtTextZoom(root);
});
