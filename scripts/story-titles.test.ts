import { expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { STORY_GROUPS } from "../.storybook/groups";
import config from "../.storybook/main";

const placement: Record<string, readonly string[]> = {
  "Starter kits": [],
  Foundations: [
    "Tokens",
    "Typography",
    "Surfaces",
    "Density",
    "Interaction",
    "Localization",
  ],
  Actions: [
    "Speed Dial",
    "Fab",
    "Async Button",
    "Chip",
    "Button",
    "Button Group",
    "Toggle",
    "Toggle Group",
  ],
  Forms: [
    "Rating",
    "Date Time Picker",
    "Time Picker",
    "Field",
    "Input",
    "Input Group",
    "Input OTP",
    "File Input",
    "Text Area",
    "Number Field",
    "Select",
    "Transfer List",
    "Combobox",
    "Checkbox",
    "Radio Group",
    "Switch",
    "Slider",
    "Slide To Confirm",
    "Date Picker",
    "Calendar",
    "Month Range Picker",
  ],
  Text: ["Link", "Icon", "Badge", "Kbd", "Marker"],
  Navigation: [
    "Tree",
    "Bottom Navigation",
    "Sidebar",
    "Toolbar",
    "Navigation Menu",
    "Tabs",
    "Breadcrumb",
    "Pagination",
    "Step Indicator",
  ],
  Menus: ["Menu", "Context Menu", "Menubar", "Command"],
  Dialogs: ["Dialog", "Drawer", "Popover", "Hover Card", "Tooltip"],
  Feedback: [
    "Toast",
    "Banner",
    "Progress",
    "Spinner",
    "Skeleton",
    "Empty",
    "Error Summary",
  ],
  "Cards & Lists": ["List", "Card", "Item", "Avatar", "Attachment"],
  Containers: [
    "Image List",
    "Masonry",
    "Surface",
    "Accordion",
    "Collapsible",
    "Carousel",
    "Separator",
    "Scroll Area",
    "Resizable",
    "Aspect Ratio",
  ],
  Data: ["Timeline", "Table", "Data Table", "Chart"],
  "AI & Chat": ["Prompt Input", "Message", "Bubble", "Message Scroller"],
  Patterns: ["Chat", "Dashboard", "Mail", "Settings", "Sign-in"],
};

const titles = (readdirSync("src", { recursive: true }) as string[])
  .filter((file) => file.endsWith(".stories.ts"))
  .map((file) => {
    const source = readFileSync(`src/${file}`, "utf8");
    const match = /^(?:const meta = \{|\s*)\s*title: "([^"]+)"/m.exec(source);
    const title = match?.[1];
    if (!title) throw new Error(`no meta title in ${file}`);
    return title;
  })
  .sort();

test('component story titles are "<group>/<Name>"', () => {
  for (const title of titles) {
    if (title === "Starter kits") continue;
    const parts = title.split("/");
    expect(parts, title).toHaveLength(2);
    const [group = "", name = ""] = parts;
    expect(STORY_GROUPS as readonly string[], title).toContain(group);
    expect(name, title).toMatch(/^[A-Z0-9][\w&-]*( [A-Z0-9][\w&-]*)*$/);
  }
});

test("the component placement matches the design", () => {
  const expected = Object.entries(placement)
    .flatMap(([group, names]) => names.map((name) => `${group}/${name}`))
    .concat("Starter kits")
    .sort();
  expect(titles).toEqual(expected);
});

test("Storybook sorts the sidebar by STORY_GROUPS", () => {
  expect(config.storySorts).toEqual([{ order: [...STORY_GROUPS] }]);
});

test("the placement lists every group in sidebar order", () => {
  expect(Object.keys(placement)).toEqual([...STORY_GROUPS]);
});
