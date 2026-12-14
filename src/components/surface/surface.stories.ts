import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { expect } from "storybook/test";
import "./surface.ts";

const meta = {
  title: "Containers/Surface",
  component: "pl-surface",
  tags: ["autodocs"],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () =>
    html`<pl-surface style="padding:var(--pl-space-4)"
      >Review the draft before sending.</pl-surface
    >`,
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector("pl-surface")!;
    await expect(el).toHaveTextContent("Review the draft");
    await expect(el).not.toHaveAttribute("raised");
  },
};
export const Glass: Story = {
  globals: { material: "glass" },
  render: () =>
    html`<pl-surface raised style="padding:var(--pl-space-4)"
      >Saved to drafts</pl-surface
    >`,
};
