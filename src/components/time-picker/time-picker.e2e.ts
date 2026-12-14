import { expect, test, type Page } from "@playwright/test";
import { expectAccessible } from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";
import type { PlTimePicker } from "./time-picker.ts";

const story = "forms-time-picker--in-form";
const input = (page: Page) => page.locator("#picker input");
const formValue = (page: Page) =>
  page
    .locator("#form")
    .evaluate((form: HTMLFormElement) => new FormData(form).get("start"));

test("the native time input has a label, joins the form and resets to its starting time", async ({
  page,
}) => {
  const root = await gotoStory(page, story);
  await expect(input(page)).toHaveAttribute("type", "time");
  await expect(input(page)).toHaveAccessibleName("Start time");
  await expect(input(page)).toHaveValue("09:30");
  expect(await formValue(page)).toBe("09:30");

  await page.keyboard.press("Tab");
  await expect(input(page)).toBeFocused();
  await input(page).fill("10:00");
  expect(await formValue(page)).toBe("10:00");
  await page.getByRole("button", { name: "Reset schedule" }).click();
  await expect(input(page)).toHaveValue("09:30");
  expect(await formValue(page)).toBe("09:30");
  await expectAccessible(root);
});

test("native time constraints and fieldset disabling apply to the host", async ({
  page,
}) => {
  await gotoStory(page, story);
  const picker = page.locator("#picker");
  const control = input(page);
  const valid = () => picker.evaluate((el: PlTimePicker) => el.checkValidity());

  await control.fill("08:30");
  expect(
    await picker.evaluate((el: PlTimePicker) => el.validity.rangeUnderflow),
  ).toBe(true);
  await control.fill("18:00");
  expect(
    await picker.evaluate((el: PlTimePicker) => el.validity.rangeOverflow),
  ).toBe(true);
  await control.fill("12:15");
  expect(
    await picker.evaluate((el: PlTimePicker) => el.validity.stepMismatch),
  ).toBe(true);
  expect(await valid()).toBe(false);
  await expect(picker.locator("[part=message]")).toBeVisible();
  await control.fill("12:30");
  expect(await valid()).toBe(true);
  await expect(picker.locator("[part=message]")).toBeHidden();

  await page.locator("#schedule").evaluate((el: HTMLFieldSetElement) => {
    el.disabled = true;
  });
  await expect(control).toBeDisabled();
  expect(await formValue(page)).toBeNull();
  await page.locator("#schedule").evaluate((el: HTMLFieldSetElement) => {
    el.disabled = false;
  });
  await expect(control).toBeEnabled();
  expect(await formValue(page)).toBe("12:30");
});
