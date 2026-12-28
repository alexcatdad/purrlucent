import { css } from "lit";

/** The floating button face is also used by the speed dial's trigger. */
export const fabStyles = css`
  :host {
    display: inline-block;
    max-inline-size: 100%;
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none;
  }

  [part="button"] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    gap: var(--pl-gap-icon);
    min-inline-size: max(var(--pl-touch-min), var(--pl-size-xl));
    min-block-size: max(var(--pl-touch-min), var(--pl-size-xl));
    max-inline-size: 100%;
    padding: var(--pl-space-2);
    border: 0;
    border-radius: var(--pl-radius-full);
    background-color: var(--pl-color-accent);
    color: var(--pl-color-accent-foreground);
    box-shadow: var(--pl-shadow-lg);
    font: var(--pl-weight-semibold) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
    text-align: center;
    overflow-wrap: anywhere;
    cursor: var(--pl-cursor-interactive);
    transition: background-color var(--pl-duration-fast) var(--pl-ease-out);
  }

  :host([extended]) [part="button"] {
    padding-inline: var(--pl-pad-control-xl);
  }

  [part="button"]:disabled {
    background-color: var(--pl-color-secondary-disabled);
    color: var(--pl-color-disabled-foreground);
    cursor: var(--pl-cursor-disabled);
  }

  @media (hover: hover) {
    [part="button"]:enabled:hover {
      background-color: color-mix(
        in srgb,
        var(--pl-color-accent),
        currentColor 5%
      );
    }
  }

  [part="button"]:enabled:active {
    background-color: color-mix(
      in srgb,
      var(--pl-color-accent),
      currentColor 10%
    );
  }

  [part="button"]:focus-visible {
    outline: var(--pl-ring-width) solid var(--pl-color-ring);
    outline-offset: var(--pl-ring-offset);
  }

  [part="button"] svg,
  ::slotted(svg[slot="icon"]) {
    flex: none;
    inline-size: var(--pl-icon-lg);
    block-size: var(--pl-icon-lg);
  }

  @media (prefers-contrast: more) {
    [part="button"] {
      box-shadow: var(--pl-boundary);
    }
  }

  @media (forced-colors: active) {
    [part="button"] {
      border: 1px solid ButtonText;
      background: ButtonFace;
      color: ButtonText;
    }

    [part="button"]:disabled {
      border-color: GrayText;
      color: GrayText;
    }

    [part="button"]:focus-visible {
      outline-color: Highlight;
    }
  }
`;
