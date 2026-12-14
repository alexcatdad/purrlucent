import { expect, test } from "bun:test";
import {
  reachedConfirmation,
  slideProgress,
} from "./slide-to-confirm-model.ts";

test("thumb progress follows the inline end in both directions", () => {
  expect(slideProgress(70, 100, false)).toBeCloseTo(0.7);
  expect(slideProgress(-70, 100, true)).toBeCloseTo(0.7);
  expect(slideProgress(-70, 100, false)).toBe(0);
  expect(slideProgress(70, 100, true)).toBe(0);
});

test("progress is bounded and an immovable thumb cannot confirm", () => {
  expect(slideProgress(150, 100, false)).toBe(1);
  expect(slideProgress(50, 0, false)).toBe(0);
  expect(reachedConfirmation(slideProgress(50, 0, false))).toBe(false);
});

test("90 percent is the first point that can confirm", () => {
  expect(reachedConfirmation(slideProgress(89, 100, false))).toBe(false);
  expect(reachedConfirmation(slideProgress(90, 100, false))).toBe(true);
});
