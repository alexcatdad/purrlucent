import {
  clamp,
  moveOnStepGrid,
  snapToStep,
} from "../../behaviors/step-grid.ts";

export { clamp };

export interface Range {
  min: number;
  max: number;
  step: number | "any";
}

/** Snaps to the step grid and keeps the endpoints exact. With `step` "any", clamps after rounding away floating point noise. */
export function snap(value: number, { min, max, step }: Range) {
  if (step !== "any") return snapToStep(value, { min, max, step });
  if (value <= min || value >= max) return clamp(value, min, max);
  return clamp(Number(value.toPrecision(12)), min, max);
}

/** A usable range from attribute input: a bad bound or step falls back, and max never sits below min. */
export function toRange(min: number, max: number, step: number | "any"): Range {
  const lo = Number.isFinite(min) ? min : 0;
  const hi = Number.isFinite(max) ? max : 100;
  return {
    min: lo,
    max: Math.max(lo, hi),
    step: step === "any" || (Number.isFinite(step) && step > 0) ? step : 1,
  };
}

/** The value as shown and submitted: on the step grid and in range, or the minimum when it is not a number. */
export const currentValue = (value: number, range: Range) =>
  Number.isFinite(value) ? snap(value, range) : range.min;

/** Where the value sits in the range, from 0 to 1. */
export const fractionOf = (value: number, { min, max }: Range) =>
  max > min ? clamp((value - min) / (max - min), 0, 1) : 0;

/**
 * The value at a position along the track, from 0 at the left to 1 at the
 * right. Under rtl the minimum is at the right.
 */
export function valueAt(position: number, range: Range, rtl: boolean) {
  const along = clamp(position, 0, 1);
  const fraction = rtl ? 1 - along : along;
  if (fraction === 0) return range.min;
  if (fraction === 1) return range.max;
  return snap(range.min + fraction * (range.max - range.min), range);
}

/** The value after a key, or undefined when the key does nothing. */
export function valueAfterKey(
  key: string,
  value: number,
  range: Range,
  rtl: boolean,
) {
  const span = range.max - range.min;
  const any = range.step === "any";
  const step = range.step === "any" ? span / 100 : range.step;
  const page = any ? span / 10 : Math.max(step, span / 10);
  const right = rtl ? -1 : 1;
  const delta: Record<string, number> = {
    ArrowRight: right * step,
    ArrowLeft: -right * step,
    ArrowUp: step,
    ArrowDown: -step,
    PageUp: page,
    PageDown: -page,
  };
  if (key === "Home") return range.min;
  if (key === "End") return range.max;
  const move = delta[key];
  if (move === undefined) return undefined;
  return any
    ? snap(value + move, range)
    : moveOnStepGrid(value, move, { min: range.min, max: range.max, step });
}
