import { css } from "lit";
export const styles = css`
  :host {
    display: inline-flex;
    flex: none;
    vertical-align: middle;
    inline-size: var(--pl-icon-md);
    block-size: var(--pl-icon-md);
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  :host([size="sm"]) {
    inline-size: var(--pl-icon-sm);
    block-size: var(--pl-icon-sm);
  }
  :host([size="lg"]) {
    inline-size: var(--pl-icon-lg);
    block-size: var(--pl-icon-lg);
  }
  span,
  svg,
  ::slotted(svg) {
    display: block;
    inline-size: 100%;
    block-size: 100%;
  }
  :host([name="back"]:dir(rtl)) svg {
    transform: scaleX(-1);
  }

  :host([hidden]) {
    display: none;
  }
`;
