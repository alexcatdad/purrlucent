import { LitElement, html } from "lit";
import { styles } from "./image-list.css.ts";

/**
 * A responsive grid. Direct images crop to a common ratio. Wrap captioned content in a figure to manage its proportions independently.
 * @cssprop --pl-image-list-min - Minimum column width, capped by available space.
 * @cssprop --pl-image-list-ratio - Aspect ratio for images, square by default.
 * @slot - Images with appropriate alt text or self-contained items.
 */
export class PlImageList extends LitElement {
  static override styles = styles;
  override render() {
    return html`<slot></slot>`;
  }
}
customElements.define("pl-image-list", PlImageList);
declare global {
  interface HTMLElementTagNameMap {
    "pl-image-list": PlImageList;
  }
}
