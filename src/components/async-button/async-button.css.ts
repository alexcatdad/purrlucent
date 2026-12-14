import { css } from "lit";
export const styles = css`
  :host {
    display: inline-flex;
    max-inline-size: 100%;
  }
  pl-button {
    flex: 1;
    min-inline-size: var(--pl-size-hit-min);
  }

  :host([hidden]) {
    display: none;
  }
`;
