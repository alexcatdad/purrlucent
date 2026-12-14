import { LitElement, html } from "lit";
import { styles } from "./surface.css.ts";

/**
 * A plain background for grouped content. The raised variant follows the surrounding material and elevation settings. Supply your own padding and semantics.
 * @attr {boolean} raised - Use the panel material and shadow.
 * @slot - Content on the surface.
 */
export class PlSurface extends LitElement {
  static override styles = styles;

  static override properties = { raised: { type: Boolean, reflect: true } };
  declare raised: boolean;
  constructor() {
    super();
    this.raised = false;
  }
  override render() {
    return html`<slot></slot>`;
  }
}
customElements.define("pl-surface", PlSurface);
declare global {
  interface HTMLElementTagNameMap {
    "pl-surface": PlSurface;
  }
}
