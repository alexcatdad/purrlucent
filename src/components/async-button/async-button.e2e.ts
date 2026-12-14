import { expect, test } from "@playwright/test";
import { gotoStory } from "../../../e2e/helpers/story.ts";
const story = "actions-async-button--default";

test("pending activation is exclusive and retains keyboard focus", async ({
  page,
}) => {
  const root = await gotoStory(page, story);
  const host = root.locator("pl-async-button");
  await host.evaluate((el) => {
    const node = el as HTMLElementTagNameMap["pl-async-button"];
    node.action = () =>
      new Promise((resolve) => {
        node.dataset.calls = String(Number(node.dataset.calls ?? 0) + 1);
        node.addEventListener("finish", () => resolve("done"), { once: true });
      });
  });
  const button = root.getByRole("button");
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAccessibleName("Saving");
  await page.keyboard.press("Space");
  await expect(host).toHaveAttribute("data-calls", "1");
  await host.dispatchEvent("finish");
  await expect(button).toHaveAccessibleName("Saved");
  await expect(button).toBeFocused();
});
test("errors allow another attempt", async ({ page }) => {
  const root = await gotoStory(page, story);
  await root.locator("pl-async-button").evaluate((el) => {
    let first = true;
    (el as HTMLElementTagNameMap["pl-async-button"]).action = async () => {
      if (first) {
        first = false;
        throw new Error("offline");
      }
    };
  });
  await root.getByRole("button").click();
  await root.getByRole("button", { name: "Retry" }).click();
  await expect(root.getByRole("button")).toHaveAccessibleName("Saved");
});
test("disconnect aborts pending work and suppresses stale completion", async ({
  page,
}) => {
  const root = await gotoStory(page, story);
  const host = root.locator("pl-async-button");
  await host.evaluate((el) => {
    const node = el as HTMLElementTagNameMap["pl-async-button"];
    node.action = (signal) =>
      new Promise((resolve) =>
        signal.addEventListener("abort", () => {
          node.dataset.aborted = "yes";
          resolve("late");
        }),
      );
    node.addEventListener("pl-success", () => (node.dataset.stale = "yes"));
  });
  await root.getByRole("button").click();
  await expect(root.getByRole("button")).toHaveAccessibleName("Saving");
  await host.evaluate((el) => {
    const parent = el.parentNode!;
    el.remove();
    parent.appendChild(el);
  });
  await expect(host).toHaveAttribute("data-aborted", "yes");
  await expect(root.getByRole("button")).toHaveAccessibleName("Save draft");
  expect(await host.getAttribute("data-stale")).toBeNull();
});
