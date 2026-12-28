import { css } from "lit";

export const listStyles = css`
  :host {
    display: block;
    color: var(--pl-color-foreground);
    font: var(--pl-weight-regular) var(--pl-text-sm) / var(--pl-leading-normal)
      var(--pl-font-sans);
  }

  :host([hidden]),
  ::slotted(pl-item[hidden]) {
    display: none;
  }

  [part="list"] {
    margin: 0;
    padding: 0;
    list-style: none;
  }
`;

export const groupStyles = [
  listStyles,
  css`
    [part="heading"] {
      padding: var(--pl-space-3) var(--pl-space-4) var(--pl-space-1);
      font-weight: var(--pl-weight-bold);
      overflow-wrap: anywhere;
    }
  `,
];
