export interface PlTreeItem {
  /** A value unique within the tree. */
  value: string;
  label: string;
  children?: readonly PlTreeItem[];
}

export interface VisibleItem {
  item: PlTreeItem;
  parent?: string;
}

/** The visible keyboard order, with each expanded branch followed by its children. */
export function visibleItems(
  items: readonly PlTreeItem[],
  expanded: ReadonlySet<string>,
): VisibleItem[] {
  const visible: VisibleItem[] = [];
  const append = (branch: readonly PlTreeItem[], parent?: string) => {
    for (const item of branch) {
      visible.push({ item, parent });
      if (item.children?.length && expanded.has(item.value))
        append(item.children, item.value);
    }
  };
  append(items);
  return visible;
}

/** Retains focus when possible, following the old ancestors if the row has gone. */
export function survivingFocus(
  value: string | undefined,
  before: readonly VisibleItem[],
  after: readonly VisibleItem[],
) {
  const values = new Set(after.map(({ item }) => item.value));
  const parents = new Map(
    before.map(({ item, parent }) => [item.value, parent]),
  );
  while (value !== undefined && !values.has(value)) value = parents.get(value);
  return value;
}

interface TreeAction {
  type: "focus" | "expand" | "collapse" | "select";
  value: string;
}

/** The action of an APG tree key. A directional key at an edge keeps focus there. */
export function actionForKey(
  key: string,
  value: string,
  visible: readonly VisibleItem[],
  expanded: ReadonlySet<string>,
  rtl: boolean,
): TreeAction | undefined {
  const index = visible.findIndex(({ item }) => item.value === value);
  const current = visible[index];
  if (!current) return undefined;

  const focus = (index: number): TreeAction => ({
    type: "focus",
    value: visible[index]?.item.value ?? value,
  });
  if (key === "ArrowUp") return focus(index - 1);
  if (key === "ArrowDown") return focus(index + 1);
  if (key === "Home") return focus(0);
  if (key === "End") return focus(visible.length - 1);
  if (key === "Enter" || key === " ") return { type: "select", value };

  const hasChildren = !!current.item.children?.length;
  if (key === (rtl ? "ArrowLeft" : "ArrowRight")) {
    if (!hasChildren) return focus(index);
    return expanded.has(value) ? focus(index + 1) : { type: "expand", value };
  }
  if (key === (rtl ? "ArrowRight" : "ArrowLeft")) {
    if (hasChildren && expanded.has(value)) return { type: "collapse", value };
    return { type: "focus", value: current.parent ?? value };
  }
  return undefined;
}

/** Finds the next visible label with the prefix, wrapping to the first row. */
export function prefixMatch(
  visible: readonly VisibleItem[],
  value: string,
  query: string,
  locale: string,
) {
  const normalize = (text: string) =>
    text.toLocaleLowerCase(locale).normalize("NFD").replace(/\p{M}/gu, "");
  const prefix = normalize(query);
  const index = visible.findIndex(({ item }) => item.value === value);
  for (let offset = 1; offset <= visible.length; offset++) {
    const item = visible[(index + offset) % visible.length]!.item;
    if (normalize(item.label).startsWith(prefix)) return item.value;
  }
  return undefined;
}
