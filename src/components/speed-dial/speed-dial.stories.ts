import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { playground } from "../../../.storybook/playground.ts";
import "../button/button.ts";
import "./speed-dial.ts";

const meta = {
  title: "Actions/Speed Dial",
  component: "pl-speed-dial",
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;

type Story = StoryObj;

const record = (event: Event) => {
  const action = event.currentTarget as HTMLElement;
  action.closest("section")!.querySelector("output")!.value =
    action.textContent!.trim();
};

const example = (label = "Create", open = false) =>
  html` <section
    style="display:grid;min-block-size:calc(var(--pl-spacing) * 70);grid-template-rows:auto 1fr auto;justify-items:start;padding:var(--pl-space-4);gap:var(--pl-space-2)"
  >
    <pl-button variant="ghost" @click=${record}>Refresh workspace</pl-button>
    <output aria-label="Last action"></output>
    <pl-speed-dial label=${label} ?open=${open} style="justify-self:end">
      <button type="button" @click=${record}>New note</button>
      <button type="button" @click=${record}>New project</button>
      <button type="button" disabled>Import from template</button>
    </pl-speed-dial>
  </section>`;

export const Playground: Story = {
  ...playground({ label: "Create", open: false }, ["pl-toggle"]),
  render: ({ label, open }) => example(label, open),
};

export const Default: Story = { render: () => example() };

export const Open: Story = { render: () => example("Create", true) };
