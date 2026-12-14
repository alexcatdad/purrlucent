import { expect, test } from "@playwright/test";
import { expectAccessible } from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";

test("the expanded action group names and exposes the available actions", async ({
  page,
}) => {
  const root = await gotoStory(page, "actions-speed-dial--open");
  const trigger = root.getByRole("button", { name: "Create", exact: true });
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(root.getByRole("group", { name: "Create" })).toBeVisible();
  await expect(root.getByRole("button", { name: "New note" })).toBeVisible();
  await expect(
    root.getByRole("button", { name: "Import from template" }),
  ).toBeDisabled();
  await expectAccessible(root);
});

test("a keyboard user can open the actions and Escape returns focus", async ({
  page,
}) => {
  const root = await gotoStory(page, "actions-speed-dial--default");
  const trigger = root.getByRole("button", { name: "Create", exact: true });
  const note = root.getByRole("button", { name: "New note" });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(note).toBeHidden();
  await trigger.focus();
  await page.keyboard.press("Space");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(trigger).toBeFocused();
  await note.focus();
  await page.keyboard.press("Escape");
  await expect(note).toBeHidden();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

test("activating an action closes the group and keeps focus on its trigger", async ({
  page,
}) => {
  const root = await gotoStory(page, "actions-speed-dial--default");
  const trigger = root.getByRole("button", { name: "Create", exact: true });
  await trigger.click();
  const action = root.getByRole("button", { name: "New project" });
  await action.focus();
  await page.keyboard.press("Enter");
  await expect(root.getByLabel("Last action")).toHaveText("New project");
  await expect(action).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("the panel opens above the trigger and outside pointer down dismisses it", async ({
  page,
}) => {
  const root = await gotoStory(page, "actions-speed-dial--default");
  const trigger = root.getByRole("button", { name: "Create", exact: true });
  const panel = root.getByRole("group", { name: "Create" });
  await trigger.click();
  await expect(panel).toBeVisible();
  const anchor = (await trigger.boundingBox())!;
  const actions = (await panel.boundingBox())!;
  expect(actions.y + actions.height).toBeLessThanOrEqual(anchor.y);
  await root.getByRole("button", { name: "Refresh workspace" }).click();
  await expect(panel).toBeHidden();
});
