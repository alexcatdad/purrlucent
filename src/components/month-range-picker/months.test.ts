import { expect, test } from "bun:test";
import {
  clampMonth,
  monthTime,
  parseMonth,
  parseRange,
  toMonth,
  toRange,
} from "./months.ts";

test("a month reads to an index and back", () => {
  expect(parseMonth("2026-01")).toBe(2026 * 12);
  expect(parseMonth("2026-12")).toBe(2026 * 12 + 11);
  expect(toMonth(2026 * 12 + 11)).toBe("2026-12");
  expect(toMonth(parseMonth("0999-03")!)).toBe("0999-03");
});

test("anything that is not a month is no index", () => {
  for (const text of ["", "2026-13", "2026-00", "2026-1", "26-01", "0000-05"])
    expect(parseMonth(text)).toBeUndefined();
});

test("a range is two months, read in order", () => {
  expect(parseRange("2026-01/2026-03")).toEqual([2026 * 12, 2026 * 12 + 2]);
  expect(parseRange("2026-03/2026-01")).toEqual([2026 * 12, 2026 * 12 + 2]);
  expect(parseRange("2026-03/2026-03")).toEqual([2026 * 12 + 2, 2026 * 12 + 2]);
});

test("a half or broken range is no range", () => {
  for (const text of ["", "2026-01", "2026-01/", "2026-01/x", "a/b/c"])
    expect(parseRange(text)).toBeUndefined();
});

test("a range value is ordered whichever month came first", () => {
  expect(toRange(2026 * 12 + 4, 2025 * 12 + 10)).toBe("2025-11/2026-05");
});

test("clamping keeps a month inside min and max", () => {
  expect(clampMonth(10, 14, 20)).toBe(14);
  expect(clampMonth(25, 14, 20)).toBe(20);
  expect(clampMonth(15, 14, 20)).toBe(15);
  expect(clampMonth(15)).toBe(15);
});

test("clamping defaults to the first and last representable months", () => {
  const first = parseMonth("0001-01")!;
  const last = parseMonth("9999-12")!;
  expect(clampMonth(first - 1)).toBe(first);
  expect(clampMonth(last + 1)).toBe(last);
  expect(toRange(clampMonth(first - 12), clampMonth(last + 12))).toBe(
    "0001-01/9999-12",
  );
});

test("monthTime preserves early Gregorian years at UTC midnight", () => {
  for (const month of ["0001-01", "0099-12", "0100-06", "9999-12"]) {
    const time = monthTime(parseMonth(month)!);
    expect(new Date(time).toISOString()).toBe(`${month}-01T00:00:00.000Z`);
  }
});
