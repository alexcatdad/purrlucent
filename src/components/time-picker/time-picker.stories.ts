import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { playground } from "../../../.storybook/playground.ts";
import "./time-picker.ts";

const meta = {
  title: "Forms/Time Picker",
  component: "pl-time-picker",
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  ...playground({ label: "Start time", size: ["sm", "md", "lg", "xl"] }, [
    "pl-input",
    "pl-change",
  ]),
  render: ({ label, size }) =>
    html`<pl-time-picker size=${size} value="09:30">${label}</pl-time-picker>`,
};

/** Times are required and available at half-hour intervals during business hours. */
export const InForm: Story = {
  render: () => html`
    <form id="form">
      <fieldset id="schedule">
        <legend>Schedule</legend>
        <pl-time-picker
          id="picker"
          name="start"
          value="09:30"
          min="09:00"
          max="17:30"
          step="1800"
          required
          >Start time</pl-time-picker
        >
      </fieldset>
      <button type="reset">Reset schedule</button>
    </form>
  `,
};
