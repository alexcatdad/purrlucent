import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { playground } from "../../../.storybook/playground.ts";
import "./fab.ts";

const meta = {
  title: "Actions/Fab",
  component: "pl-fab",
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Playground: Story = {
  ...playground({ label: "Create note", extended: false, disabled: false }, [
    "pl-press",
  ]),
  render: ({ label, extended, disabled }) =>
    html`<pl-fab
      label=${label}
      ?extended=${extended}
      ?disabled=${disabled}
    ></pl-fab>`,
};

export const Default: Story = {
  render: () => html`<pl-fab label="Create note"></pl-fab>`,
};

export const Extended: Story = {
  render: () =>
    html`<pl-fab label="Create note" extended>
      <svg
        slot="icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 4h14v16H5zM8 9h8M8 13h8" />
      </svg>
    </pl-fab>`,
};

export const Disabled: Story = {
  render: () => html`<pl-fab label="Create note" disabled></pl-fab>`,
};
