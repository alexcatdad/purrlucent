import { css } from "lit";

export const transferListStyles = css`
  :host {
    display: block;
    container-type: inline-size;
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  fieldset {
    min-inline-size: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  legend {
    padding: 0;
    font-weight: var(--pl-weight-bold);
    overflow-wrap: anywhere;
  }

  .layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    gap: var(--pl-gap-form);
    margin-block-start: var(--pl-space-2);
  }

  .column {
    display: grid;
    gap: var(--pl-space-1);
    min-inline-size: 0;
  }

  label {
    font-weight: var(--pl-weight-semibold);
    overflow-wrap: anywhere;
  }

  select {
    box-sizing: border-box;
    inline-size: 100%;
    min-inline-size: 0;
    min-block-size: var(--pl-touch-min);
    padding: var(--pl-space-1);
    border: 1px solid var(--pl-color-input-border);
    border-radius: var(--pl-radius-control);
    background-color: var(--pl-color-input);
    color: var(--pl-color-foreground);
    font: inherit;
  }

  select:focus-visible {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  /* Native selection colors vary by platform and can lose contrast on focus. */
  @media (forced-colors: none) {
    select:enabled option:enabled:checked {
      background-color: var(--pl-color-selected);
      color: var(--pl-color-selected-foreground);
    }

    /* Firefox forces the system selection fill on focused list boxes.
       Paint inside that fill, keeping the native focus outline visible. */
    @supports (-moz-appearance: none) {
      select:focus option:enabled:checked {
        color: light-dark(var(--pl-color-paper), var(--pl-color-ink));
        box-shadow: inset 0 0 0 100vmax
          light-dark(var(--pl-color-ink), var(--pl-color-paper));
      }
    }
  }

  select:disabled,
  option:disabled {
    color: var(--pl-color-disabled-foreground);
  }

  [part="actions"] {
    display: flex;
    flex-direction: column;
    align-self: center;
    align-items: flex-start;
    gap: var(--pl-gap-controls);
  }

  @container (max-width: 36rem) {
    .layout {
      grid-template-columns: minmax(0, 1fr);
    }

    [part="actions"] {
      flex-flow: row wrap;
    }
  }

  @media (forced-colors: active) {
    select {
      border-color: ButtonText;
    }

    select:focus-visible {
      outline-color: Highlight;
    }

    select:disabled,
    option:disabled {
      color: GrayText;
    }
  }
`;
