import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { expect } from "storybook/test";
import "./timeline.ts";

const meta = {
  title: "Data/Timeline",
  component: "pl-timeline",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <pl-timeline label="Order history">
      <pl-timeline-event
        heading="Order received"
        datetime="2026-04-03T09:30:00Z"
        time="Apr 3, 9:30 AM UTC"
      >
        The warehouse confirmed the order.
      </pl-timeline-event>
      <pl-timeline-event
        heading="Shipped"
        datetime="2026-04-04T15:40:00Z"
        time="Apr 4, 3:40 PM UTC"
      >
        <a href="#tracking">Track the package</a>
      </pl-timeline-event>
      <pl-timeline-event heading="Delivered" datetime="2026-04-06" time="Apr 6">
        The courier left the package at reception.
      </pl-timeline-event>
    </pl-timeline>
  `,
  play: async ({ canvasElement }) => {
    const timeline = canvasElement.querySelector("pl-timeline")!;
    const first = timeline.querySelector("pl-timeline-event")!;
    await Promise.all([timeline.updateComplete, first.updateComplete]);
    await expect(timeline.shadowRoot!.querySelector("ol")).toHaveAccessibleName(
      "Order history",
    );
    const time = first.shadowRoot!.querySelector("time");
    await expect(time).toHaveAttribute("datetime", "2026-04-03T09:30:00Z");
    await expect(time).toHaveTextContent("Apr 3, 9:30 AM UTC");
  },
};

export const Rtl: Story = {
  render: () => html`
    <pl-timeline label="سجل الطلب">
      <pl-timeline-event
        heading="تم استلام الطلب"
        datetime="2026-04-03"
        time="٣ أبريل"
      >
        أكد المستودع الطلب.
      </pl-timeline-event>
      <pl-timeline-event
        heading="تم الشحن"
        datetime="2026-04-04"
        time="٤ أبريل"
      >
        <a href="#tracking">تتبع الشحنة</a>
      </pl-timeline-event>
    </pl-timeline>
  `,
  globals: { dir: "rtl" },
};
