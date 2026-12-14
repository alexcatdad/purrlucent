import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { playground } from "../../../.storybook/playground.ts";
import "./date-time-picker.ts";

const meta = {
  title: "Forms/Date Time Picker",
  component: "pl-date-time-picker",
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  ...playground({ label: "Appointment", size: ["sm", "md", "lg", "xl"] }, [
    "pl-input",
    "pl-change",
  ]),
  render: ({ label, size }) =>
    html`<pl-date-time-picker size=${size} value="2026-11-18T09:30"
      >${label}</pl-date-time-picker
    >`,
};

/** A required local date and time within the appointment window. */
export const InForm: Story = {
  render: () => html`
    <form id="form">
      <label for="picker">Appointment</label>
      <pl-date-time-picker
        id="picker"
        name="appointment"
        value="2026-11-18T09:30"
        min="2026-11-18T09:00"
        max="2026-11-20T17:30"
        step="1800"
        required
      ></pl-date-time-picker>
      <button type="reset">Reset appointment</button>
    </form>
  `,
};
