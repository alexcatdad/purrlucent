import { css } from "lit";

export const timelineStyles = css`
  :host {
    display: block;
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  [part="list"] {
    margin: 0;
    padding: 0;
    list-style: none;
  }
`;

export const eventStyles = css`
  :host {
    display: grid;
    grid-template-columns: var(--pl-space-4) minmax(0, 1fr);
    gap: var(--pl-space-2);
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]) {
    display: none;
  }

  [part="marker"] {
    position: relative;
  }

  [part="marker"]::before,
  [part="marker"]::after {
    position: absolute;
    inset-inline: 0;
    margin-inline: auto;
  }

  [part="marker"]::before {
    content: "";
    inset-block-start: calc((1lh - var(--pl-space-2)) / 2);
    inline-size: var(--pl-space-2);
    block-size: var(--pl-space-2);
    border-radius: var(--pl-radius-full);
    background-color: var(--pl-color-accent-mark);
  }

  :host(:state(connector)) [part="marker"]::after {
    content: "";
    inset-block: calc((1lh + var(--pl-space-2)) / 2)
      calc((var(--pl-space-2) - 1lh) / 2);
    inline-size: 1px;
    background-color: var(--pl-color-border);
    pointer-events: none;
  }

  [part="body"] {
    overflow-wrap: anywhere;
  }

  :host(:state(connector)) [part="body"] {
    padding-block-end: var(--pl-space-4);
  }

  [part="time"] {
    display: block;
    color: var(--pl-color-muted-foreground);
  }

  [part="heading"] {
    font-weight: var(--pl-weight-bold);
  }

  @media (forced-colors: active) {
    [part="marker"]::before,
    [part="marker"]::after {
      forced-color-adjust: none;
      background-color: CanvasText;
    }
  }
`;
