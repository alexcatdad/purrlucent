import { expect, test, type Page } from "@playwright/test";
import { expectAccessible } from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";
import type { PlDateTimePicker } from "./date-time-picker.ts";

const story = "forms-date-time-picker--in-form";
const input = (page: Page) => page.locator("#picker input");
const formValue = (page: Page) =>
  page
    .locator("#form")
    .evaluate((form: HTMLFormElement) => new FormData(form).get("appointment"));

test("an external label names the native field and the wall-clock value submits and resets", async ({
  page,
}) => {
  const root = await gotoStory(page, story);
  const control = input(page);
  await expect(control).toHaveAttribute("type", "datetime-local");
  await expect(control).toHaveAccessibleName("Appointment");
  await expect(control).toHaveValue("2026-11-18T09:30");
  expect(await formValue(page)).toBe("2026-11-18T09:30");

  const picker = page.locator("#picker");
  await picker.evaluate((el) => {
    const events: unknown[] = [];
    Object.assign(window, { dateTimeEvents: events });
    for (const name of ["pl-input", "input", "pl-change", "change"])
      el.addEventListener(name, (event) =>
        events.push([
          name,
          event instanceof CustomEvent ? event.detail.value : undefined,
        ]),
      );
  });

  const selected = "2026-11-19T13:30";
  await control.fill(selected);
  await control.blur();
  expect(await picker.evaluate((el: PlDateTimePicker) => el.value)).toBe(
    selected,
  );
  expect(await formValue(page)).toBe(selected);
  expect(
    await page.evaluate(
      () => (window as Window & { dateTimeEvents?: unknown[] }).dateTimeEvents,
    ),
  ).toEqual([
    ["pl-input", selected],
    ["input", undefined],
    ["pl-change", selected],
    ["change", undefined],
  ]);

  await page.getByRole("button", { name: "Reset appointment" }).click();
  await expect(control).toHaveValue("2026-11-18T09:30");
  expect(await formValue(page)).toBe("2026-11-18T09:30");
  await expectAccessible(root);
});

test("the native value rejects time zones and participates in constraint validation", async ({
  page,
}) => {
  await gotoStory(page, story);
  const picker = page.locator("#picker");

  const invalidDateTime = await picker.evaluate((el: PlDateTimePicker) => {
    el.value = "2026-11-18T10:00Z";
    return { value: el.value, missing: el.validity.valueMissing };
  });
  expect(invalidDateTime).toEqual({ value: "", missing: true });
  expect(await formValue(page)).toBe("");

  await input(page).fill("2026-11-21T09:00");
  expect(
    await picker.evaluate((el: PlDateTimePicker) => el.validity.rangeOverflow),
  ).toBe(true);
  expect(
    await picker.evaluate((el: PlDateTimePicker) => el.checkValidity()),
  ).toBe(false);
  await expect(picker.locator("[part=message]")).toBeVisible();

  await picker.evaluate((el: PlDateTimePicker) => {
    el.readonly = true;
  });
  await expect(input(page)).toHaveAttribute("readonly", "");
  expect(
    await picker.evaluate((el: PlDateTimePicker) => el.checkValidity()),
  ).toBe(true);
  expect(await formValue(page)).toBe("2026-11-21T09:00");
});
