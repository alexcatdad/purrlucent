import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { expect } from "storybook/test";
import "./rating.ts";

const meta = {
  title: "Forms/Rating",
  component: "pl-rating",
  tags: ["autodocs"],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () =>
    html`<form>
      <pl-rating label="Service quality" name="quality" value="3"></pl-rating>
    </form>`,
  play: async ({ canvasElement }) => {
    const rating = canvasElement.querySelector("pl-rating")!;
    await expect(rating.shadowRoot!.querySelectorAll("input")).toHaveLength(5);
    await expect(
      rating.shadowRoot!.querySelector('input[value="3"]'),
    ).toBeChecked();
  },
};
export const Disabled: Story = {
  render: () =>
    html`<pl-rating label="Delivery" value="2" max="4" disabled></pl-rating>`,
};
export const Rtl: Story = { ...Default, globals: { dir: "rtl" } };
