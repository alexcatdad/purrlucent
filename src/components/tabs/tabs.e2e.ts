import { expect, test, type Locator, type Page } from "@playwright/test";
import {
  expectAccessible,
  expectNoOverflowAtTextZoom,
  spokenPhrases,
} from "../../../e2e/helpers/a11y.ts";
import { gotoStory } from "../../../e2e/helpers/story.ts";

const story = "navigation-tabs--default";

const selectedValue = (page: Page) =>
  page.locator("#control").evaluate((el) => (el as HTMLInputElement).value);

const open = async (page: Page, id = story, globals = "") => {
  const root = await gotoStory(page, id, globals);
  await expect(page.locator("pl-tab[selected]")).toHaveCount(1);
  return root;
};

const tab = (page: Page, name: string) => page.getByRole("tab", { name });

test("aria snapshot", async ({ page }) => {
  const root = await open(page);
  await expect(root).toMatchAriaSnapshot(`
    - tablist "Account":
      - tab "Profile" [selected]
      - tab "Security"
      - tab "Billing"
    - tabpanel "Profile": Your name and photo.
  `);
});

test("Tab enters on the selected tab, arrows move and select, and wrap", async ({
  page,
}) => {
  await open(page, "navigation-tabs--preselected");
  await page.keyboard.press("Tab");
  await expect(tab(page, "Billing")).toBeFocused();
  await page.keyboard.press("ArrowRight"); // wraps to the first
  await expect(tab(page, "Profile")).toBeFocused();
  expect(await selectedValue(page)).toBe("profile");
  await expect(page.getByRole("tabpanel")).toHaveText("Your name and photo.");
  await page.keyboard.press("ArrowLeft"); // wraps to the last
  expect(await selectedValue(page)).toBe("billing");
  await page.keyboard.press("Home");
  expect(await selectedValue(page)).toBe("profile");
  await page.keyboard.press("End");
  expect(await selectedValue(page)).toBe("billing");
});

test("only the selected tab is a tab stop, and Tab moves on to the panel", async ({
  page,
}) => {
  await open(page);
  await page.keyboard.press("Tab");
  await expect(tab(page, "Profile")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("tabpanel")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(tab(page, "Profile")).toBeFocused();
});

test("a click selects a tab and shows only its panel", async ({ page }) => {
  await open(page);
  await tab(page, "Security").click();
  await expect(tab(page, "Security")).toHaveAttribute("aria-selected", "true");
  await expect(tab(page, "Profile")).toHaveAttribute("aria-selected", "false");
  await expect(page.getByRole("tabpanel")).toHaveText("Password and sign-in.");
  await expect(page.locator("pl-tab-panel:not([hidden])")).toHaveCount(1);
});

test("the tab and its panel name each other", async ({ page }) => {
  await open(page);
  const ids = await page.evaluate(() => {
    const t = document.querySelector("pl-tab[selected]")!;
    const p = document.querySelector("pl-tab-panel:not([hidden])")!;
    return [
      t.getAttribute("aria-controls") === p.id,
      p.getAttribute("aria-labelledby") === t.id,
    ];
  });
  expect(ids).toEqual([true, true]);
});

test("a user selection fires pl-change once with the value, then input and change", async ({
  page,
}) => {
  await open(page);
  await page.locator("#control").evaluate((el) => {
    const log: string[] = [];
    (window as unknown as { log: string[] }).log = log;
    el.addEventListener("pl-change", (e) =>
      log.push(
        `pl-change:${(e as CustomEvent<{ value: string }>).detail.value}`,
      ),
    );
    el.addEventListener("input", () => log.push("input"));
    el.addEventListener("change", () => log.push("change"));
  });
  await tab(page, "Security").click();
  await tab(page, "Security").click();
  expect(
    await page.evaluate(() => (window as unknown as { log: string[] }).log),
  ).toEqual(["pl-change:security", "input", "change"]);
});

test("a programmatic value change moves the selection without pl-change", async ({
  page,
}) => {
  await open(page);
  const changes = await page.locator("#control").evaluate(async (el) => {
    let count = 0;
    el.addEventListener("pl-change", () => count++);
    (el as HTMLInputElement).value = "billing";
    await (el as unknown as { updateComplete: Promise<boolean> })
      .updateComplete;
    return count;
  });
  expect(changes).toBe(0);
  await expect(tab(page, "Billing")).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toHaveText("Plan and invoices.");
});

test("a value no tab has selects the first tab", async ({ page }) => {
  await open(page);
  await page.locator("#control").evaluate((el) => {
    (el as HTMLInputElement).value = "nonsense";
  });
  await expect.poll(() => selectedValue(page)).toBe("profile");
});

test("a disabled tab is skipped by arrows and ignores clicks", async ({
  page,
}) => {
  await open(page, "navigation-tabs--disabled-tab");
  await expect(tab(page, "Security")).toBeDisabled();
  await page.keyboard.press("Tab");
  await expect(tab(page, "Profile")).toBeFocused();
  await page.keyboard.press("ArrowRight"); // skips Security
  await expect(tab(page, "Billing")).toBeFocused();
  expect(await selectedValue(page)).toBe("billing");
  // Last: a click moves where the next Tab starts from.
  await tab(page, "Security").click({ force: true });
  expect(await selectedValue(page)).toBe("billing");
});

test("vertical tabs move with Up and Down, not Left and Right", async ({
  page,
}) => {
  await open(page, "navigation-tabs--vertical");
  await expect(page.getByRole("tablist")).toHaveAttribute(
    "aria-orientation",
    "vertical",
  );
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  expect(await selectedValue(page)).toBe("profile");
  await page.keyboard.press("ArrowDown");
  expect(await selectedValue(page)).toBe("security");
  await page.keyboard.press("ArrowUp");
  expect(await selectedValue(page)).toBe("profile");
  const [first, second] = await Promise.all(
    ["Profile", "Security"].map((name) => tab(page, name).boundingBox()),
  );
  expect(second!.y).toBeGreaterThan(first!.y);
});

test("under rtl, ArrowLeft selects the next tab and ArrowRight the previous", async ({
  page,
}) => {
  await open(page, "navigation-tabs--rtl");
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowLeft");
  expect(await selectedValue(page)).toBe("security");
  await page.keyboard.press("ArrowRight");
  expect(await selectedValue(page)).toBe("profile");
  const [profile, billing] = await Promise.all(
    ["Profile", "Billing"].map((name) => tab(page, name).boundingBox()),
  );
  expect(profile!.x).toBeGreaterThan(billing!.x);
});

test("the selected tab stays visible under forced colors", async ({ page }) => {
  await open(page);
  await page.emulateMedia({ forcedColors: "active" });
  const background = (name: string) =>
    tab(page, name).evaluate((el) => getComputedStyle(el).backgroundColor);
  const highlight = await page.evaluate(() => {
    const probe = document.body.appendChild(document.createElement("div"));
    probe.style.cssText = "background: Highlight; forced-color-adjust: none";
    const color = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return color;
  });
  await expect.poll(() => background("Profile")).toBe(highlight);
  expect(await background("Security")).not.toBe(highlight);
});

test("the indicator does not animate under reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  const duration = await tab(page, "Profile").evaluate(
    (el) => getComputedStyle(el, "::after").transitionDuration,
  );
  expect(duration).toBe("0s");
});

test.describe("coarse pointer on a wide screen", () => {
  test.use({ viewport: { width: 1440, height: 900 }, hasTouch: true });

  test("a coarse pointer keeps each tab at 44 by 44", async ({ page }) => {
    await open(page);
    for (const name of ["Profile", "Security", "Billing"]) {
      const box = await tab(page, name).boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });
});

for (const globals of ["", "material:glass", "theme:dark", "contrast:more"]) {
  test(`axe finds no WCAG 2.2 AA violations (${globals || "default"})`, async ({
    page,
  }) => {
    await expectAccessible(await open(page, story, globals));
  });
}

test("no horizontal overflow at 200% text zoom", async ({ page }) => {
  await expectNoOverflowAtTextZoom(await open(page));
});

test("virtual screen reader speaks the tabs and the panel", async ({
  page,
}) => {
  await open(page);
  // The tablist is a shadow-DOM wrapper, which the virtual screen reader does
  // not walk; browsers expose it. Each tab speaks its aria-controls as "1 control".
  expect(await spokenPhrases(page)).toEqual([
    "document",
    "tab, Profile, selected, 1 control, position 1, set size 3",
    "tab, Security, not selected, 1 control, position 2, set size 3",
    "tab, Billing, not selected, 1 control, position 3, set size 3",
    "tabpanel, Profile",
    "Your name and photo.",
    "end of tabpanel, Profile",
    "end of document",
  ]);
});

test.describe("hide-scrollbar", () => {
  const list = (page: Page) =>
    page.locator("#control").evaluate((el) => {
      const l = el.shadowRoot!.querySelector<HTMLElement>('[part="list"]')!;
      return {
        overflows: l.scrollWidth > l.clientWidth,
        scrollbarWidth: getComputedStyle(l).scrollbarWidth,
        barHeight: l.offsetHeight - l.clientHeight,
      };
    });

  test("the list overflows and shows no scrollbar", async ({ page }) => {
    await open(page, "navigation-tabs--hide-scrollbar");
    const result = await list(page);
    expect(result.overflows).toBe(true);
    expect(result.barHeight).toBeLessThanOrEqual(1); // the border only
  });

  test("the list still scrolls", async ({ page }) => {
    await open(page, "navigation-tabs--hide-scrollbar");
    const left = await page.locator("#control").evaluate((el) => {
      const l = el.shadowRoot!.querySelector<HTMLElement>('[part="list"]')!;
      l.scrollLeft = 40;
      return Math.abs(l.scrollLeft);
    });
    expect(left).toBeGreaterThan(0);
  });

  test("without the attribute the component does not hide the scrollbar", async ({
    page,
  }) => {
    await open(page);
    // The page's own default, which differs between engines and CI setups.
    const baseline = await page.evaluate(() => {
      const div = document.body.appendChild(document.createElement("div"));
      const width = getComputedStyle(div).scrollbarWidth;
      div.remove();
      return width;
    });
    expect((await list(page)).scrollbarWidth).toBe(baseline);
  });

  test("axe finds no violations", async ({ page }) => {
    await expectAccessible(await open(page, "navigation-tabs--hide-scrollbar"));
  });
});

test.describe("stable-height", () => {
  const stable = "navigation-tabs--stable-height";
  const afterTop = async (page: Page) =>
    (await page.locator("#after").boundingBox())!.y;

  test("switching tabs keeps what follows in place", async ({ page }) => {
    await open(page, stable);
    const before = await afterTop(page);
    await tab(page, "History").click();
    await expect(page.locator("#history")).toBeVisible();
    expect(await afterTop(page)).toBeCloseTo(before, 0);
    const request = (await page.locator("#request").boundingBox())!.y;
    const history = (await page.locator("#history").boundingBox())!.y;
    expect(history).toBeCloseTo(request, 0);
  });

  test("a panel not shown is inert, invisible and not read", async ({
    page,
  }) => {
    const root = await open(page, stable);
    const history = page.locator("#history");
    await expect(history).toHaveJSProperty("inert", true);
    await expect(history).toHaveJSProperty("hidden", false);
    await expect(history).toBeHidden();
    await expect(root).toMatchAriaSnapshot(`
      - tablist "Order":
        - tab "Request" [selected]
        - tab "History"
      - tabpanel "Request"
    `);
    await expect(page.getByRole("tabpanel", { name: "History" })).toHaveCount(
      0,
    );
    await tab(page, "Request").focus();
    await page.keyboard.press("Tab");
    await expect(page.locator("#request")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.locator("#history a")).not.toBeFocused();
  });

  test("content that grows still resizes the area", async ({ page }) => {
    await open(page, stable);
    const before = await afterTop(page);
    await page.locator("#history").evaluate((el) => {
      for (let i = 0; i < 8; i++) {
        const line = document.createElement("p");
        line.textContent = "Line";
        el.append(line);
      }
    });
    await expect.poll(() => afterTop(page)).toBeGreaterThan(before + 1);
  });

  test("without the attribute, other panels collapse and none stay inert", async ({
    page,
  }) => {
    await open(page, stable);
    await page
      .locator("#control")
      .evaluate((el) => el.removeAttribute("stable-height"));
    const history = page.locator("#history");
    await expect(history).toHaveJSProperty("hidden", true);
    await expect(history).toHaveJSProperty("inert", false);
  });

  test("axe finds no violations", async ({ page }) => {
    await expectAccessible(await open(page, stable));
  });
});

test.describe("segmented", () => {
  const list = (page: Page) => page.locator("#control [part=list]");
  const pill = (page: Page) => list(page).locator("[data-tab-pill]");

  const expectPillAt = async (target: Locator) => {
    await expect
      .poll(() =>
        target.evaluate((tab) => {
          const pill = tab
            .closest("pl-tabs")!
            .shadowRoot!.querySelector("[data-tab-pill]")!;
          const face = tab.getBoundingClientRect();
          const lens = pill.getBoundingClientRect();
          return Math.max(
            Math.abs(lens.left - face.left),
            Math.abs(lens.right - face.right),
            Math.abs(lens.top - face.top),
            Math.abs(lens.bottom - face.bottom),
          );
        }),
      )
      .toBeLessThan(0.5);
  };

  test("glass moves the pill to the selected tab without another tab stop", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, "navigation-tabs--segmented", "material:glass");
    const overview = tab(page, "Overview");
    const parties = tab(page, "Parties");
    await expect(pill(page)).toHaveCSS("opacity", "1");
    await expectPillAt(overview);
    await pill(page).evaluate((el) => {
      el.addEventListener(
        "transitionrun",
        () => el.setAttribute("data-transition-ran", ""),
        { once: true },
      );
    });

    await overview.focus();
    await page.keyboard.press("ArrowRight");
    await expect(parties).toBeFocused();
    await expect(parties).toHaveAttribute("aria-selected", "true");
    await expect(pill(page)).toHaveAttribute("data-transition-ran", "");
    await expectPillAt(parties);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("tabpanel", { name: "Parties" })).toBeFocused();
  });

  test("the glass pill follows the selection through RTL scrolling and resizing", async ({
    page,
  }) => {
    await open(
      page,
      "navigation-tabs--segmented-overflow",
      "material:glass;dir:rtl",
    );
    await tab(page, "Overview").focus();
    await page.keyboard.press("End");
    const notes = tab(page, "Notes");
    await expect(notes).toBeFocused();
    await expect(list(page)).toHaveAttribute("data-scrollable", "start");
    await expectPillAt(notes);

    await list(page).evaluate((el) => (el.scrollLeft = 0));
    await expect(list(page)).toHaveAttribute("data-scrollable", "end");
    await expectPillAt(notes);

    await tab(page, "Overview").evaluate((el) => {
      el.textContent = "Contract overview and amendments";
    });
    await expectPillAt(notes);
  });

  test("reduced motion moves the glass pill without a transition", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, "navigation-tabs--segmented", "material:glass");
    const duration = await pill(page).evaluate(
      (el) => getComputedStyle(el).transitionDuration,
    );
    expect(duration.split(",").every((value) => value.trim() === "0s")).toBe(
      true,
    );
    await tab(page, "Parties").click();
    await expectPillAt(tab(page, "Parties"));
  });

  test("solid material and increased contrast keep the static selection", async ({
    page,
  }) => {
    await open(page, "navigation-tabs--segmented");
    await expect(pill(page)).toHaveCSS("opacity", "0");
    await page.emulateMedia({ contrast: "more" });
    await open(page, "navigation-tabs--segmented", "material:glass");
    await expect(pill(page)).toHaveCSS("opacity", "0");
    await expect(tab(page, "Overview")).not.toHaveCSS(
      "background-color",
      "rgba(0, 0, 0, 0)",
    );
  });

  test("the list is a capsule as wide as its tabs, the selected tab a raised pill with no underline", async ({
    page,
  }) => {
    await open(page, "navigation-tabs--segmented");
    const [listWidth, hostWidth] = await list(page).evaluate((el) => [
      el.getBoundingClientRect().width,
      (el.getRootNode() as ShadowRoot).host.getBoundingClientRect().width,
    ]);
    expect(listWidth).toBeLessThan(hostWidth);
    const look = (name: string) =>
      tab(page, name).evaluate((el) => ({
        fill: getComputedStyle(el).backgroundColor,
        line: getComputedStyle(el, "::after").blockSize,
      }));
    const selected = await look("Overview");
    expect(selected.fill).not.toBe("rgba(0, 0, 0, 0)");
    expect(selected.line).toBe("0px");
    expect((await look("Parties")).fill).toBe("rgba(0, 0, 0, 0)");
  });

  for (const dir of ["ltr", "rtl"]) {
    test(`hover and press fill the same rounded tab face as selection (${dir})`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await open(page, "navigation-tabs--segmented", `dir:${dir}`);
      const parties = tab(page, "Parties");
      const face = () =>
        parties.evaluate((el) => {
          const style = getComputedStyle(el, "::before");
          return {
            fill: style.backgroundColor,
            edges: [style.top, style.right, style.bottom, style.left],
            radius: style.borderRadius,
          };
        });
      const rest = await face();
      await parties.hover();
      await expect.poll(async () => (await face()).fill).not.toBe(rest.fill);
      const hover = await face();
      await page.mouse.down();
      await expect.poll(async () => (await face()).fill).not.toBe(hover.fill);
      const pressed = await face();
      await page.mouse.up();
      await expect(parties).toHaveAttribute("aria-selected", "true");
      const selectedRadius = await parties.evaluate(
        (el) => getComputedStyle(el).borderRadius,
      );

      expect(selectedRadius).not.toBe("0px");
      for (const state of [hover, pressed]) {
        expect(state.edges).toEqual(["0px", "0px", "0px", "0px"]);
        expect(state.radius).toBe(selectedRadius);
      }
    });

    test(`the gap between faces matches the capsule padding (${dir})`, async ({
      page,
    }) => {
      await open(page, "navigation-tabs--segmented", `dir:${dir}`);
      const track = (await list(page).boundingBox())!;
      const [first, second, third] = await Promise.all(
        ["Overview", "Parties", "Terms"].map((name) =>
          tab(page, name).boundingBox(),
        ),
      );
      const start = (box: typeof track) =>
        dir === "rtl" ? box.x + box.width : box.x;
      const end = (box: typeof track) =>
        dir === "rtl" ? box.x : box.x + box.width;
      const padding = Math.abs(start(first!) - start(track));
      expect(padding).toBeGreaterThan(0);
      expect(Math.abs(start(second!) - end(first!))).toBeCloseTo(padding, 1);
      expect(Math.abs(start(third!) - end(second!))).toBeCloseTo(padding, 1);
    });
  }

  test("a list wider than its room scrolls, fades the cut edge, and the keyboard still selects", async ({
    page,
  }) => {
    await open(page, "navigation-tabs--segmented-overflow");
    await expect(list(page)).toHaveAttribute("data-scrollable", "end");
    // The list that scrolls is not a tab stop of its own: Tab lands on the tab.
    await page.keyboard.press("Tab");
    await expect(tab(page, "Overview")).toBeFocused();
    await page.keyboard.press("End");
    await expect(tab(page, "Notes")).toBeFocused();
    expect(await selectedValue(page)).toBe("notes");
    await expect(list(page)).toHaveAttribute("data-scrollable", "start");
  });

  for (const globals of ["", "material:glass", "theme:dark", "contrast:more"])
    test(`axe finds no violations (${globals || "solid"})`, async ({
      page,
    }) => {
      await expectAccessible(
        await open(page, "navigation-tabs--segmented", globals),
      );
    });
});
