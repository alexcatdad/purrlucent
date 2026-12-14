import { css } from "lit";
export const styles = css`
  :host {
    display: block;
    min-inline-size: 0;
    column-width: var(--pl-masonry-width, calc(var(--pl-spacing) * 48));
    column-gap: var(--pl-gap-controls);
  }
  ::slotted(*) {
    box-sizing: border-box;
    break-inside: avoid;
    margin-block-end: var(--pl-gap-controls);
  }
  ::slotted(img) {
    display: block;
    inline-size: 100%;
    border-radius: var(--pl-radius-control);
    block-size: auto;
  }
  :host([hidden]) {
    display: none;
  }
`;
