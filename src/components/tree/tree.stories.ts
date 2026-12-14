import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { playground } from "../../../.storybook/playground.ts";
import type { PlTreeItem } from "./tree.ts";
import "./tree.ts";

const meta = {
  title: "Navigation/Tree",
  component: "pl-tree",
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const items: PlTreeItem[] = [
  {
    value: "projects",
    label: "Projects",
    children: [
      {
        value: "design",
        label: "Design",
        children: [{ value: "logo", label: "Logo" }],
      },
      { value: "roadmap", label: "Roadmap" },
    ],
  },
  {
    value: "archive",
    label: "Archive",
    children: [{ value: "earlier", label: "Earlier releases" }],
  },
  { value: "help", label: "Help" },
];

const render = (expanded: readonly string[] = []) => html`
  <pl-tree
    id="control"
    label="Workspace"
    .items=${items}
    .expanded=${expanded}
  ></pl-tree>
  <button type="button">Workspace settings</button>
`;

export const Playground: Story = {
  ...playground({ label: "Workspace" }, ["pl-change", "pl-toggle"]),
  render: ({ label }) => html`
    <pl-tree label=${label} .items=${items} .expanded=${["projects"]}></pl-tree>
  `,
};

export const Default: Story = { render: () => render() };

/** A visible selected row receives the first tab stop. */
export const Preselected: Story = {
  render: () => html`
    <pl-tree
      id="control"
      label="Workspace"
      .items=${items}
      .expanded=${["projects", "design"]}
      selected="logo"
    ></pl-tree>
  `,
};

export const Rtl: Story = {
  render: () => render(),
  globals: { dir: "rtl" },
};
