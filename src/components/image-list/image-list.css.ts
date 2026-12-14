import { css } from "lit";
export const styles = css`
  :host {
    display: grid;
    min-inline-size: 0;
    grid-template-columns: repeat(
      auto-fit,
      minmax(
        min(100%, var(--pl-image-list-min, calc(var(--pl-spacing) * 36))),
        1fr
      )
    );
    gap: var(--pl-gap-controls);
  }
  ::slotted(*) {
    box-sizing: border-box;
    min-inline-size: 0;
  }
  ::slotted(img) {
    display: block;
    inline-size: 100%;
    border-radius: var(--pl-radius-control);
    block-size: auto;
    aspect-ratio: var(--pl-image-list-ratio, 1);
    object-fit: cover;
  }
  :host([hidden]) {
    display: none;
  }
`;
