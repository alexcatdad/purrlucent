import { expect, test } from "bun:test";
import {
  actionForKey,
  prefixMatch,
  survivingFocus,
  visibleItems,
  type PlTreeItem,
} from "./tree-model.ts";

const items: PlTreeItem[] = [
  {
    value: "folder",
    label: "Folder",
    children: [
      {
        value: "album",
        label: "Álbum",
        children: [{ value: "photo", label: "Photo" }],
      },
      { value: "file", label: "File" },
    ],
  },
  { value: "archive", label: "Archive" },
];

test("visible items put every open branch before its descendants", () => {
  const all = visibleItems(items, new Set(["folder", "album"]));
  expect(all.map(({ item, parent }) => [item.value, parent])).toEqual([
    ["folder", undefined],
    ["album", "folder"],
    ["photo", "album"],
    ["file", "folder"],
    ["archive", undefined],
  ]);
  expect(
    visibleItems(items, new Set(["album"])).map(({ item }) => item.value),
  ).toEqual(["folder", "archive"]);
});

test("up, down, Home and End skip collapsed descendants and stop at the ends", () => {
  const expanded = new Set(["folder"]);
  const visible = visibleItems(items, expanded);
  const action = (key: string, current: string) =>
    actionForKey(key, current, visible, expanded, false);
  expect(action("ArrowDown", "album")).toEqual({
    type: "focus",
    value: "file",
  });
  expect(action("ArrowUp", "folder")).toEqual({
    type: "focus",
    value: "folder",
  });
  expect(action("ArrowDown", "archive")).toEqual({
    type: "focus",
    value: "archive",
  });
  expect(action("Home", "file")).toEqual({ type: "focus", value: "folder" });
  expect(action("End", "file")).toEqual({ type: "focus", value: "archive" });
});

test("horizontal arrows expand, enter, collapse and ascend in the reading direction", () => {
  for (const rtl of [false, true]) {
    const forward = rtl ? "ArrowLeft" : "ArrowRight";
    const back = rtl ? "ArrowRight" : "ArrowLeft";
    const expanded = new Set(["folder"]);
    const visible = visibleItems(items, expanded);
    const action = (key: string, current: string) =>
      actionForKey(key, current, visible, expanded, rtl);
    expect(action(forward, "album")).toEqual({
      type: "expand",
      value: "album",
    });
    expect(action(forward, "folder")).toEqual({
      type: "focus",
      value: "album",
    });
    expect(action(back, "folder")).toEqual({
      type: "collapse",
      value: "folder",
    });
    expect(action(back, "file")).toEqual({ type: "focus", value: "folder" });
    expect(action(forward, "file")).toEqual({ type: "focus", value: "file" });
  }
});

test("Enter and Space select the current item", () => {
  const expanded = new Set<string>();
  const visible = visibleItems(items, expanded);
  for (const key of ["Enter", " "])
    expect(actionForKey(key, "archive", visible, expanded, false)).toEqual({
      type: "select",
      value: "archive",
    });
  expect(
    actionForKey("a", "archive", visible, expanded, false),
  ).toBeUndefined();
});

test("collapse and removal retain focus at the nearest visible ancestor", () => {
  const before = visibleItems(items, new Set(["folder", "album"]));
  const after = visibleItems(items, new Set());
  expect(survivingFocus("photo", before, after)).toBe("folder");
  expect(survivingFocus("archive", before, after)).toBe("archive");
  expect(survivingFocus("photo", before, [])).toBeUndefined();
});

test("typeahead ignores case and accents and wraps through visible items only", () => {
  const visible = visibleItems(items, new Set(["folder"]));
  expect(prefixMatch(visible, "folder", "AL", "en")).toBe("album");
  expect(prefixMatch(visible, "album", "a", "en")).toBe("archive");
  expect(prefixMatch(visible, "archive", "a", "en")).toBe("album");
  expect(prefixMatch(visible, "folder", "ph", "en")).toBeUndefined();
});
