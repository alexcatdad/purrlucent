import { css } from "lit";

export const speedDialStyles = css`
  [part="actions"] {
    box-sizing: border-box;
    inline-size: max-content;
    max-inline-size: min(
      var(--pl-popover-max-inline-size),
      calc(100dvw - var(--pl-space-4))
    );
    max-block-size: calc(100dvh - var(--pl-space-4));
    overflow: auto;
    inset: auto;
    margin: var(--pl-space-2) 0;
    padding: var(--pl-pad-surface);
    border: 0;
    border-radius: var(--pl-radius-panel);
    background-color: var(--pl-material-panel);
    color: var(--pl-color-foreground);
    box-shadow: var(--pl-material-edge), var(--pl-elevation-panel);
    backdrop-filter: var(--pl-material-panel-filter);
  }

  [part="actions"]:popover-open {
    display: grid;
    gap: var(--pl-space-2);
  }

  ::slotted(a[href]),
  ::slotted(button) {
    box-sizing: border-box;
    align-content: center;
    min-inline-size: var(--pl-size-hit-min);
    min-block-size: var(--pl-size-hit-min);
    padding: var(--pl-space-1) var(--pl-pad-control);
    border: 0;
    border-radius: var(--pl-radius-control);
    background-color: var(--pl-color-secondary);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
    text-align: start;
    overflow-wrap: anywhere;
    cursor: var(--pl-cursor-interactive);
  }

  @media (hover: hover) {
    ::slotted(button:enabled:hover),
    ::slotted(a[href]:hover) {
      background-color: var(--pl-color-secondary-pressed);
    }
  }

  ::slotted(button:disabled) {
    color: var(--pl-color-disabled-foreground);
    cursor: var(--pl-cursor-disabled);
  }

  ::slotted(:focus-visible) {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: calc(-1 * var(--pl-ring-width));
  }

  @media (prefers-contrast: more) {
    [part="actions"] {
      box-shadow: var(--pl-boundary);
    }
  }

  @media (forced-colors: active) {
    [part="actions"] {
      border: 1px solid CanvasText;
    }

    ::slotted(:focus-visible) {
      outline-color: Highlight;
    }
  }
`;
