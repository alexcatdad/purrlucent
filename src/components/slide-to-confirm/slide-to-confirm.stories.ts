import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { expect, userEvent, waitFor } from "storybook/test";
import "./slide-to-confirm.ts";

const meta = {
  title: "Forms/Slide To Confirm",
  component: "pl-slide-to-confirm",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj;

const record = (event: CustomEvent<{ source: string }>) => {
  const component = event.currentTarget as HTMLElement;
  const count = Number(component.dataset.confirmations ?? 0) + 1;
  component.dataset.confirmations = String(count);
  component.dataset.source = event.detail.source;
  component.nextElementSibling!.textContent = `Confirmed (${count})`;
};

export const Default: Story = {
  render: () => html`
    <pl-slide-to-confirm
      label="Slide to publish"
      @pl-confirm=${record}
    ></pl-slide-to-confirm>
    <output>Waiting for confirmation</output>
  `,
};

export const Destructive: Story = {
  render: () => html`
    <pl-slide-to-confirm
      destructive
      label="Slide to delete workspace"
      confirm-label="Delete workspace"
      @pl-confirm=${record}
    ></pl-slide-to-confirm>
    <output>Waiting for confirmation</output>
  `,
};

export const WithoutDragging: Story = {
  ...Destructive,
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector("pl-slide-to-confirm")!;
    await component.updateComplete;
    await userEvent.click(
      component.shadowRoot!.querySelector('[part="alternative"]')!,
    );
    await waitFor(() => {
      expect(component.shadowRoot!.activeElement).toHaveAttribute(
        "part",
        "cancel",
      );
    });
    await expect(component).not.toHaveAttribute("data-confirmations");
    await userEvent.click(
      component.shadowRoot!.querySelector('[part="confirm"]')!,
    );
    await expect(component).toHaveAttribute("data-confirmations", "1");
    await expect(component).toHaveAttribute("data-source", "button");
  },
};

export const Disabled: Story = {
  render: () => html`
    <pl-slide-to-confirm disabled @pl-confirm=${record}></pl-slide-to-confirm>
    <output>Waiting for confirmation</output>
  `,
};

export const Rtl: Story = {
  render: () => html`
    <pl-slide-to-confirm
      label="اسحب للتأكيد"
      alternative-label="تأكيد دون سحب"
      confirm-label="تأكيد"
      cancel-label="إلغاء"
      @pl-confirm=${record}
    ></pl-slide-to-confirm>
    <output></output>
  `,
  globals: { dir: "rtl" },
};
