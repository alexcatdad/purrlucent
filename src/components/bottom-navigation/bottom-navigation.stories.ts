import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, svg } from "lit";
import { playground } from "../../../.storybook/playground.ts";
import "./bottom-navigation.ts";

const meta = {
  title: "Navigation/Bottom Navigation",
  component: "pl-bottom-navigation",
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;

type Story = StoryObj;

const glyph = (
  d: string,
) => svg`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
  style="inline-size:var(--pl-icon-lg);block-size:var(--pl-icon-lg)">
  <path d=${d} />
</svg>`;

const home = glyph("m3 11 9-7 9 7M5 10v10h14V10M10 20v-6h4v6");
const inbox = glyph("M4 5h16v14H4zM4 13h5l1 2h4l1-2h5");
const profile = glyph(
  "M5 20v-2a7 7 0 0 1 14 0v2M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
);

const example = (label = "Workspace") => html`
  <pl-bottom-navigation label=${label}>
    <a href="#home" aria-current="page">${home} Home</a>
    <a href="#inbox">${inbox} Inbox</a>
    <a href="#profile">${profile} Profile</a>
  </pl-bottom-navigation>
`;

export const Playground: Story = {
  ...playground({ label: "Workspace" }),
  render: ({ label }) => example(label),
};

export const Default: Story = { render: () => example() };

export const Glass: Story = {
  globals: { material: "glass", theme: "dark" },
  render: () => example(),
};
