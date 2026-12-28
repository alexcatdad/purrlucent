import { css } from "lit";
export const styles = css`
  :host {
    display: inline-block;
    max-inline-size: 100%;
    font: var(--pl-weight-regular) var(--pl-text-sm)/var(--pl-leading-normal)
      var(--pl-font-sans);
    color: var(--pl-color-foreground);
  }
  fieldset {
    margin: 0;
    padding: 0;
    border: none;
    min-inline-size: 0;
  }
  legend {
    padding: 0;
    overflow-wrap: anywhere;
  }
  div {
    display: flex;
    flex-wrap: wrap;
  }
  label {
    position: relative;
    display: grid;
    place-items: center;
    min-inline-size: var(--pl-size-hit-min);
    min-block-size: var(--pl-size-hit-min);
    color: var(--pl-color-muted-foreground);
    border-radius: var(--pl-radius-control);
  }
  input {
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    margin: 0;
    opacity: 0;
    cursor: var(--pl-cursor-interactive);
  }
  label:has(:focus-visible) {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: calc(-1 * var(--pl-ring-width));
  }
  svg {
    inline-size: var(--pl-icon-lg);
    block-size: var(--pl-icon-lg);
    stroke: currentColor;
    fill: none;
    stroke-width: 1.75;
    stroke-linejoin: round;
  }
  .filled {
    fill: currentColor;
    color: var(--pl-color-accent-text);
  }
  fieldset:disabled label,
  fieldset:disabled .filled {
    color: var(--pl-color-disabled-foreground);
  }
  input:disabled {
    cursor: var(--pl-cursor-disabled);
  }
  @media (hover: hover) {
    label:has(input:enabled:hover) {
      background: var(--pl-color-muted-1);
    }
  }
  @media (forced-colors: active) {
    .filled {
      color: ButtonText;
    }
    label:has(:focus-visible) {
      outline-color: Highlight;
    }
  }

  :host([hidden]) {
    display: none;
  }
`;
