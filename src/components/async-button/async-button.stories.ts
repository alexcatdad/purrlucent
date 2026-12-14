import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { expect } from "storybook/test";
import "./async-button.ts";

const meta = {
  title: "Actions/Async Button",
  component: "pl-async-button",
  tags: ["autodocs"],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () =>
    html`<pl-async-button .action=${async () => "saved"}
      >Save draft<span slot="pending">Saving</span
      ><span slot="success">Saved</span
      ><span slot="error">Retry</span></pl-async-button
    >`,
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector("pl-async-button")!;
    const button = host.shadowRoot!.querySelector("pl-button")!;
    await expect(button.disabled).toBe(false);
    await expect(button.busy).toBe(false);
    await expect(
      host
        .shadowRoot!.querySelector("slot")!
        .assignedNodes()[0]
        ?.textContent?.trim(),
    ).toBe("Save draft");
  },
};
