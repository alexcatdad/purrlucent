import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { expect } from "storybook/test";
import "./icon.ts";

const meta = {
  title: "Text/Icon",
  component: "pl-icon",
  tags: ["autodocs"],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () =>
    html`<pl-icon name="back"></pl-icon> Back
      <pl-icon name="success" label="Saved" size="lg"></pl-icon>
      <pl-icon label="Add"
        ><svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 4v16M4 12h16" /></svg
      ></pl-icon>`,
  play: async ({ canvasElement }) => {
    const [back, saved] = canvasElement.querySelectorAll("pl-icon");
    await expect(back!.shadowRoot!.querySelector("span")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await expect(saved!.shadowRoot!.querySelector("span")).toHaveAccessibleName(
      "Saved",
    );
  },
};
export const Rtl: Story = { ...Default, globals: { dir: "rtl" } };
