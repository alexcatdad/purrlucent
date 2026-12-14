import { expect, test } from "@playwright/test";
import { gotoStory } from "../../../e2e/helpers/story.ts";
const story = "forms-rating--default";

test("arrow navigation changes the submitted rating and reset restores it", async ({
  page,
}) => {
  const root = await gotoStory(page, story);
  const group = root.getByRole("group", { name: "Service quality" });
  const form = root.locator("form");
  const value = () =>
    form.evaluate((el) => new FormData(el as HTMLFormElement).get("quality"));
  await group.getByRole("radio", { name: "3" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(group.getByRole("radio", { name: "4" })).toBeChecked();
  expect(await value()).toBe("4");
  await form.evaluate((el) => (el as HTMLFormElement).reset());
  await expect(group.getByRole("radio", { name: "3" })).toBeChecked();
  expect(await value()).toBe("3");
  await root
    .locator("pl-rating")
    .evaluate((el) => el.setAttribute("disabled", ""));
  await expect(group.getByRole("radio").first()).toBeDisabled();
  expect(await value()).toBeNull();
});
test("rating clamps to its new limit and zero clears the selection", async ({
  page,
}) => {
  const root = await gotoStory(page, story);
  const el = root.locator("pl-rating");
  await el.evaluate((node) => node.setAttribute("max", "2"));
  await expect(root.getByRole("radio", { name: "2" })).toBeChecked();
  await el.evaluate((node) => node.setAttribute("value", "0"));
  await expect(root.getByRole("radio", { checked: true })).toHaveCount(0);
});

test("reset inside pl-change restores submission and checked state", async ({
  page,
}) => {
  const root = await gotoStory(page, story);
  const submitted = await root.locator("form").evaluate((node) => {
    const form = node as HTMLFormElement;
    const rating = form.querySelector("pl-rating")!;
    let result: FormDataEntryValue | null = null;
    rating.addEventListener(
      "pl-change",
      () => {
        form.reset();
        result = new FormData(form).get("quality");
      },
      { once: true },
    );
    rating
      .shadowRoot!.querySelector<HTMLInputElement>('input[value="4"]')!
      .click();
    return result;
  });
  expect(submitted).toBe("3");
  await expect(root.getByRole("radio", { name: "3" })).toBeChecked();
});
