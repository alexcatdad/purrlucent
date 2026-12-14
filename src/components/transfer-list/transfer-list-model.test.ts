import { expect, test } from "bun:test";
import { partitionOptions, transferOptions } from "./transfer-list-model.ts";

const options = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "annie", label: "Annie Easley", disabled: true },
  { value: "grace", label: "Grace Hopper" },
  { value: "mary", label: "Mary Jackson" },
  { value: "grace", label: "Duplicate Grace" },
];

test("partition uses source order and the first option for each ID", () => {
  const { available, selected } = partitionOptions(options, [
    "grace",
    "ada",
    "grace",
  ]);
  expect(selected).toEqual([options[0]!, options[2]!]);
  expect(available).toEqual([options[1]!, options[3]!]);
});

test("adding several marked options skips disabled and wrong-side options", () => {
  const move = transferOptions(
    options,
    ["grace"],
    new Set(["mary", "annie", "ada", "grace"]),
    "available",
  );
  expect(move).toEqual({
    value: ["ada", "grace", "mary"],
    moved: ["ada", "mary"],
  });
});

test("removing marked options retains disabled selections and pending values", () => {
  const value = ["future", "mary", "annie", "grace"];
  const move = transferOptions(
    options,
    value,
    new Set(["grace", "annie", "missing"]),
    "selected",
  );
  expect(move).toEqual({
    value: ["annie", "mary", "future"],
    moved: ["grace"],
  });
  expect(value).toEqual(["future", "mary", "annie", "grace"]);
});

test("a move with no eligible row is a no-op", () => {
  expect(
    transferOptions(options, ["annie"], new Set(["annie", "ada"]), "selected"),
  ).toBeUndefined();
  expect(transferOptions(options, [], new Set(), "available")).toBeUndefined();
});
