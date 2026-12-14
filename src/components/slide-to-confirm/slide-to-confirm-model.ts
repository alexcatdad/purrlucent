/** Fraction of the thumb's travel toward the inline end. */
export function slideProgress(deltaX: number, travel: number, rtl: boolean) {
  if (travel <= 0) return 0;
  return Math.min(1, Math.max(0, (rtl ? -deltaX : deltaX) / travel));
}

export function reachedConfirmation(progress: number) {
  return progress >= 0.9;
}
