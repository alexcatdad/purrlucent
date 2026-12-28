import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { count, cssOf } from "./style-check.ts";

const files = (pattern: string) => [...new Bun.Glob(pattern).scanSync()].sort();
const read = (file: string) => readFileSync(file, "utf8");

test("inline glyphs use scalable SVG view boxes and no embedded images", () => {
  let glyphs = 0;
  for (const file of files("src/{behaviors,components}/**/*.ts")) {
    if (/\.(?:e2e|stories|test)\.ts$/.test(file)) continue;
    const svgs = [
      ...read(file).matchAll(/<svg\b([^>]*)>([\s\S]*?)<\/svg\s*>/g),
    ];
    for (const [, attrs, contents] of svgs) {
      expect(attrs, file).toMatch(/\bviewBox="/);
      expect(contents, file).not.toMatch(/<image\b/);
    }
    glyphs += svgs.length;
  }
  expect(glyphs).toBeGreaterThan(0);
});

test("component CSS has no hard-coded color literals", () => {
  const styles = files("src/components/**/*.css.ts");
  expect(styles.length).toBeGreaterThan(0);
  for (const file of styles)
    expect(count(cssOf(file, read(file))).colors, file).toBe(0);
});

test("library CSS has no explicit font weights below regular", () => {
  for (const file of files("src/**/*.{css,css.ts}")) {
    const css = cssOf(file, read(file));
    expect(css, file).not.toMatch(
      /(?:^|[;{])\s*font(?:-weight)?:[^;/{}]*?(?<=[\s:])(?:lighter|(?:[1-9]\d?|[1-3]\d{2})(?:\.\d+)?)(?=[\s!;/}]|$)/i,
    );
  }
});

test("type tokens use system fallbacks and the library ships no font assets", () => {
  const tokens = read("src/tokens/tokens.css");
  expect(tokens).toMatch(/--pl-font-sans:[^;]*\bsystem-ui\b/);
  expect(tokens).toMatch(/--pl-font-mono:\s*monospace;/);
  expect(files("src/**/*.{woff,woff2,otf,ttf}")).toEqual([]);
  for (const file of files("src/**/*.{css,css.ts}"))
    expect(cssOf(file, read(file)), file).not.toContain("@font-face");
});

test("component fonts use shared weights and type metrics", () => {
  const tokens = read("src/tokens/tokens.css");
  for (const [i, name] of ["regular", "medium", "semibold", "bold"].entries())
    expect(tokens).toContain(`--pl-weight-${name}: ${400 + i * 100};`);
  for (const file of files("src/{components,typography}/**/*.css.ts")) {
    const css = cssOf(file, read(file));
    for (const [, value] of css.matchAll(/\bfont(?:-weight)?:\s*([^;]+)/g)) {
      if (value === "inherit") continue;
      expect(value, file).toMatch(/^var\(--pl-(?:weight-|table-)/);
      if (value!.includes("--pl-font-sans")) {
        expect(value, file).toMatch(/var\(--(?:pl-text-|_(?:head-)?text)/);
        expect(value, file).toMatch(
          /\/\s*(?:1\s|var\(--(?:pl-leading-|pl-text-|_(?:head-)?leading))/,
        );
      }
    }
  }
});

test("component text uses adaptive label tokens or system colors", () => {
  for (const file of files("src/components/**/*.css.ts")) {
    const css = cssOf(file, read(file));
    for (const [, color] of css.matchAll(/(?:^|[;{])\s*color:\s*([^;]+)/gm)) {
      expect(color, file).toMatch(
        /^(?:inherit|currentColor|(?:ActiveText|ButtonText|CanvasText|Canvas|FieldText|GrayText|HighlightText|Highlight|LinkText)|var\(--_|var\(--pl-color-[\w-]*(?:foreground|text)\)|light-dark\(|color-mix\()/,
      );
      // Direct palette references are allowed only as an explicit light/dark pair.
      if (!color!.includes("light-dark("))
        expect(color, file).not.toMatch(
          /var\(--pl-color-(?:paper|ink|hot-pink)\)/,
        );
    }
  }
});

test("repeating animations avoid rapid cycles and flashing keyframes", () => {
  const tokens =
    read("src/tokens/tokens.css") + read("src/tokens/texture-paint.css");
  let loops = 0;
  for (const file of files("src/**/*.{css,css.ts}")) {
    const css = cssOf(file, read(file));
    for (const [, animation] of css.matchAll(
      /(?:^|[;{])\s*animation:\s*([^;]+);/gm,
    )) {
      if (!animation!.includes("infinite")) continue;
      loops++;
      const [, name, token, multiplier] =
        animation!.match(
          /^(pl-[\w-]+)\s+(?:calc\()?var\((--pl-[\w-]+)\)(?:\s*\*\s*([\d.]+))?\)?\s+linear\s+infinite$/,
        ) ?? [];
      expect(name, file).toBeDefined();
      const [, duration, unit] =
        tokens.match(new RegExp(token + ":\\s*([\\d.]+)(ms|s);")) ?? [];
      const ms =
        Number(duration) * (unit === "s" ? 1000 : 1) * Number(multiplier ?? 1);
      expect(ms, file).toBeGreaterThan(1000 / 3);
      const frames = css
        .split("@keyframes " + name + " {")[1]
        ?.split(/\}\s*\}/)[0];
      expect(frames, file).toBeDefined();
      for (const [, property] of frames!.matchAll(/([\w-]+)\s*:/g))
        expect(
          [
            "translate",
            "rotate",
            "mask-position",
            "background-position",
            "--pl-texture-phase",
          ],
          file,
        ).toContain(property!);
      expect(frames, file).not.toMatch(/\d+%\s*\{/);
      expect(
        css.includes("prefers-reduced-motion") ||
          tokens.includes(token + ": 0s;"),
        file,
      ).toBe(true);
    }
  }
  expect(loops).toBeGreaterThanOrEqual(6);
});
