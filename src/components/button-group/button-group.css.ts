import { css } from "lit";

/*
 * The group sets the radius of each slotted button: the outer ends keep the
 * button radius, the inner edges are square. A hairline separator sits on the
 * leading edge of every button but the first; the buttons' own faces fill the
 * rest. Logical corners make the row mirror under rtl.
 */
export const buttonGroupStyles = css`
  :host {
    --_sep: calc(var(--pl-spacing) * 5);

    display: inline-flex;
    flex-direction: row;
    max-inline-size: 100%;
  }

  :host([hidden]) {
    display: none;
  }

  :host([orientation="vertical"]) {
    flex-direction: column;
  }

  /* The group, not each button, carries the light shadow of glass. */
  :host {
    position: relative;
    isolation: isolate;
    border-radius: var(--pl-radius-control);
    box-shadow: var(--pl-elevation-control);
  }

  /* The joined face has one lit edge. The individual buttons still light up
     where they are pressed, and their focus rings paint over this layer. */
  :host::before {
    content: "";
    position: absolute;
    z-index: 1;
    inset: 0;
    border-radius: inherit;
    box-shadow:
      inset 0 0 0 1px var(--_group-rim-feedback, transparent),
      var(--pl-material-edge);
    pointer-events: none;
  }

  @media (hover: hover) {
    :host(:hover)::before {
      --_group-rim-feedback: color-mix(
        in srgb,
        var(--pl-material-highlight) 35%,
        transparent
      );
    }
  }

  :host(:active)::before {
    --_group-rim-feedback: color-mix(
      in srgb,
      var(--pl-material-highlight) 55%,
      transparent
    );
  }

  ::slotted(pl-button) {
    --_button-edge: 0 0 transparent;

    border-radius: 0;
    box-shadow: none;
  }

  /* An icon button is round alone; in a group its outer ends stay round. */
  :host(:not([orientation="vertical"])) ::slotted(pl-button:first-child) {
    border-start-start-radius: var(--pl-radius-control);
    border-end-start-radius: var(--pl-radius-control);
  }

  :host(:not([orientation="vertical"])) ::slotted(pl-button:last-child) {
    border-start-end-radius: var(--pl-radius-control);
    border-end-end-radius: var(--pl-radius-control);
  }

  :host([orientation="vertical"]) ::slotted(pl-button:first-child) {
    border-start-start-radius: var(--pl-radius-control);
    border-start-end-radius: var(--pl-radius-control);
  }

  :host([orientation="vertical"]) ::slotted(pl-button:last-child) {
    border-end-start-radius: var(--pl-radius-control);
    border-end-end-radius: var(--pl-radius-control);
  }

  /* The ring of a focused button is drawn over its neighbours. */
  ::slotted(pl-button:focus-visible) {
    z-index: 1;
  }

  /* A separator between buttons, centred on the shared edge. */
  :host(:not([orientation="vertical"]))
    ::slotted(pl-button:not(:first-child))::after {
    content: "";
    position: absolute;
    inset-block: calc((100% - var(--_sep)) / 2);
    inset-inline-start: -0.5px;
    inline-size: 1px;
    background-color: var(--pl-color-border);
  }

  :host([orientation="vertical"])
    ::slotted(pl-button:not(:first-child))::after {
    content: "";
    position: absolute;
    inset-inline: calc((100% - var(--_sep)) / 2);
    inset-block-start: -0.5px;
    block-size: 1px;
    background-color: var(--pl-color-border);
  }

  /* Each button outlines itself under forced colors: overlap the shared edge
     so it stays one line, and drop the separator. */
  @media (forced-colors: active) {
    :host(:not([orientation="vertical"]))
      ::slotted(pl-button:not(:first-child)) {
      margin-inline-start: -1px;
    }

    :host([orientation="vertical"]) ::slotted(pl-button:not(:first-child)) {
      margin-block-start: -1px;
    }

    ::slotted(pl-button)::after {
      display: none;
    }
  }
`;
