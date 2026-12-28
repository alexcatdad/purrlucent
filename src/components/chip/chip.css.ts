import { css } from "lit";

export const chipStyles = css`
  :host {
    display: inline-flex;
    max-inline-size: 100%;
    vertical-align: middle;
    border-radius: var(--pl-radius-full);
    background-color: var(--pl-color-secondary);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  :host([selectable][selected]) {
    background-color: var(--pl-color-selected);
    color: var(--pl-color-selected-foreground);
  }

  :host([disabled]) {
    background-color: var(--pl-color-secondary-disabled);
    color: var(--pl-color-disabled-foreground);
  }

  [part] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-block-size: var(--pl-size-hit-min);
    margin: 0;
    border: 0;
    border-radius: inherit;
    background: transparent;
    color: inherit;
    font: inherit;
  }

  [part="label"] {
    padding: var(--pl-space-1) var(--pl-pad-control);
    overflow-wrap: anywhere;
  }

  :host([removable]) [part="label"] {
    padding-inline-end: var(--pl-space-1);
  }

  button {
    min-inline-size: var(--pl-size-hit-min);
    cursor: var(--pl-cursor-interactive);
  }

  button:disabled {
    cursor: var(--pl-cursor-disabled);
  }

  @media (hover: hover) {
    button:enabled:hover {
      background-color: color-mix(in srgb, currentColor 8%, transparent);
    }
  }

  button:enabled:active {
    background-color: color-mix(in srgb, currentColor 14%, transparent);
  }

  button:focus-visible {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  [part="remove"] {
    flex: none;
    padding: 0;
  }

  [part="remove"] svg {
    inline-size: var(--pl-icon-sm);
    block-size: var(--pl-icon-sm);
  }

  @media (prefers-contrast: more) {
    :host {
      box-shadow: var(--pl-boundary);
    }
  }

  @media (forced-colors: active) {
    :host {
      border: 1px solid ButtonText;
      background-color: ButtonFace;
      color: ButtonText;
    }

    :host([selectable][selected]:not([disabled])) {
      forced-color-adjust: none;
      border-color: Highlight;
      background-color: Highlight;
      color: HighlightText;
    }

    :host([disabled]) {
      border-color: GrayText;
      color: GrayText;
    }

    button:focus-visible {
      outline-color: Highlight;
    }
  }
`;
