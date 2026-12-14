import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { playground } from "../../../.storybook/playground.ts";
import "../button/button.ts";
import "./chip.ts";

const meta = {
  title: "Actions/Chip",
  component: "pl-chip",
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;

type Story = StoryObj;

const row =
  "display:flex;flex-wrap:wrap;align-items:center;gap:var(--pl-space-3);padding:var(--pl-space-4)";

export const Playground: Story = {
  ...playground(
    {
      label: "Design",
      selectable: true,
      selected: false,
      removable: false,
      disabled: false,
    },
    ["pl-change", "pl-remove"],
  ),
  render: ({ label, selectable, selected, removable, disabled }) =>
    html`<pl-chip
      ?selectable=${selectable}
      ?selected=${selected}
      ?removable=${removable}
      ?disabled=${disabled}
      >${label}</pl-chip
    >`,
};

export const Default: Story = {
  render: () =>
    html`<div style=${row}>
      <pl-chip>Draft</pl-chip>
      <pl-chip selectable>Design</pl-chip>
      <pl-chip selectable selected>Engineering</pl-chip>
      <pl-chip selectable removable disabled>Operations</pl-chip>
    </div>`,
};

const removeChip = (event: Event) => {
  const chip = event.target as HTMLElement;
  const next = chip.nextElementSibling as HTMLElement | null;
  chip.remove();
  // Give focus to the next removal action or the button after the chips.
  const nextAction =
    next?.shadowRoot?.querySelector<HTMLElement>('[part="remove"]');
  (nextAction ?? next)?.focus();
};

/** Applications handle removal and keep focus near the removed chip. */
export const Removable: Story = {
  render: () =>
    html`<div style=${row} @pl-remove=${removeChip}>
      <pl-chip selectable selected removable>Design</pl-chip>
      <pl-chip removable>Engineering</pl-chip>
      <pl-button>Apply filters</pl-button>
    </div>`,
};
