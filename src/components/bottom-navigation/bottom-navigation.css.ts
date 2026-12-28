import { css } from "lit";

export const bottomNavigationStyles = css`
  :host {
    display: block;
    min-inline-size: 0;
  }

  :host([hidden]) {
    display: none;
  }

  [part="navigation"] {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(var(--pl-touch-min), 1fr);
    gap: var(--pl-space-1);
    overflow-x: auto;
    box-sizing: border-box;
    min-block-size: var(--pl-size-bar);
    padding: var(--pl-space-2);
    padding-block-end: max(var(--pl-space-2), env(safe-area-inset-bottom));
    border-block-start: 1px solid var(--pl-color-border);
    background-color: var(--pl-material-bar);
    color: var(--pl-color-foreground);
    backdrop-filter: var(--pl-lens,) var(--pl-material-bar-filter);
  }

  ::slotted(a[href]) {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--pl-space-1);
    box-sizing: border-box;
    min-block-size: var(--pl-touch-min);
    padding: var(--pl-space-1);
    border-radius: var(--pl-radius-control);
    color: inherit;
    font: var(--pl-weight-regular) var(--pl-text-xs) / var(--pl-leading-normal)
      var(--pl-font-sans);
    text-align: center;
    text-decoration: none;
    overflow-wrap: anywhere;
    cursor: var(--pl-cursor-interactive);
  }

  @media (hover: hover) {
    ::slotted(a[href]:hover) {
      background-color: var(--pl-color-muted-3);
      text-decoration: underline;
    }
  }

  ::slotted(a[href]:active) {
    background-color: var(--pl-color-muted-pressed);
  }

  ::slotted(a[href][aria-current="page"]) {
    background-color: var(--pl-color-selected);
    color: var(--pl-color-selected-foreground);
    font-weight: var(--pl-weight-semibold);
  }

  ::slotted(a[href]:focus-visible) {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    /* Keyboard scrolling can place a link flush against the scrollport. */
    outline-offset: calc(-1 * var(--pl-ring-width));
  }

  ::slotted(a[href][aria-current="page"]:focus-visible) {
    outline-color: var(--pl-color-selected-foreground);
  }

  @media (prefers-contrast: more) {
    [part="navigation"] {
      border-block-start-color: currentColor;
    }
  }

  @media (forced-colors: active) {
    [part="navigation"] {
      border-block-start-color: CanvasText;
    }

    ::slotted(a[href][aria-current="page"]) {
      forced-color-adjust: none;
      background-color: Highlight;
      color: HighlightText;
    }

    ::slotted(a[href]:focus-visible) {
      outline-color: Highlight;
    }

    ::slotted(a[href][aria-current="page"]:focus-visible) {
      outline-color: HighlightText;
    }
  }
`;
