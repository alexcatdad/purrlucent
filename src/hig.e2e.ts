import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { contrast, resolveColors } from "../e2e/helpers/color.ts";
import { gotoStory } from "../e2e/helpers/story.ts";

test("controls retain their role and name while keyboard actions change state", async ({
  page,
}) => {
  for (const [story, role, name, attribute, key] of [
    ["forms-checkbox--default", "checkbox", "Recents", "aria-checked", "Space"],
    ["forms-switch--default", "switch", "Wi-Fi", "aria-checked", "Space"],
    ["actions-toggle--default", "button", "Favorite", "aria-pressed", "Space"],
    [
      "forms-select--preselected",
      "combobox",
      "Apple variety",
      "aria-expanded",
      "Enter",
    ],
  ] as const) {
    const root = await gotoStory(page, story);
    const control = root.getByRole(role, { name, exact: true });
    await expect(control).toHaveAttribute(attribute, "false");
    await control.focus();
    await page.keyboard.press(key);
    await expect(control).toHaveAttribute(attribute, "true");
    await page.keyboard.press(role === "combobox" ? "Escape" : key);
    await expect(control).toHaveAttribute(attribute, "false");
    await expect(control).toBeFocused();
  }
});

test("icons and labels scale together without clipping or overlap at 200 percent", async ({
  page,
}) => {
  const root = await gotoStory(page, "actions-button--sizes");
  const controls = root.locator("pl-button:not([icon])");
  await expect(controls).toHaveCount(4);
  const measure = () =>
    controls.evaluateAll((buttons) =>
      buttons.map((button) => {
        const icon = button.querySelector("svg")!.getBoundingClientRect();
        const box = button.getBoundingClientRect();
        const text = Array.from(button.childNodes).find(
          (n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim(),
        )!;
        const range = document.createRange();
        range.selectNodeContents(text);
        const label = range.getBoundingClientRect();
        return {
          width: icon.width,
          height: icon.height,
          font: parseFloat(getComputedStyle(button).fontSize),
          overlap:
            Math.min(icon.right, label.right) - Math.max(icon.left, label.left),
          clipped: [icon, label].some(
            (r) =>
              r.left < box.left - 1 ||
              r.right > box.right + 1 ||
              r.top < box.top - 1 ||
              r.bottom > box.bottom + 1,
          ),
        };
      }),
    );
  const before = await measure();
  await page.addStyleTag({ content: "html {font-size:200% !important}" });
  for (const [i, after] of (await measure()).entries()) {
    for (const key of ["width", "height", "font"] as const) {
      expect(before[i]![key]).toBeGreaterThan(0);
      expect(after[key]).toBeCloseTo(before[i]![key] * 2, 0);
    }
    expect(after.clipped).toBe(false);
    expect(after.overlap).toBeLessThanOrEqual(0);
  }
});

test("enlarged prose stays readable without truncation or overlapping blocks", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const root = await gotoStory(page, "foundations-typography--default");
  const blocks = root.locator("#prose > :is(h1,h2,h3,h4,h5,h6,p)");
  await expect(blocks.first()).toBeVisible();
  for (const zoom of [100, 150, 200]) {
    await page.addStyleTag({ content: `html {font-size:${zoom}% !important}` });
    const failures = await blocks.evaluateAll((nodes) => {
      let bottom = -Infinity;
      return nodes
        .filter((node) => {
          const box = node.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(node);
          const overlaps = box.top < bottom - 1;
          bottom = box.bottom;
          return (
            overlaps ||
            node.scrollWidth > node.clientWidth + 1 ||
            node.scrollHeight > node.clientHeight + 1 ||
            Array.from(range.getClientRects()).some(
              (r) => r.left < box.left - 1 || r.right > box.right + 1,
            )
          );
        })
        .map((n) => n.textContent);
    });
    expect(failures).toEqual([]);
  }
});

test("sRGB fallbacks keep text and marks distinct without relative colors", async ({
  page,
}) => {
  // Exercise the shipped base declarations even in engines with relative colors.
  const css = readFileSync("src/tokens/tokens.css", "utf8")
    .replace(/^@import.*$/m, "")
    .replaceAll(
      "@supports (color: oklch(from red l c h))",
      "@supports (color: unsupported-color)",
    );
  await page.setContent("<!doctype html><html><body></body></html>");
  await page.addStyleTag({ content: css });
  for (const colorScheme of ["light", "dark"] as const) {
    for (const preference of ["no-preference", "more"] as const) {
      await page.emulateMedia({ colorScheme, contrast: preference });
      const colors = await resolveColors(page, {
        bg: "var(--pl-color-background)",
        text: "var(--pl-color-accent-text)",
        mark: "var(--pl-color-accent-mark)",
        ring: "var(--pl-material-ring)",
      });
      expect(contrast(colors.text!, colors.bg!)).toBeGreaterThanOrEqual(4.5);
      for (const token of ["mark", "ring"])
        expect(contrast(colors[token]!, colors.bg!)).toBeGreaterThanOrEqual(3);
      expect(
        await page.evaluate(() =>
          getComputedStyle(document.documentElement).getPropertyValue(
            "--pl-color-accent-text",
          ),
        ),
      ).toContain("color-mix(in srgb");
    }
  }
});
