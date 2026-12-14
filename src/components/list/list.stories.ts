import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { expect, waitFor } from "storybook/test";
import "../button/button.ts";
import "./list.ts";

const meta = {
  title: "Cards & Lists/List",
  component: "pl-list",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <pl-list label="Documents">
      <pl-item href="#budget">
        <span slot="title">Budget</span>
        <span slot="description">Updated today</span>
        <pl-button slot="actions">Share budget</pl-button>
      </pl-item>
      <pl-item href="#roadmap">
        <span slot="title">Roadmap</span>
        <span slot="description">Updated yesterday</span>
      </pl-item>
    </pl-list>
  `,
};

export const Grouped: Story = {
  render: () => html`
    <pl-list label="Files">
      <pl-list-group heading="Recent" level="2">
        <pl-item href="#budget"><span slot="title">Budget</span></pl-item>
        <pl-item href="#roadmap"><span slot="title">Roadmap</span></pl-item>
      </pl-list-group>
      <pl-list-group heading="Shared" level="2">
        <pl-item href="#notes"><span slot="title">Meeting notes</span></pl-item>
      </pl-list-group>
    </pl-list>
  `,
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector("pl-list-group")!;
    await group.updateComplete;
    const heading = group.shadowRoot!.querySelector('[part="heading"]')!;
    const list = group.shadowRoot!.querySelector('[part="list"]')!;
    await expect(heading).toHaveTextContent("Recent");
    await expect(list).toHaveAccessibleName("Recent");
    await waitFor(() => {
      expect(group.querySelectorAll('pl-item[role="listitem"]')).toHaveLength(
        2,
      );
    });
  },
};

export const Rtl: Story = {
  render: () => html`
    <pl-list label="المستندات">
      <pl-list-group heading="الأخيرة" level="2">
        <pl-item href="#budget">
          <span slot="title">الميزانية</span>
          <span slot="description">تم التحديث اليوم</span>
          <pl-button slot="actions">مشاركة</pl-button>
        </pl-item>
      </pl-list-group>
    </pl-list>
  `,
  globals: { dir: "rtl" },
};
