import { css } from "lit";
export const styles = css`
  :host {
    display: block;
    box-sizing: border-box;
    min-inline-size: 0;
    background: var(--pl-color-surface-content);
    color: var(--pl-color-foreground);
    border: 1px solid var(--pl-color-frame);
    border-radius: var(--pl-radius-control);
    overflow-wrap: anywhere;
  }
  :host([raised]) {
    background: var(--pl-material-panel);
    backdrop-filter: var(--pl-material-panel-filter);
    box-shadow: var(--pl-material-edge), var(--pl-elevation-panel);
  }
  @media (forced-colors: active) {
    :host {
      border-color: CanvasText;
    }
  }

  :host([hidden]) {
    display: none;
  }
`;
