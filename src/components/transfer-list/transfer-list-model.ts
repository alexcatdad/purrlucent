export type TransferOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type TransferSide = "available" | "selected";

/** Both lists use source order. The first occurrence of an ID defines its row. */
export function partitionOptions(
  options: readonly TransferOption[],
  value: readonly string[],
): Record<TransferSide, TransferOption[]> {
  const selected = new Set(value);
  const seen = new Set<string>();
  const lists: Record<TransferSide, TransferOption[]> = {
    available: [],
    selected: [],
  };
  for (const option of options) {
    if (seen.has(option.value)) continue;
    seen.add(option.value);
    lists[selected.has(option.value) ? "selected" : "available"].push(option);
  }
  return lists;
}

/** Moves only enabled rows on the requested side and preserves pending IDs. */
export function transferOptions(
  options: readonly TransferOption[],
  value: readonly string[],
  marked: ReadonlySet<string>,
  from: TransferSide,
): { value: string[]; moved: string[] } | undefined {
  const lists = partitionOptions(options, value);
  const moved = lists[from]
    .filter((option) => !option.disabled && marked.has(option.value))
    .map((option) => option.value);
  if (!moved.length) return;

  const membership = new Set(value);
  for (const id of moved) {
    if (from === "available") membership.add(id);
    else membership.delete(id);
  }

  const next: string[] = [];
  for (const option of options) {
    if (membership.delete(option.value)) next.push(option.value);
  }
  next.push(...membership);
  return { value: next, moved };
}
