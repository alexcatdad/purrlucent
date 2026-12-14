import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { expect } from "storybook/test";
import "./image-list.ts";

const meta = {
  title: "Containers/Image List",
  component: "pl-image-list",
  tags: ["autodocs"],
} satisfies Meta;
export default meta;
type Story = StoryObj;
const art = [
  ["Sunrise", "180", "#ffc381", "#ab4741"],
  ["Bay", "260", "#9ed5e4", "#196082"],
  ["Dusk", "210", "#a58bcd", "#524187"],
  ["Grove", "310", "#bbdc96", "#347364"],
  ["Foothills", "220", "#e7bbab", "#8d574e"],
  ["Snow", "170", "#c5e1fc", "#4775aa"],
] as const;
const images = () =>
  art.map(([title, height, sky, hills]) => {
    const image = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="${height}" viewBox="0 0 300 ${height}"><rect width="300" height="100%" fill="${sky}"/><circle cx="185" cy="68" r="32" fill="#fff5c9"/><path d="M0 125Q90 26 180 140T320 85V330H0Z" fill="${hills}"/><path d="M0 145Q100 220 310 94V330H0Z" fill="#19263c" opacity=".35"/></svg>`;
    return html`<img
      width="300"
      height=${height}
      alt=${title}
      src="${"data:image/svg+xml," + encodeURIComponent(image)}/"
    />`;
  });
export const Default: Story = {
  render: () =>
    html`<pl-image-list style="max-inline-size:calc(var(--pl-spacing)*160)"
      >${images()}</pl-image-list
    >`,
  play: async ({ canvasElement }) => {
    const images = canvasElement.querySelectorAll("img");
    await expect(images).toHaveLength(6);
    await expect(images[0]).toHaveAccessibleName("Sunrise");
  },
};
export const Rtl: Story = { ...Default, globals: { dir: "rtl" } };
export const Landscape: Story = {
  render: () =>
    html`<pl-image-list
      style="--pl-image-list-ratio: 16/9; --pl-image-list-min: calc(var(--pl-spacing)*56)"
      >${images()}</pl-image-list
    >`,
};
