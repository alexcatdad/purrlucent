import { LitElement, html } from "lit";
import { styles } from "./masonry.css.ts";

/**
 * Balances variable-height items in columns. Reading and keyboard order runs down each column before moving to the next. Use a grid when row order matters.
 * @cssprop --pl-masonry-width - Preferred column width.
 * @slot - Images with appropriate alt text or self-contained items.
 */
export class PlMasonry extends LitElement {
  static override styles = styles;
  override render() {
    return html`<slot></slot>`;
  }
}
customElements.define("pl-masonry", PlMasonry);
declare global {
  interface HTMLElementTagNameMap {
    "pl-masonry": PlMasonry;
  }
}
