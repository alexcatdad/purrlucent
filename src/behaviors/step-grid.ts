export interface StepGrid {
  min?: number;
  max?: number;
  step: number;
}

export const clamp = (value: number, min = -Infinity, max = Infinity) =>
  Math.min(max, Math.max(min, value));

function decimalPlaces(value: number) {
  const [mantissa = "", exponent = "0"] = String(value).split("e");
  const fraction = mantissa.split(".")[1] ?? "";
  return Math.max(0, fraction.length - Number(exponent));
}

function roundToStep(value: number, base: number, step: number) {
  const offset = (value - base) / step;
  if (!Number.isFinite(offset)) return value;

  const onGrid = base + Math.round(offset) * step;
  const places = Math.max(decimalPlaces(base), decimalPlaces(step));
  if (places <= 100) return Number(onGrid.toFixed(places));

  // For tiny steps, express the decimal places in significant digits.
  const exponent = Number(onGrid.toExponential().split("e")[1]);
  const digits = places + exponent + 1;
  if (digits <= 0) return 0;
  return digits < 17 ? Number(onGrid.toPrecision(digits)) : onGrid;
}

/** Snaps to the grid anchored at min or zero, including exact bounds. */
export function snapToStep(
  value: number,
  { min = -Infinity, max = Infinity, step }: StepGrid,
) {
  const bounded = clamp(value, min, max);
  if (bounded === min || bounded === max) return bounded;
  const snapped = roundToStep(bounded, Number.isFinite(min) ? min : 0, step);
  return clamp(snapped, min, max);
}

/** Moves by an amount, then snaps. A step down from max visits the last grid point. */
export function moveOnStepGrid(value: number, delta: number, grid: StepGrid) {
  if (delta < 0 && value === grid.max) {
    const nearest = roundToStep(value, grid.min ?? 0, grid.step);
    value = nearest < value ? nearest + grid.step : nearest;
  }
  return snapToStep(value + delta, grid);
}
