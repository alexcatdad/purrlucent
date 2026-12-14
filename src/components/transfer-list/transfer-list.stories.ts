import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { expect, userEvent, waitFor } from "storybook/test";
import "./transfer-list.ts";
import type { TransferOption } from "./transfer-list.ts";

const meta = {
  title: "Forms/Transfer List",
  component: "pl-transfer-list",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj;

const people: TransferOption[] = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "annie", label: "Annie Easley", disabled: true },
  { value: "grace", label: "Grace Hopper" },
  { value: "katherine", label: "Katherine Johnson", disabled: true },
  { value: "mary", label: "Mary Jackson" },
];

const team = (disabled = false) => html`
  <pl-transfer-list
    label="Project team"
    available-label="Available people"
    selected-label="Team members"
    add-label="Add to team"
    remove-label="Remove from team"
    .options=${people}
    .value=${["grace", "katherine"]}
    ?disabled=${disabled}
  ></pl-transfer-list>
`;

export const Default: Story = { render: () => team() };

export const MoveAndReturn: Story = {
  render: () => team(),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector("pl-transfer-list")!;
    await component.updateComplete;
    const available =
      component.shadowRoot!.querySelector<HTMLSelectElement>("#available")!;
    const selected =
      component.shadowRoot!.querySelector<HTMLSelectElement>("#selected")!;
    const add = component.shadowRoot!.querySelector('pl-button[part="add"]')!;
    const remove = component.shadowRoot!.querySelector(
      'pl-button[part="remove"]',
    )!;
    await expect(available).toHaveAccessibleName("Available people");
    await expect(selected).toHaveAccessibleName("Team members");
    await userEvent.selectOptions(available, ["ada", "mary"]);
    await userEvent.click(add);
    await waitFor(() => {
      expect(component.value).toEqual(["ada", "grace", "katherine", "mary"]);
      expect(component.shadowRoot!.activeElement).toBe(selected);
    });
    await userEvent.click(remove);
    await waitFor(() => {
      expect(component.value).toEqual(["grace", "katherine"]);
      expect(component.shadowRoot!.activeElement).toBe(available);
    });
  },
};

export const Disabled: Story = { render: () => team(true) };

export const Rtl: Story = {
  render: () => html`
    <pl-transfer-list
      label="فريق المشروع"
      available-label="الأشخاص المتاحون"
      selected-label="أعضاء الفريق"
      add-label="إضافة إلى الفريق"
      remove-label="إزالة من الفريق"
      .options=${[
        { value: "ali", label: "علي" },
        { value: "maryam", label: "مريم" },
        { value: "layla", label: "ليلى" },
      ]}
      .value=${["maryam"]}
    ></pl-transfer-list>
  `,
  globals: { dir: "rtl" },
};
