import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";
import { playground } from "../../../.storybook/playground.ts";
import "./link.ts";

const meta = {
  title: "Text/Link",
  component: "pl-link",
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Playground: Story = {
  ...playground({ label: "Read the guide", href: "#guide" }),
  render: ({ label, href }) =>
    html`<pl-link href=${href || nothing}>${label}</pl-link>`,
};

export const Default: Story = {
  render: () => html`
    <p>For more detail, <pl-link href="#guide">read the guide</pl-link>.</p>
    <h2 id="guide">Guide</h2>
  `,
};

export const Destinations: Story = {
  render: () => html`
    <ul>
      <li>
        <pl-link
          href="https://alexcatdad.github.io/purrlucent/"
          target="_blank"
          rel="noopener"
          >Open Purrlucent in a new tab</pl-link
        >
      </li>
      <li>
        <pl-link href="data:text/plain,Project%20notes" download="notes.txt"
          >Download project notes</pl-link
        >
      </li>
      <li><pl-link>Release notes</pl-link></li>
    </ul>
  `,
};
